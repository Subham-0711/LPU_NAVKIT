/**
 * ==============================================================================
 * LPU NavKit — Admin Campus Map Editor Client Module
 * 
 * Features:
 *  - Protected Administrator Mode (auth token verification against server API)
 *  - Method A: Click-to-Assign geographical location on MapLibre map
 *  - Method B: Drag-to-Position markers live with real-time coordinate tracking
 *  - Building Information Panel (official block number, name, category, WGS84 coordinates)
 *  - Persistent backend synchronization (saves to data/campus_buildings.json)
 *  - Single Source of Truth: automatically syncs MapLibre, Search, Directory, Classroom Finder
 *  - Visual Features: Searchable list, Assigned/Unassigned/Unsaved filters, Undo movements,
 *    draggable marker pulsing states, live cursor coordinates
 * ==============================================================================
 */

(function(window, document) {
  'use strict';

  const AdminMapEditor = {
    // Authentication & State
    isAdminMode: false,
    authToken: sessionStorage.getItem('lpu_navkit_admin_token') || localStorage.getItem('lpu_navkit_admin_token') || '',
    buildings: [],
    selectedBuildingId: null,
    isPlacementMode: false,
    isTouchAddMode: false, // Touch/click on map to create new building or entry
    touchAddPreviewMarker: null,
    activeTouchCoords: null,
    currentAddType: 'building', // 'building' or 'entry'
    touchHoldTimer: null,
    touchAddClickListener: null,
    contextMenuCoords: null,
    isDragMode: true, // Marker dragging enabled by default when building selected in admin mode
    unsavedBuildingIds: new Set(),
    originalSnapshots: new Map(), // id -> { coordinates, name, category }
    undoStack: [], // Array<{ id, oldCoords, newCoords, oldName, newName, oldCat, newCat }>
    activeFilter: 'all', // 'all', 'assigned', 'unassigned', 'unsaved'
    searchQuery: '',
    mapClickListener: null,
    mapMouseMoveListener: null,
    activeDragMarker: null,
    deleteTargetId: null,

    // ---------------------------------------------------------------------------
    // INITIALIZATION & BOOTSTRAP
    // ---------------------------------------------------------------------------
    init: function() {
      console.log('[AdminMapEditor] Initializing Admin Campus Map Editor client module...');

      // 1. Fetch authoritative dataset from backend database
      this.fetchAuthoritativeBuildings();

      // 2. Bind DOM event handlers
      this.bindUIEvents();

      // 3. Check for existing session token
      if (this.authToken) {
        this.verifyExistingToken();
      }
    },

    // ---------------------------------------------------------------------------
    // BACKEND DATA FETCHING & SYNCHRONIZATION
    // ---------------------------------------------------------------------------
    fetchAuthoritativeBuildings: async function() {
      try {
        const res = await fetch('/api/buildings');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data && Array.isArray(data.buildings) && data.buildings.length > 0) {
          this.buildings = data.buildings;
          // Store pristine snapshots for change tracking
          this.buildings.forEach(b => {
            this.originalSnapshots.set(b.id, {
              coordinates: b.coordinates ? [...b.coordinates] : null,
              name: b.name || b.officialLpuTitle,
              category: b.category
            });
          });

          // Sync with global authoritative application dataset
          this.syncGlobalDatasets(this.buildings, true);
          console.log(`[AdminMapEditor] Loaded ${this.buildings.length} authoritative buildings from database.`);
        }
      } catch (err) {
        console.warn('[AdminMapEditor] Could not fetch /api/buildings from server, using local fallback:', err);
        if (typeof LPU_CAMPUS_BUILDINGS !== 'undefined' && Array.isArray(LPU_CAMPUS_BUILDINGS)) {
          this.buildings = JSON.parse(JSON.stringify(LPU_CAMPUS_BUILDINGS));
          this.buildings.forEach(b => {
            this.originalSnapshots.set(b.id, {
              coordinates: b.coordinates ? [...b.coordinates] : null,
              name: b.name || b.officialLpuTitle,
              category: b.category
            });
          });
        }
      }

      if (this.isAdminMode) {
        this.renderBuildingsList();
        this.updateFilterCounts();
      }
    },

    syncGlobalDatasets: function(updatedBuildings, reRenderMarkers = true) {
      if (!Array.isArray(updatedBuildings)) return;

      // 1. Update window.LPU_CAMPUS_BUILDINGS
      window.LPU_CAMPUS_BUILDINGS = updatedBuildings;

      // 2. Refresh DEMO_CAMPUS_DATA blocks if helper exists
      if (typeof window.refreshCampusBlocks === 'function') {
        window.refreshCampusBlocks();
      }

      // 3. Update CampusNavigatorModule
      if (window.CampusNavigatorModule) {
        window.CampusNavigatorModule.verifiedBuildings = updatedBuildings;
        if (reRenderMarkers && typeof window.CampusNavigatorModule.addMapMarkers === 'function') {
          window.CampusNavigatorModule.addMapMarkers();
          if (this.isAdminMode && this.selectedBuildingId) {
            if (typeof window.CampusNavigatorModule.highlightMarker === 'function') {
              window.CampusNavigatorModule.highlightMarker(this.selectedBuildingId);
            }
            if (this.isDragMode) {
              this.enableMarkerDrag(this.selectedBuildingId);
            }
          }
        }
        if (typeof window.CampusNavigatorModule.renderSitePlanMarkers === 'function') {
          window.CampusNavigatorModule.renderSitePlanMarkers();
        }
        if (typeof window.CampusNavigatorModule.populateDestinationDropdown === 'function') {
          window.CampusNavigatorModule.populateDestinationDropdown();
        }
        if (typeof window.CampusNavigatorModule.renderBuildings === 'function') {
          window.CampusNavigatorModule.renderBuildings();
        }
      }

      // 4. Invalidate & rebuild GlobalSearchModule index
      if (window.GlobalSearchModule && typeof window.GlobalSearchModule.buildIndex === 'function') {
        window.GlobalSearchModule.buildIndex();
      }
    },

    // ---------------------------------------------------------------------------
    // AUTHENTICATION & ACCESS CONTROL
    // ---------------------------------------------------------------------------
    verifyExistingToken: async function() {
      if (!this.authToken) return;
      try {
        const res = await fetch('/api/admin/verify-token', {
          headers: { 'Authorization': `Bearer ${this.authToken}` }
        });
        if (res.ok) {
          console.log('[AdminMapEditor] Admin token validated successfully.');
        } else {
          console.warn('[AdminMapEditor] Token invalid or expired. Clearing token.');
          this.authToken = '';
          sessionStorage.removeItem('lpu_navkit_admin_token');
          localStorage.removeItem('lpu_navkit_admin_token');
        }
      } catch (e) {
        console.warn('[AdminMapEditor] Network check for token skipped:', e);
      }
    },

    openLoginModal: function() {
      const modal = document.getElementById('admin-auth-modal');
      const errBox = document.getElementById('admin-login-error');
      if (errBox) errBox.style.display = 'none';
      const userInp = document.getElementById('admin-auth-username');
      const passInp = document.getElementById('admin-auth-password');
      if (userInp) userInp.value = '';
      if (passInp) passInp.value = '';
      if (modal) modal.style.display = 'flex';
      if (userInp) setTimeout(() => userInp.focus(), 100);
    },

    closeLoginModal: function() {
      const modal = document.getElementById('admin-auth-modal');
      if (modal) modal.style.display = 'none';
    },

    handleLoginSubmit: async function(e) {
      if (e) e.preventDefault();
      const userInp = document.getElementById('admin-auth-username');
      const passInp = document.getElementById('admin-auth-password');
      const errBox = document.getElementById('admin-login-error');
      const submitBtn = document.getElementById('btn-submit-admin-auth');

      const username = userInp ? userInp.value.trim() : '';
      const password = passInp ? passInp.value : '';

      if (!username || !password) {
        if (errBox) {
          errBox.textContent = 'Please enter both administrator username and password.';
          errBox.style.display = 'block';
        }
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Verifying...</span>';
      }

      try {
        const res = await fetch('/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });
        const data = await res.json();

        if (res.ok && data.success && data.token) {
          this.authToken = data.token;
          sessionStorage.setItem('lpu_navkit_admin_token', data.token);
          this.closeLoginModal();
          this.enterAdminMode();
          this.showToast('Admin Map Editor activated. You can reposition buildings and edit campus geometry.', 'success');
        } else {
          if (errBox) {
            errBox.textContent = data.message || 'Invalid administrator username or password.';
            errBox.style.display = 'block';
          }
        }
      } catch (err) {
        if (errBox) {
          errBox.textContent = 'Connection error. Ensure the LPU NavKit local server is running on port 3000.';
          errBox.style.display = 'block';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Unlock Map Editor</span>';
        }
      }
    },

    // ---------------------------------------------------------------------------
    // ADMIN MODE CONTROLLER
    // ---------------------------------------------------------------------------
    enterAdminMode: function() {
      // 1. Ensure user has authenticated
      if (!this.authToken) {
        this.openLoginModal();
        return;
      }

      this.isAdminMode = true;
      document.body.classList.add('admin-mode-active');
      document.body.classList.remove('admin-drawer-collapsed');

      // 2. Switch to campus navigator screen/tab if not already active
      if (typeof window.switchScreen === 'function') {
        window.switchScreen('dashboard-screen');
      }
      if (typeof window.switchTab === 'function') {
        window.switchTab('tab-campus-navigator');
      }

      // 3. Ensure MapLibre map is in standard or vector mode & clear any active student route
      if (window.CampusNavigatorModule) {
        if (typeof window.CampusNavigatorModule.stopNavigation === 'function') {
          window.CampusNavigatorModule.stopNavigation();
        }
        if (typeof window.CampusNavigatorModule.clearActiveRoute === 'function') {
          window.CampusNavigatorModule.clearActiveRoute();
        }
        if (window.CampusNavigatorModule.currentMode === 'site-plan') {
          window.CampusNavigatorModule.switchMapMode('standard');
        }
        // Force map resize
        if (window.CampusNavigatorModule.map) {
          setTimeout(() => window.CampusNavigatorModule.map.resize(), 100);
        }
      }

      // 4. Reveal Top Control Bar & Slide Open Drawer
      const topbar = document.getElementById('admin-editor-topbar');
      const drawer = document.getElementById('admin-building-drawer');
      if (topbar) topbar.style.display = 'flex';
      if (drawer) drawer.classList.remove('collapsed');

      // 5. Update UI controls & render building list
      this.renderBuildingsList();
      this.updateFilterCounts();
      this.updateStatusIndicator();
      this.bindMapEditorInteractions();

      // 6. Highlight first building or default selected
      if (this.buildings.length > 0 && !this.selectedBuildingId) {
        this.selectBuilding(this.buildings[0].id, false);
      }
    },

    exitAdminMode: function() {
      // If there are unsaved changes, prompt confirmation
      if (this.unsavedBuildingIds.size > 0) {
        const confirmExit = window.confirm(`You have unsaved changes in ${this.unsavedBuildingIds.size} building(s). Discard all unsaved changes and exit?`);
        if (!confirmExit) return;
        this.resetUnsavedChanges();
      }

      // Deactivate placement mode & touch-add mode
      this.deactivatePlacementMode();
      this.deactivateTouchAddMode();
      this.removeTouchPreviewBeacon();
      this.hideContextMenu();

      // Disable marker dragging
      this.disableAllMarkerDragging();

      // Hide Topbar & Close Drawer
      const topbar = document.getElementById('admin-editor-topbar');
      const drawer = document.getElementById('admin-building-drawer');
      if (topbar) topbar.style.display = 'none';
      if (drawer) drawer.classList.add('collapsed');

      this.isAdminMode = false;
      this.selectedBuildingId = null;
      this.authToken = '';
      try {
        sessionStorage.removeItem('lpu_navkit_admin_token');
        localStorage.removeItem('lpu_navkit_admin_token');
      } catch (e) {}
      document.body.classList.remove('admin-mode-active', 'admin-drawer-collapsed');
      this.unbindMapEditorInteractions();
      if (window.CampusNavigatorModule && window.CampusNavigatorModule.map) {
        setTimeout(() => window.CampusNavigatorModule.map.resize(), 100);
      }

      this.showToast('Exited Admin Mode. Regular campus navigation restored.', 'info');
    },

    // ---------------------------------------------------------------------------
    // DRAWER UI & BUILDING LIST RENDERING
    // ---------------------------------------------------------------------------
    renderBuildingsList: function() {
      const container = document.getElementById('admin-buildings-list');
      if (!container) return;

      const q = this.searchQuery.toLowerCase().trim();
      const filter = this.activeFilter;

      const filtered = this.buildings.filter(b => {
        // Search filter
        if (q) {
          const name = (b.name || '').toLowerCase();
          const title = (b.officialLpuTitle || '').toLowerCase();
          const block = String(b.blockNumber || b.shortCode || '').toLowerCase();
          const code = (b.code || '').toLowerCase();
          const cat = (b.category || '').toLowerCase();
          const matches = name.includes(q) || title.includes(q) || block.includes(q) || code.includes(q) || cat.includes(q);
          if (!matches) return false;
        }

        // Tab filter
        const isAssigned = Boolean(b.coordinates && b.coordinates[0] !== 0 && b.coordinates[1] !== 0);
        const isUnsaved = this.unsavedBuildingIds.has(b.id);

        if (filter === 'assigned') return isAssigned;
        if (filter === 'unassigned') return !isAssigned;
        if (filter === 'unsaved') return isUnsaved;
        return true; // 'all'
      });

      if (filtered.length === 0) {
        container.innerHTML = `
          <div style="padding: 24px 16px; text-align: center; color: #64748b; font-size: 0.8rem;">
            No buildings matching "${escapeHtml(this.searchQuery || this.activeFilter)}"
          </div>
        `;
        return;
      }

      container.innerHTML = filtered.map(b => {
        const isSelected = b.id === this.selectedBuildingId;
        const isUnsaved = this.unsavedBuildingIds.has(b.id);
        const isAssigned = Boolean(b.coordinates && b.coordinates[0] !== 0 && b.coordinates[1] !== 0);
        const badgeText = b.shortCode || (b.blockNumber ? String(b.blockNumber).padStart(2, '0') : b.code);
        const coordsText = isAssigned
          ? `${b.coordinates[0].toFixed(5)}, ${b.coordinates[1].toFixed(5)}`
          : 'Coordinates: Unassigned';

        return `
          <div class="admin-bldg-item ${isSelected ? 'selected' : ''} ${isUnsaved ? 'unsaved-item' : ''}" 
               data-id="${escapeHtml(b.id)}" role="button" tabindex="0">
            <div class="admin-item-left">
              <span class="admin-item-code-badge" style="${isUnsaved ? 'background:#f59e0b; color:#030712;' : ''}">${escapeHtml(badgeText)}</span>
              <div class="admin-item-details">
                <span class="admin-item-name">${escapeHtml(b.name || b.officialLpuTitle)}</span>
                <span class="admin-item-coords">${coordsText}</span>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:6px;">
              ${isUnsaved ? '<span style="font-size:0.65rem; background:rgba(245,158,11,0.2); color:#fbbf24; border:1px solid rgba(245,158,11,0.4); padding:2px 6px; border-radius:10px; font-weight:700;">Unsaved</span>' : ''}
              ${!isAssigned ? '<span style="font-size:0.65rem; background:rgba(239,68,68,0.2); color:#f87171; border:1px solid rgba(239,68,68,0.4); padding:2px 6px; border-radius:10px; font-weight:700;">Unassigned</span>' : ''}
            </div>
          </div>
        `;
      }).join('');

      // Add click listeners to items
      container.querySelectorAll('.admin-bldg-item').forEach(el => {
        el.addEventListener('click', () => {
          const id = el.getAttribute('data-id');
          if (id) this.selectBuilding(id, true);
        });
      });
    },

    updateFilterCounts: function() {
      const total = this.buildings.length;
      const assigned = this.buildings.filter(b => b.coordinates && b.coordinates[0] !== 0 && b.coordinates[1] !== 0).length;
      const unassigned = total - assigned;
      const unsaved = this.unsavedBuildingIds.size;

      const elAll = document.getElementById('admin-count-all');
      const elAssigned = document.getElementById('admin-count-assigned');
      const elUnassigned = document.getElementById('admin-count-unassigned');
      const elUnsaved = document.getElementById('admin-count-unsaved');

      if (elAll) elAll.textContent = total;
      if (elAssigned) elAssigned.textContent = assigned;
      if (elUnassigned) elUnassigned.textContent = unassigned;
      if (elUnsaved) elUnsaved.textContent = unsaved;
    },

    // ---------------------------------------------------------------------------
    // BUILDING SELECTION & INSPECTOR FORM
    // ---------------------------------------------------------------------------
    selectBuilding: function(id, shouldCenter = true) {
      const b = this.buildings.find(item => item.id === id);
      if (!b) return;

      this.selectedBuildingId = id;

      // Update Inspector Form Fields
      const badgeEl = document.getElementById('admin-insp-block-badge');
      const titleEl = document.getElementById('admin-insp-name-title');
      const nameInp = document.getElementById('admin-inp-bldg-name');
      const catSelect = document.getElementById('admin-inp-bldg-category');
      const lngInp = document.getElementById('admin-inp-bldg-lng');
      const latInp = document.getElementById('admin-inp-bldg-lat');
      const statusTag = document.getElementById('admin-insp-assignment-status');

      // Buttons
      const btnPick = document.getElementById('btn-admin-pick-location');
      const btnDrag = document.getElementById('btn-admin-toggle-drag');
      const btnSaveSingle = document.getElementById('btn-admin-save-single');
      const btnUndoSingle = document.getElementById('btn-admin-undo-single');
      const btnDelete = document.getElementById('btn-admin-delete-bldg');

      const badgeText = b.shortCode || (b.blockNumber ? String(b.blockNumber).padStart(2, '0') : b.code);
      if (badgeEl) badgeEl.textContent = badgeText;
      if (titleEl) titleEl.textContent = `Block ${badgeText} - ${b.name}`;

      if (nameInp) {
        nameInp.value = b.name || b.officialLpuTitle || '';
        nameInp.disabled = false;
      }
      if (catSelect) {
        catSelect.value = b.category || 'Academic & Depts';
        catSelect.disabled = false;
      }
      if (lngInp) {
        lngInp.value = (b.coordinates && b.coordinates[0]) ? b.coordinates[0].toFixed(6) : '';
        lngInp.disabled = false;
      }
      if (latInp) {
        latInp.value = (b.coordinates && b.coordinates[1]) ? b.coordinates[1].toFixed(6) : '';
        latInp.disabled = false;
      }

      const isAssigned = Boolean(b.coordinates && b.coordinates[0] !== 0 && b.coordinates[1] !== 0);
      const isUnsaved = this.unsavedBuildingIds.has(b.id);

      if (statusTag) {
        if (isUnsaved) {
          statusTag.className = 'admin-assignment-status-tag unassigned';
          statusTag.style.background = 'rgba(245,158,11,0.2)';
          statusTag.style.color = '#fbbf24';
          statusTag.style.borderColor = 'rgba(245,158,11,0.5)';
          statusTag.textContent = 'Unsaved Changes';
        } else if (isAssigned) {
          statusTag.className = 'admin-assignment-status-tag assigned';
          statusTag.style.background = 'rgba(16,185,129,0.2)';
          statusTag.style.color = '#34d399';
          statusTag.style.borderColor = 'rgba(16,185,129,0.5)';
          statusTag.textContent = 'Assigned (Saved)';
        } else {
          statusTag.className = 'admin-assignment-status-tag unassigned';
          statusTag.style.background = 'rgba(239,68,68,0.2)';
          statusTag.style.color = '#f87171';
          statusTag.style.borderColor = 'rgba(239,68,68,0.5)';
          statusTag.textContent = 'Unassigned';
        }
      }

      if (btnPick) btnPick.disabled = false;
      if (btnDrag) {
        btnDrag.disabled = !isAssigned;
        btnDrag.classList.toggle('active', this.isDragMode && isAssigned);
      }
      if (btnSaveSingle) btnSaveSingle.disabled = !isUnsaved;
      if (btnUndoSingle) btnUndoSingle.disabled = !isUnsaved;
      if (btnDelete) btnDelete.disabled = false;

      // Update active list styling
      document.querySelectorAll('.admin-bldg-item').forEach(el => {
        el.classList.toggle('selected', el.getAttribute('data-id') === id);
      });

      // Highlight marker on MapLibre map and configure dragging
      this.configureMarkerForSelectedBuilding(id, shouldCenter);
    },

    configureMarkerForSelectedBuilding: function(id, shouldCenter) {
      if (!window.CampusNavigatorModule || !window.CampusNavigatorModule.map) return;
      const b = this.buildings.find(item => item.id === id);
      if (!b) return;

      // Highlight marker visually
      if (typeof window.CampusNavigatorModule.highlightMarker === 'function') {
        window.CampusNavigatorModule.highlightMarker(id);
      }

      // Fly to marker if coordinates exist and shouldCenter is true
      if (shouldCenter && b.coordinates && b.coordinates[0] !== 0 && b.coordinates[1] !== 0) {
        window.CampusNavigatorModule.map.flyTo({
          center: b.coordinates,
          zoom: Math.max(window.CampusNavigatorModule.map.getZoom(), 16.8),
          duration: 600,
          essential: true
        });
      }

      // Enable dragging on this specific marker
      this.enableMarkerDrag(id);
    },

    // ---------------------------------------------------------------------------
    // METHOD A: CLICK TO ASSIGN ON MAP
    // ---------------------------------------------------------------------------
    togglePlacementMode: function() {
      if (this.isPlacementMode) {
        this.deactivatePlacementMode();
      } else {
        this.activatePlacementMode();
      }
    },

    activatePlacementMode: function() {
      if (!this.selectedBuildingId) {
        this.showToast('Please select a building from the list first.', 'warning');
        return;
      }

      const b = this.buildings.find(item => item.id === this.selectedBuildingId);
      if (!b) return;

      this.isPlacementMode = true;
      document.body.classList.add('admin-placement-mode');
      const btnPick = document.getElementById('btn-admin-pick-location');
      if (btnPick) btnPick.classList.add('active');

      this.showToast(`Click anywhere on the map to set location for ${b.code} (${b.name})`, 'info');

      // Bind one-time click on MapLibre map
      if (window.CampusNavigatorModule && window.CampusNavigatorModule.map) {
        const map = window.CampusNavigatorModule.map;
        
        const onMapClick = (e) => {
          if (!this.isPlacementMode) return;
          const lng = Number(e.lngLat.lng.toFixed(6));
          const lat = Number(e.lngLat.lat.toFixed(6));
          
          this.applyNewCoordinates(this.selectedBuildingId, [lng, lat], 'click');
          this.deactivatePlacementMode();
        };

        map.once('click', onMapClick);
        this.mapClickListener = onMapClick;
      }
    },

    deactivatePlacementMode: function() {
      this.isPlacementMode = false;
      document.body.classList.remove('admin-placement-mode');
      const btnPick = document.getElementById('btn-admin-pick-location');
      if (btnPick) btnPick.classList.remove('active');
    },

    // ---------------------------------------------------------------------------
    // METHOD B: DRAG TO POSITION MARKER
    // ---------------------------------------------------------------------------
    enableMarkerDrag: function(bldgId) {
      if (!window.CampusNavigatorModule || !window.CampusNavigatorModule.markers) return;

      // 1. Reset any previously draggable markers
      this.disableAllMarkerDragging();

      // 2. Find target marker in MapLibre markers list
      const targetMarker = window.CampusNavigatorModule.markers.find(m => {
        const el = m.getElement();
        return el && el.getAttribute('data-bldg-id') === bldgId;
      });

      if (!targetMarker) return;

      this.activeDragMarker = targetMarker;
      targetMarker.setDraggable(true);
      targetMarker.getElement().classList.add('admin-draggable');

      const b = this.buildings.find(item => item.id === bldgId);
      const startCoords = b && b.coordinates ? [...b.coordinates] : null;

      // Handle live drag feedback
      const onDrag = () => {
        const lngLat = targetMarker.getLngLat();
        const lng = Number(lngLat.lng.toFixed(6));
        const lat = Number(lngLat.lat.toFixed(6));

        // Live update input boxes
        const lngInp = document.getElementById('admin-inp-bldg-lng');
        const latInp = document.getElementById('admin-inp-bldg-lat');
        const coordsBox = document.getElementById('admin-cursor-coords');
        if (lngInp) lngInp.value = lng.toFixed(6);
        if (latInp) latInp.value = lat.toFixed(6);
        if (coordsBox) coordsBox.textContent = `Dragging: ${lng.toFixed(6)}, ${lat.toFixed(6)}`;
      };

      // Handle drag end commit to in-memory state
      const onDragEnd = () => {
        const lngLat = targetMarker.getLngLat();
        const lng = Number(lngLat.lng.toFixed(6));
        const lat = Number(lngLat.lat.toFixed(6));

        this.applyNewCoordinates(bldgId, [lng, lat], 'drag', startCoords);
      };

      targetMarker.on('drag', onDrag);
      targetMarker.on('dragend', onDragEnd);
      targetMarker._adminListeners = { onDrag, onDragEnd };
    },

    disableAllMarkerDragging: function() {
      if (!window.CampusNavigatorModule || !window.CampusNavigatorModule.markers) return;

      window.CampusNavigatorModule.markers.forEach(m => {
        m.setDraggable(false);
        const el = m.getElement();
        if (el) el.classList.remove('admin-draggable');
        if (m._adminListeners) {
          m.off('drag', m._adminListeners.onDrag);
          m.off('dragend', m._adminListeners.onDragEnd);
          m._adminListeners = null;
        }
      });
      this.activeDragMarker = null;
    },

    // ---------------------------------------------------------------------------
    // COORDINATE MUTATION & UNDO HISTORY
    // ---------------------------------------------------------------------------
    applyNewCoordinates: function(bldgId, newCoords, method = 'manual', explicitOldCoords = null) {
      const b = this.buildings.find(item => item.id === bldgId);
      if (!b) return;

      const oldCoords = explicitOldCoords || (b.coordinates ? [...b.coordinates] : null);

      // Push to Undo Stack
      this.undoStack.push({
        id: bldgId,
        type: 'coordinates',
        oldCoords: oldCoords,
        newCoords: [...newCoords]
      });

      // Update in-memory building object
      b.coordinates = [...newCoords];

      // Mark as unsaved
      this.unsavedBuildingIds.add(bldgId);

      // Update or create marker on map
      this.updateMarkerPosition(bldgId, newCoords);

      // Refresh UI components
      this.updateStatusIndicator();
      this.updateFilterCounts();
      this.renderBuildingsList();

      // Update form inputs if this building is selected
      if (this.selectedBuildingId === bldgId) {
        const lngInp = document.getElementById('admin-inp-bldg-lng');
        const latInp = document.getElementById('admin-inp-bldg-lat');
        const statusTag = document.getElementById('admin-insp-assignment-status');
        const btnSaveSingle = document.getElementById('btn-admin-save-single');
        const btnUndoSingle = document.getElementById('btn-admin-undo-single');

        if (lngInp) lngInp.value = newCoords[0].toFixed(6);
        if (latInp) latInp.value = newCoords[1].toFixed(6);
        if (statusTag) {
          statusTag.className = 'admin-assignment-status-tag unassigned';
          statusTag.style.background = 'rgba(245,158,11,0.2)';
          statusTag.style.color = '#fbbf24';
          statusTag.style.borderColor = 'rgba(245,158,11,0.5)';
          statusTag.textContent = 'Unsaved Changes';
        }
        if (btnSaveSingle) btnSaveSingle.disabled = false;
        if (btnUndoSingle) btnUndoSingle.disabled = false;
      }

      this.showToast(`Updated location for ${b.code} (${b.name}). Click "Save" to persist.`, 'info');
    },

    updateMarkerPosition: function(bldgId, coordinates) {
      if (!window.CampusNavigatorModule || !window.CampusNavigatorModule.map) return;

      const targetMarker = window.CampusNavigatorModule.markers.find(m => {
        const el = m.getElement();
        return el && el.getAttribute('data-bldg-id') === bldgId;
      });

      if (targetMarker) {
        targetMarker.setLngLat(coordinates);
        targetMarker.getElement().classList.add('admin-unsaved');
      } else {
        // If marker didn't exist before (was unassigned), re-create all markers
        window.CampusNavigatorModule.verifiedBuildings = this.buildings;
        window.CampusNavigatorModule.addMapMarkers();
        const newMarker = window.CampusNavigatorModule.markers.find(m => {
          const el = m.getElement();
          return el && el.getAttribute('data-bldg-id') === bldgId;
        });
        if (newMarker) {
          newMarker.getElement().classList.add('admin-unsaved');
        }
      }
    },

    undoLastAction: function() {
      if (this.undoStack.length === 0) return;

      const action = this.undoStack.pop();
      const b = this.buildings.find(item => item.id === action.id);
      if (!b) return;

      if (action.type === 'coordinates') {
        b.coordinates = action.oldCoords ? [...action.oldCoords] : null;
        if (b.coordinates) {
          this.updateMarkerPosition(action.id, b.coordinates);
        }

        // Check if building matches pristine snapshot
        const snap = this.originalSnapshots.get(action.id);
        if (snap && snap.coordinates && b.coordinates &&
            snap.coordinates[0] === b.coordinates[0] &&
            snap.coordinates[1] === b.coordinates[1]) {
          this.unsavedBuildingIds.delete(action.id);
          // Remove unsaved style from marker
          const m = (window.CampusNavigatorModule.markers || []).find(x => x.getElement().getAttribute('data-bldg-id') === action.id);
          if (m) m.getElement().classList.remove('admin-unsaved');
        }

        if (this.selectedBuildingId === action.id) {
          this.selectBuilding(action.id, false);
        }

        this.updateStatusIndicator();
        this.updateFilterCounts();
        this.renderBuildingsList();
        this.showToast(`Reverted position for ${b.code}`, 'info');
      }
    },

    // ---------------------------------------------------------------------------
    // PERSISTENT SAVE SYSTEM
    // ---------------------------------------------------------------------------
    saveLocationSingle: async function(bldgId) {
      const b = this.buildings.find(item => item.id === bldgId);
      if (!b) return;

      const btnSaveSingle = document.getElementById('btn-admin-save-single');
      if (btnSaveSingle) {
        btnSaveSingle.disabled = true;
        btnSaveSingle.innerHTML = '<span>Saving...</span>';
      }

      this.updateStatusIndicator('saving');

      try {
        const res = await fetch('/api/admin/buildings/update-location', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.authToken}`
          },
          body: JSON.stringify({
            id: b.id,
            coordinates: b.coordinates,
            name: b.name,
            category: b.category
          })
        });

        const data = await res.json();
        if (res.ok && data.success) {
          this.unsavedBuildingIds.delete(b.id);
          this.originalSnapshots.set(b.id, {
            coordinates: b.coordinates ? [...b.coordinates] : null,
            name: b.name,
            category: b.category
          });

          // Remove unsaved styling from marker
          const targetMarker = (window.CampusNavigatorModule.markers || []).find(m => {
            const el = m.getElement();
            return el && el.getAttribute('data-bldg-id') === b.id;
          });
          if (targetMarker) {
            targetMarker.getElement().classList.remove('admin-unsaved');
          }

          // Sync Global Single Source of Truth and re-render markers so new name/location shows immediately
          this.syncGlobalDatasets(this.buildings, true);

          this.updateStatusIndicator('saved');
          this.updateFilterCounts();
          this.renderBuildingsList();
          this.selectBuilding(b.id, false);

          this.showToast(`Location for ${b.code} (${b.name}) saved to persistent database.`, 'success');
        } else {
          throw new Error(data.message || 'Save failed');
        }
      } catch (err) {
        this.showToast(`Error saving building location: ${err.message}`, 'error');
        this.updateStatusIndicator('unsaved');
      } finally {
        if (btnSaveSingle) {
          btnSaveSingle.disabled = !this.unsavedBuildingIds.has(b.id);
          btnSaveSingle.innerHTML = '<span>Save Location</span>';
        }
      }
    },

    saveAllChanges: async function() {
      if (this.unsavedBuildingIds.size === 0) {
        this.showToast('No unsaved changes to commit.', 'info');
        return;
      }

      const saveBtn = document.getElementById('btn-admin-save-all');
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<span>💾 Saving...</span>';
      }

      this.updateStatusIndicator('saving');

      try {
        const res = await fetch('/api/admin/buildings/save', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.authToken}`
          },
          body: JSON.stringify({ buildings: this.buildings })
        });

        const data = await res.json();
        if (res.ok && data.success) {
          this.unsavedBuildingIds.clear();
          this.undoStack = [];

          // Update snapshots
          this.buildings.forEach(b => {
            this.originalSnapshots.set(b.id, {
              coordinates: b.coordinates ? [...b.coordinates] : null,
              name: b.name,
              category: b.category
            });
          });

          // Remove all unsaved markers styling
          if (window.CampusNavigatorModule && window.CampusNavigatorModule.markers) {
            window.CampusNavigatorModule.markers.forEach(m => {
              m.getElement().classList.remove('admin-unsaved');
            });
          }

          // Single Source of Truth Sync and re-render markers so updated names/locations appear immediately
          this.syncGlobalDatasets(this.buildings, true);

          this.updateStatusIndicator('saved');
          this.updateFilterCounts();
          this.renderBuildingsList();
          if (this.selectedBuildingId) this.selectBuilding(this.selectedBuildingId, false);

          this.showToast(`Successfully saved all ${this.buildings.length} campus buildings to persistent database.`, 'success');
        } else {
          throw new Error(data.message || 'Save failed');
        }
      } catch (err) {
        this.showToast(`Error saving changes: ${err.message}`, 'error');
        this.updateStatusIndicator('unsaved');
      } finally {
        if (saveBtn) {
          saveBtn.disabled = false;
          saveBtn.innerHTML = '<span>💾 Save All Changes</span>';
        }
      }
    },

    resetUnsavedChanges: function() {
      if (this.unsavedBuildingIds.size === 0) {
        this.showToast('No unsaved changes to reset.', 'info');
        return;
      }

      const confirmReset = window.confirm(`Discard all unsaved changes for ${this.unsavedBuildingIds.size} building(s)?`);
      if (!confirmReset) return;

      // Revert each modified building from snapshot
      this.unsavedBuildingIds.forEach(id => {
        const snap = this.originalSnapshots.get(id);
        const b = this.buildings.find(item => item.id === id);
        if (b && snap) {
          b.coordinates = snap.coordinates ? [...snap.coordinates] : null;
          b.name = snap.name;
          b.officialLpuTitle = snap.name;
          b.tag = snap.name;
          b.category = snap.category;
          if (b.coordinates) {
            this.updateMarkerPosition(id, b.coordinates);
          }
        }
      });

      this.unsavedBuildingIds.clear();
      this.undoStack = [];
      this.syncGlobalDatasets(this.buildings, true);

      // Remove unsaved marker styles
      if (window.CampusNavigatorModule && window.CampusNavigatorModule.markers) {
        window.CampusNavigatorModule.markers.forEach(m => {
          m.getElement().classList.remove('admin-unsaved');
        });
      }

      this.updateStatusIndicator('saved');
      this.updateFilterCounts();
      this.renderBuildingsList();
      if (this.selectedBuildingId) this.selectBuilding(this.selectedBuildingId, false);

      this.showToast('All unsaved changes have been reset.', 'info');
    },

    // ---------------------------------------------------------------------------
    // TOUCH TO ADD NEW BUILDING OR CAMPUS ENTRY
    // ---------------------------------------------------------------------------
    toggleTouchAddMode: function() {
      if (this.isTouchAddMode) {
        this.deactivateTouchAddMode();
      } else {
        this.activateTouchAddMode();
      }
    },

    activateTouchAddMode: function() {
      if (!this.isAdminMode) {
        this.openLoginModal();
        return;
      }

      this.isTouchAddMode = true;
      document.body.classList.add('admin-touch-add-mode');

      // Show floating touch-add HUD banner
      const banner = document.getElementById('admin-touch-add-banner');
      if (banner) banner.style.display = 'flex';

      // Update button active state
      const btnTop = document.getElementById('btn-admin-touch-add');
      const btnDrawer = document.getElementById('btn-admin-drawer-touch-add');
      if (btnTop) btnTop.classList.add('admin-btn-primary');
      if (btnDrawer) btnDrawer.classList.add('admin-btn-primary');

      // Minimize drawer on small screens
      if (window.innerWidth < 800) {
        const drawer = document.getElementById('admin-building-drawer');
        if (drawer) drawer.classList.add('collapsed');
      }

      this.showToast('Touch or click anywhere on the campus map to place a new building or entry.', 'info');

      // Bind MapLibre map click/tap
      if (window.CampusNavigatorModule && window.CampusNavigatorModule.map) {
        const map = window.CampusNavigatorModule.map;
        
        const onMapTouch = (e) => {
          if (!this.isTouchAddMode) return;
          const lng = Number(e.lngLat.lng.toFixed(6));
          const lat = Number(e.lngLat.lat.toFixed(6));
          this.handleLocationTouched(lng, lat);
        };

        map.once('click', onMapTouch);
        this.touchAddClickListener = onMapTouch;
      }
    },

    deactivateTouchAddMode: function() {
      this.isTouchAddMode = false;
      document.body.classList.remove('admin-touch-add-mode');

      const banner = document.getElementById('admin-touch-add-banner');
      if (banner) banner.style.display = 'none';

      const btnTop = document.getElementById('btn-admin-touch-add');
      const btnDrawer = document.getElementById('btn-admin-drawer-touch-add');
      if (btnTop) btnTop.classList.remove('admin-btn-primary');
      if (btnDrawer) btnDrawer.classList.remove('admin-btn-primary');

      if (window.CampusNavigatorModule && window.CampusNavigatorModule.map && this.touchAddClickListener) {
        window.CampusNavigatorModule.map.off('click', this.touchAddClickListener);
        this.touchAddClickListener = null;
      }
    },

    handleLocationTouched: function(lng, lat) {
      this.activeTouchCoords = [lng, lat];

      // Drop animated preview beacon on map
      this.showTouchPreviewBeacon(lng, lat);

      // Deactivate touch mode
      this.deactivateTouchAddMode();

      // Open creation modal populated with touched coordinates
      this.openAddBuildingModal([lng, lat]);
      this.showToast(`Location captured: ${lng}, ${lat}. Enter building or entry details.`, 'success');
    },

    showTouchPreviewBeacon: function(lng, lat) {
      this.removeTouchPreviewBeacon();
      if (!window.CampusNavigatorModule || !window.CampusNavigatorModule.map) return;

      const el = document.createElement('div');
      el.className = 'admin-preview-beacon';
      el.innerHTML = `
        <div class="admin-preview-beacon-ripple"></div>
        <div class="admin-preview-beacon-core"></div>
      `;

      this.touchAddPreviewMarker = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat([lng, lat])
        .addTo(window.CampusNavigatorModule.map);
    },

    removeTouchPreviewBeacon: function() {
      if (this.touchAddPreviewMarker) {
        this.touchAddPreviewMarker.remove();
        this.touchAddPreviewMarker = null;
      }
    },

    // ---------------------------------------------------------------------------
    // FLOATING CONTEXT MENU (RIGHT-CLICK OR TOUCH LONG-PRESS)
    // ---------------------------------------------------------------------------
    showContextMenu: function(x, y, coords) {
      this.contextMenuCoords = coords;
      const menu = document.getElementById('admin-map-context-menu');
      const text = document.getElementById('admin-context-coords-text');
      if (!menu || !text) return;

      text.textContent = `📍 ${coords[0].toFixed(6)}, ${coords[1].toFixed(6)}`;
      menu.style.left = `${Math.min(window.innerWidth - 220, Math.max(10, x))}px`;
      menu.style.top = `${Math.min(window.innerHeight - 80, Math.max(70, y))}px`;
      menu.style.display = 'flex';
    },

    hideContextMenu: function() {
      const menu = document.getElementById('admin-map-context-menu');
      if (menu) menu.style.display = 'none';
      this.contextMenuCoords = null;
    },

    // ---------------------------------------------------------------------------
    // ADD BUILDING / ENTRY MODAL & CREATION
    // ---------------------------------------------------------------------------
    openAddBuildingModal: function(coords = null) {
      const modal = document.getElementById('admin-add-modal');
      const blkInp = document.getElementById('new-bldg-block-number');
      const entryInp = document.getElementById('new-entry-code');
      const nameInp = document.getElementById('new-bldg-name');
      const lngInp = document.getElementById('new-bldg-lng');
      const latInp = document.getElementById('new-bldg-lat');
      const coordsDisplay = document.getElementById('admin-add-coords-display');

      if (!modal) return;

      // Handle Coordinates
      if (coords && Array.isArray(coords) && coords.length === 2) {
        this.activeTouchCoords = coords;
        if (lngInp) lngInp.value = coords[0].toFixed(6);
        if (latInp) latInp.value = coords[1].toFixed(6);
        if (coordsDisplay) {
          coordsDisplay.innerHTML = `<span style="color:#34d399;">✓ Captured: ${coords[0].toFixed(6)}, ${coords[1].toFixed(6)}</span>`;
        }
      } else {
        const center = window.CampusNavigatorModule?.map?.getCenter();
        const defaultCoords = center ? [Number(center.lng.toFixed(6)), Number(center.lat.toFixed(6))] : [75.7030, 31.2550];
        this.activeTouchCoords = defaultCoords;
        if (lngInp) lngInp.value = defaultCoords[0].toFixed(6);
        if (latInp) latInp.value = defaultCoords[1].toFixed(6);
        if (coordsDisplay) {
          coordsDisplay.textContent = `${defaultCoords[0].toFixed(6)}, ${defaultCoords[1].toFixed(6)} (Default)`;
        }
      }

      // Suggest next available Block Number
      const existingBlocks = this.buildings
        .map(b => b.blockNumber)
        .filter(n => typeof n === 'number' && !isNaN(n) && n > 0);
      const nextBlock = existingBlocks.length > 0 ? (Math.max(...existingBlocks) + 1) : 56;
      if (blkInp) blkInp.value = nextBlock;

      if (entryInp) entryInp.value = '';
      if (nameInp) {
        nameInp.value = this.currentAddType === 'building' ? `Block ${nextBlock}` : '';
      }

      this.setAddType(this.currentAddType || 'building');

      modal.style.display = 'flex';
      setTimeout(() => {
        if (nameInp) nameInp.focus();
      }, 100);
    },

    setAddType: function(type) {
      this.currentAddType = type;

      const btnBldg = document.getElementById('btn-type-building');
      const btnEntry = document.getElementById('btn-type-entry');
      const groupBlock = document.getElementById('group-bldg-block-number');
      const groupEntry = document.getElementById('group-entry-code');
      const labelName = document.getElementById('label-new-bldg-name');
      const nameInp = document.getElementById('new-bldg-name');
      const catSelect = document.getElementById('new-bldg-category');
      const badgeType = document.getElementById('admin-add-type-badge');

      if (btnBldg) btnBldg.classList.toggle('active', type === 'building');
      if (btnEntry) btnEntry.classList.toggle('active', type === 'entry');

      if (type === 'building') {
        if (groupBlock) groupBlock.style.display = 'block';
        if (groupEntry) groupEntry.style.display = 'none';
        if (labelName) labelName.textContent = 'Building Name';
        if (nameInp && (!nameInp.value || nameInp.value.startsWith('Gate'))) {
          const blkInp = document.getElementById('new-bldg-block-number');
          const num = blkInp ? blkInp.value : '';
          nameInp.value = num ? `Block ${num}` : '';
        }
        if (nameInp) nameInp.placeholder = 'e.g. Block 56 or New Research Wing';
        if (badgeType) badgeType.textContent = 'New Building';
        if (catSelect && catSelect.value === 'Campus Gates & Entries') {
          catSelect.value = 'Academic & Depts';
        }
      } else {
        if (groupBlock) groupBlock.style.display = 'none';
        if (groupEntry) groupEntry.style.display = 'block';
        if (labelName) labelName.textContent = 'Campus Entry / Gate Name';
        if (nameInp && (!nameInp.value || nameInp.value.startsWith('Block'))) {
          nameInp.value = '';
        }
        if (nameInp) nameInp.placeholder = 'e.g. Main Highway Gate 1, South Bypass Entry';
        if (badgeType) badgeType.textContent = 'New Campus Entry';
        if (catSelect) catSelect.value = 'Campus Gates & Entries';
      }
    },

    closeAddBuildingModal: function() {
      const modal = document.getElementById('admin-add-modal');
      if (modal) modal.style.display = 'none';
      this.removeTouchPreviewBeacon();
    },

    handleAddBuildingSubmit: async function(e) {
      if (e) e.preventDefault();
      const blkInp = document.getElementById('new-bldg-block-number');
      const entryInp = document.getElementById('new-entry-code');
      const nameInp = document.getElementById('new-bldg-name');
      const catSelect = document.getElementById('new-bldg-category');
      const lngInp = document.getElementById('new-bldg-lng');
      const latInp = document.getElementById('new-bldg-lat');
      const submitBtn = document.getElementById('btn-submit-add-bldg');

      const isBuilding = this.currentAddType === 'building';
      const blockNumber = isBuilding && blkInp ? parseInt(blkInp.value, 10) : null;
      const entryCode = !isBuilding && entryInp ? entryInp.value.trim() : '';
      const name = nameInp ? nameInp.value.trim() : '';
      const category = catSelect ? catSelect.value : 'Academic & Depts';

      const lngVal = lngInp ? parseFloat(lngInp.value) : NaN;
      const latVal = latInp ? parseFloat(latInp.value) : NaN;

      const coordinates = (!isNaN(lngVal) && !isNaN(latVal) && lngVal !== 0 && latVal !== 0)
        ? [Number(lngVal.toFixed(6)), Number(latVal.toFixed(6))]
        : (this.activeTouchCoords || [75.7030, 31.2550]);

      if (!name) {
        this.showToast('Please provide a name for the building or campus entry.', 'warning');
        return;
      }

      if (isBuilding && !blockNumber) {
        this.showToast('Please specify a block number.', 'warning');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Creating...</span>';
      }

      const payload = {
        type: this.currentAddType,
        blockNumber: blockNumber,
        code: isBuilding ? (blockNumber ? `Block ${blockNumber}` : name) : (entryCode || name),
        shortCode: isBuilding ? (blockNumber ? String(blockNumber).padStart(2, '0') : 'B') : (entryCode ? entryCode.slice(0, 4).toUpperCase() : 'GATE'),
        pinBadge: isBuilding ? (blockNumber ? String(blockNumber) : '•') : '🚪',
        name: name,
        category: category,
        coordinates: coordinates
      };

      try {
        const res = await fetch('/api/admin/buildings/add', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.authToken}`
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (res.ok && data.success && data.building) {
          this.buildings.push(data.building);
          this.originalSnapshots.set(data.building.id, {
            coordinates: [...data.building.coordinates],
            name: data.building.name,
            category: data.building.category
          });

          // Single Source of Truth Synchronization
          this.syncGlobalDatasets(this.buildings, true);

          this.closeAddBuildingModal();
          this.removeTouchPreviewBeacon();
          this.renderBuildingsList();
          this.updateFilterCounts();

          // Fly map to new building and select it
          this.selectBuilding(data.building.id, true);

          this.showToast(`Successfully created ${data.building.code} (${data.building.name}) at [${coordinates[0]}, ${coordinates[1]}]!`, 'success');
        } else {
          throw new Error(data.message || 'Failed to add building');
        }
      } catch (err) {
        this.showToast(`Error adding building: ${err.message}`, 'error');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Add to Campus Map</span>';
        }
      }
    },

    // ---------------------------------------------------------------------------
    // DELETE BUILDING
    // ---------------------------------------------------------------------------
    promptDeleteBuilding: function(bldgId) {
      const b = this.buildings.find(item => item.id === bldgId);
      if (!b) return;

      this.deleteTargetId = bldgId;
      const nameEl = document.getElementById('admin-delete-bldg-name');
      const modal = document.getElementById('admin-delete-modal');
      if (nameEl) nameEl.textContent = `${b.code} - ${b.name}`;
      if (modal) modal.style.display = 'flex';
    },

    closeDeleteModal: function() {
      const modal = document.getElementById('admin-delete-modal');
      if (modal) modal.style.display = 'none';
      this.deleteTargetId = null;
    },

    confirmDeleteBuilding: async function() {
      if (!this.deleteTargetId) return;
      const id = this.deleteTargetId;

      try {
        const res = await fetch('/api/admin/buildings/delete', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.authToken}`
          },
          body: JSON.stringify({ id })
        });

        const data = await res.json();
        if (res.ok && data.success) {
          this.buildings = this.buildings.filter(b => b.id !== id);
          this.unsavedBuildingIds.delete(id);
          this.originalSnapshots.delete(id);

          // Single Source of Truth Sync
          this.syncGlobalDatasets(this.buildings, true);

          this.closeDeleteModal();
          this.renderBuildingsList();
          this.updateFilterCounts();

          if (this.selectedBuildingId === id) {
            this.selectedBuildingId = this.buildings.length > 0 ? this.buildings[0].id : null;
            if (this.selectedBuildingId) this.selectBuilding(this.selectedBuildingId, false);
          }

          this.showToast('Building deleted from campus database.', 'info');
        } else {
          throw new Error(data.message || 'Delete failed');
        }
      } catch (err) {
        this.showToast(`Error deleting building: ${err.message}`, 'error');
      }
    },

    // ---------------------------------------------------------------------------
    // TOPBAR STATUS & LIVE COORDINATES
    // ---------------------------------------------------------------------------
    updateStatusIndicator: function(forcedState = null) {
      const indicator = document.getElementById('admin-status-indicator');
      const textEl = document.getElementById('admin-status-text');
      const badgeEl = document.getElementById('admin-unsaved-badge');
      const undoBtn = document.getElementById('btn-admin-undo');
      const count = this.unsavedBuildingIds.size;

      if (!indicator || !textEl) return;

      if (undoBtn) undoBtn.disabled = this.undoStack.length === 0;

      if (forcedState === 'saving') {
        indicator.className = 'admin-status-indicator saving';
        textEl.textContent = 'Saving Changes...';
        if (badgeEl) badgeEl.style.display = 'none';
      } else if (count > 0 || forcedState === 'unsaved') {
        indicator.className = 'admin-status-indicator unsaved';
        textEl.textContent = 'Unsaved Changes';
        if (badgeEl) {
          badgeEl.textContent = String(count);
          badgeEl.style.display = 'inline-block';
        }
      } else {
        indicator.className = 'admin-status-indicator saved';
        textEl.textContent = 'All Saved';
        if (badgeEl) badgeEl.style.display = 'none';
      }
    },

    bindMapEditorInteractions: function() {
      if (!window.CampusNavigatorModule || !window.CampusNavigatorModule.map) return;
      const map = window.CampusNavigatorModule.map;

      // 1. Live cursor coordinates display on topbar
      const onMouseMove = (e) => {
        const coordsBox = document.getElementById('admin-cursor-coords');
        if (coordsBox && !this.activeDragMarker) {
          const lng = e.lngLat.lng.toFixed(6);
          const lat = e.lngLat.lat.toFixed(6);
          coordsBox.textContent = `Cursor: ${lng}, ${lat}`;
        }
      };

      // 2. Right-Click Context Menu on Map
      const onContextMenu = (e) => {
        if (!this.isAdminMode || this.isPlacementMode || this.isTouchAddMode) return;
        e.preventDefault();
        const lng = Number(e.lngLat.lng.toFixed(6));
        const lat = Number(e.lngLat.lat.toFixed(6));
        this.showContextMenu(e.point.x, e.point.y, [lng, lat]);
      };

      // 3. Touch Long-Press on Map Canvas (Mobile / Tablet)
      const canvas = map.getCanvas();
      let touchStartPos = null;

      const onTouchStart = (e) => {
        if (!this.isAdminMode || this.isPlacementMode || this.isTouchAddMode || e.touches.length !== 1) return;
        const touch = e.touches[0];
        touchStartPos = { x: touch.clientX, y: touch.clientY };

        this.touchHoldTimer = setTimeout(() => {
          const rect = map.getContainer().getBoundingClientRect();
          const point = { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
          const lngLat = map.unproject(point);
          const lng = Number(lngLat.lng.toFixed(6));
          const lat = Number(lngLat.lat.toFixed(6));
          this.showContextMenu(point.x, point.y, [lng, lat]);
        }, 550);
      };

      const onTouchMove = (e) => {
        if (this.touchHoldTimer && e.touches.length === 1 && touchStartPos) {
          const touch = e.touches[0];
          const dist = Math.hypot(touch.clientX - touchStartPos.x, touch.clientY - touchStartPos.y);
          if (dist > 10) {
            clearTimeout(this.touchHoldTimer);
            this.touchHoldTimer = null;
          }
        }
      };

      const onTouchEnd = () => {
        if (this.touchHoldTimer) {
          clearTimeout(this.touchHoldTimer);
          this.touchHoldTimer = null;
        }
      };

      map.on('mousemove', onMouseMove);
      map.on('contextmenu', onContextMenu);
      if (canvas) {
        canvas.addEventListener('touchstart', onTouchStart, { passive: true });
        canvas.addEventListener('touchmove', onTouchMove, { passive: true });
        canvas.addEventListener('touchend', onTouchEnd, { passive: true });
      }

      this.mapMouseMoveListener = onMouseMove;
      this.mapContextMenuListener = onContextMenu;
      this.canvasTouchListeners = { onTouchStart, onTouchMove, onTouchEnd };
    },

    unbindMapEditorInteractions: function() {
      if (window.CampusNavigatorModule && window.CampusNavigatorModule.map) {
        const map = window.CampusNavigatorModule.map;
        if (this.mapMouseMoveListener) map.off('mousemove', this.mapMouseMoveListener);
        if (this.mapContextMenuListener) map.off('contextmenu', this.mapContextMenuListener);
        const canvas = map.getCanvas();
        if (canvas && this.canvasTouchListeners) {
          canvas.removeEventListener('touchstart', this.canvasTouchListeners.onTouchStart);
          canvas.removeEventListener('touchmove', this.canvasTouchListeners.onTouchMove);
          canvas.removeEventListener('touchend', this.canvasTouchListeners.onTouchEnd);
        }
        this.mapMouseMoveListener = null;
        this.mapContextMenuListener = null;
        this.canvasTouchListeners = null;
      }
    },

    // ---------------------------------------------------------------------------
    // TOAST NOTIFICATIONS
    // ---------------------------------------------------------------------------
    showToast: function(message, type = 'info') {
      const container = document.getElementById('toast-container');
      if (!container) {
        console.log(`[AdminToast] ${type}: ${message}`);
        return;
      }

      const toast = document.createElement('div');
      toast.className = `toast toast-${type}`;
      toast.style.cssText = `
        background: rgba(10, 15, 29, 0.95);
        border: 1px solid ${type === 'success' ? '#10b981' : (type === 'error' ? '#ef4444' : '#00f2fe')};
        box-shadow: 0 4px 20px rgba(0,0,0,0.5);
        color: #ffffff;
        padding: 10px 16px;
        border-radius: 8px;
        margin-bottom: 8px;
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.8rem;
        display: flex;
        align-items: center;
        gap: 8px;
        animation: fadeIn 0.25s ease;
      `;

      const icon = type === 'success' ? '✅' : (type === 'error' ? '⚠️' : 'ℹ️');
      toast.innerHTML = `<span>${icon}</span><span>${escapeHtml(message)}</span>`;
      container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }, 4000);
    },

    // ---------------------------------------------------------------------------
    // UI EVENT BINDINGS
    // ---------------------------------------------------------------------------
    bindUIEvents: function() {
      // 1. Launch Buttons (Desktop Sidebar + Map Mode Pill)
      const btnLaunchPill = document.getElementById('btn-admin-editor-launch');
      const btnSidebarAdmin = document.getElementById('btn-sidebar-admin-editor');
      const btnSettingsAdmin = document.getElementById('btn-settings-admin-editor');

      const onLaunch = () => {
        if (this.authToken) {
          this.enterAdminMode();
        } else {
          this.openLoginModal();
        }
      };

      if (btnLaunchPill) btnLaunchPill.addEventListener('click', onLaunch);
      if (btnSidebarAdmin) btnSidebarAdmin.addEventListener('click', onLaunch);
      if (btnSettingsAdmin) btnSettingsAdmin.addEventListener('click', onLaunch);

      // 2. Admin Auth Modal Controls
      const formLogin = document.getElementById('admin-login-form');
      const btnCloseAuth = document.getElementById('btn-close-admin-auth');
      const btnCancelAuth = document.getElementById('btn-cancel-admin-auth');

      if (formLogin) formLogin.addEventListener('submit', (e) => this.handleLoginSubmit(e));
      if (btnCloseAuth) btnCloseAuth.addEventListener('click', () => this.closeLoginModal());
      if (btnCancelAuth) btnCancelAuth.addEventListener('click', () => this.closeLoginModal());

      // 3. Topbar Controls
      const btnToggleDrawer = document.getElementById('btn-admin-toggle-drawer');
      const btnCloseDrawer = document.getElementById('btn-close-admin-drawer');
      const btnSaveAll = document.getElementById('btn-admin-save-all');
      const btnResetChanges = document.getElementById('btn-admin-reset-changes');
      const btnUndo = document.getElementById('btn-admin-undo');
      const btnExit = document.getElementById('btn-admin-exit');

      if (btnToggleDrawer) {
        btnToggleDrawer.addEventListener('click', () => {
          const drawer = document.getElementById('admin-building-drawer');
          if (drawer) {
            const isCollapsing = !drawer.classList.contains('collapsed');
            drawer.classList.toggle('collapsed');
            document.body.classList.toggle('admin-drawer-collapsed', isCollapsing);
          }
        });
      }
      if (btnCloseDrawer) {
        btnCloseDrawer.addEventListener('click', () => {
          const drawer = document.getElementById('admin-building-drawer');
          if (drawer) {
            drawer.classList.add('collapsed');
            document.body.classList.add('admin-drawer-collapsed');
          }
        });
      }
      if (btnSaveAll) btnSaveAll.addEventListener('click', () => this.saveAllChanges());
      if (btnResetChanges) btnResetChanges.addEventListener('click', () => this.resetUnsavedChanges());
      if (btnUndo) btnUndo.addEventListener('click', () => this.undoLastAction());
      if (btnExit) btnExit.addEventListener('click', () => this.exitAdminMode());

      // 4. Inspector Action Buttons
      const btnPick = document.getElementById('btn-admin-pick-location');
      const btnDrag = document.getElementById('btn-admin-toggle-drag');
      const btnSaveSingle = document.getElementById('btn-admin-save-single');
      const btnUndoSingle = document.getElementById('btn-admin-undo-single');
      const btnDeleteBldg = document.getElementById('btn-admin-delete-bldg');

      if (btnPick) btnPick.addEventListener('click', () => this.togglePlacementMode());
      if (btnDrag) {
        btnDrag.addEventListener('click', () => {
          this.isDragMode = !this.isDragMode;
          btnDrag.classList.toggle('active', this.isDragMode);
          if (this.selectedBuildingId) {
            if (this.isDragMode) this.enableMarkerDrag(this.selectedBuildingId);
            else this.disableAllMarkerDragging();
          }
        });
      }
      if (btnSaveSingle) {
        btnSaveSingle.addEventListener('click', () => {
          if (this.selectedBuildingId) this.saveLocationSingle(this.selectedBuildingId);
        });
      }
      if (btnUndoSingle) {
        btnUndoSingle.addEventListener('click', () => this.undoLastAction());
      }
      if (btnDeleteBldg) {
        btnDeleteBldg.addEventListener('click', () => {
          if (this.selectedBuildingId) this.promptDeleteBuilding(this.selectedBuildingId);
        });
      }

      // 5. Inspector Input Changes (Name & Category)
      const nameInp = document.getElementById('admin-inp-bldg-name');
      const catSelect = document.getElementById('admin-inp-bldg-category');
      const lngInp = document.getElementById('admin-inp-bldg-lng');
      const latInp = document.getElementById('admin-inp-bldg-lat');

      if (nameInp) {
        nameInp.addEventListener('input', () => {
          if (!this.selectedBuildingId) return;
          const b = this.buildings.find(x => x.id === this.selectedBuildingId);
          if (b) {
            const newName = nameInp.value;
            b.name = newName;
            b.officialLpuTitle = newName;
            b.tag = newName;
            this.unsavedBuildingIds.add(b.id);
            this.updateStatusIndicator();
            this.updateFilterCounts();

            // Live-update Inspector header, Drawer row, and Map Marker label immediately
            const badgeText = b.shortCode || (b.blockNumber ? String(b.blockNumber).padStart(2, '0') : b.code);
            const inspTitle = document.getElementById('admin-insp-name-title');
            if (inspTitle) inspTitle.textContent = `Block ${badgeText} - ${newName}`;

            const listRow = document.querySelector(`.admin-bldg-item[data-id="${b.id}"] .admin-item-name`);
            if (listRow) listRow.textContent = newName;

            const markerEl = document.getElementById(`map-marker-${b.id}`);
            if (markerEl) {
              markerEl.classList.add('admin-unsaved');
              const lbl = markerEl.querySelector('.bldg-name-label');
              if (lbl) lbl.textContent = newName;
              const badge = markerEl.querySelector('.maplibre-bldg-badge');
              if (badge) badge.setAttribute('title', `${b.code} - ${newName}`);
            }

            const btnSave = document.getElementById('btn-admin-save-single');
            if (btnSave) btnSave.disabled = false;
          }
        });
      }

      if (catSelect) {
        catSelect.addEventListener('change', () => {
          if (!this.selectedBuildingId) return;
          const b = this.buildings.find(x => x.id === this.selectedBuildingId);
          if (b) {
            b.category = catSelect.value;
            this.unsavedBuildingIds.add(b.id);
            this.updateStatusIndicator();
            this.updateFilterCounts();
            const btnSave = document.getElementById('btn-admin-save-single');
            if (btnSave) btnSave.disabled = false;
          }
        });
      }

      const onManualCoordsChange = () => {
        if (!this.selectedBuildingId) return;
        const lng = parseFloat(lngInp.value);
        const lat = parseFloat(latInp.value);
        if (!isNaN(lng) && !isNaN(lat) && lng !== 0 && lat !== 0) {
          this.applyNewCoordinates(this.selectedBuildingId, [lng, lat], 'manual');
        }
      };

      if (lngInp) lngInp.addEventListener('change', onManualCoordsChange);
      if (latInp) latInp.addEventListener('change', onManualCoordsChange);

      // 6. Search & Filter Pills
      const searchInp = document.getElementById('admin-bldg-search-input');
      if (searchInp) {
        searchInp.addEventListener('input', (e) => {
          this.searchQuery = e.target.value;
          this.renderBuildingsList();
        });
      }

      const filterPills = document.querySelectorAll('#admin-filter-pills .admin-filter-pill');
      filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
          filterPills.forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          this.activeFilter = pill.getAttribute('data-filter') || 'all';
          this.renderBuildingsList();
        });
      });

      // 7. Add Building Modal Controls & Touch-to-Add Triggers
      const btnTopTouchAdd = document.getElementById('btn-admin-touch-add');
      const btnDrawerTouchAdd = document.getElementById('btn-admin-drawer-touch-add');
      const btnCancelTouchAdd = document.getElementById('btn-cancel-touch-add');
      const btnRetouch = document.getElementById('btn-retouch-location');
      const btnTypeBldg = document.getElementById('btn-type-building');
      const btnTypeEntry = document.getElementById('btn-type-entry');
      const btnContextAdd = document.getElementById('btn-context-add-here');

      if (btnTopTouchAdd) btnTopTouchAdd.addEventListener('click', () => this.toggleTouchAddMode());
      if (btnDrawerTouchAdd) btnDrawerTouchAdd.addEventListener('click', () => this.toggleTouchAddMode());
      if (btnCancelTouchAdd) btnCancelTouchAdd.addEventListener('click', () => this.deactivateTouchAddMode());

      if (btnRetouch) {
        btnRetouch.addEventListener('click', () => {
          this.closeAddBuildingModal();
          this.activateTouchAddMode();
        });
      }

      if (btnTypeBldg) btnTypeBldg.addEventListener('click', () => this.setAddType('building'));
      if (btnTypeEntry) btnTypeEntry.addEventListener('click', () => this.setAddType('entry'));

      if (btnContextAdd) {
        btnContextAdd.addEventListener('click', () => {
          if (this.contextMenuCoords) {
            const coords = [...this.contextMenuCoords];
            this.hideContextMenu();
            this.handleLocationTouched(coords[0], coords[1]);
          }
        });
      }

      // Close context menu on outside click
      document.addEventListener('click', (e) => {
        const menu = document.getElementById('admin-map-context-menu');
        if (menu && menu.style.display !== 'none' && !menu.contains(e.target)) {
          this.hideContextMenu();
        }
      });

      const btnOpenAdd = document.getElementById('btn-admin-open-add-modal');
      const formAdd = document.getElementById('admin-add-building-form');
      const btnCloseAdd = document.getElementById('btn-close-add-modal');
      const btnCancelAdd = document.getElementById('btn-cancel-add-bldg');

      if (btnOpenAdd) btnOpenAdd.addEventListener('click', () => this.openAddBuildingModal());
      if (formAdd) formAdd.addEventListener('submit', (e) => this.handleAddBuildingSubmit(e));
      if (btnCloseAdd) btnCloseAdd.addEventListener('click', () => this.closeAddBuildingModal());
      if (btnCancelAdd) btnCancelAdd.addEventListener('click', () => this.closeAddBuildingModal());

      // 8. Delete Confirmation Modal Controls
      const btnConfirmDelete = document.getElementById('btn-confirm-delete');
      const btnCancelDelete = document.getElementById('btn-cancel-delete');
      const btnCloseDelete = document.getElementById('btn-close-delete-modal');

      if (btnConfirmDelete) btnConfirmDelete.addEventListener('click', () => this.confirmDeleteBuilding());
      if (btnCancelDelete) btnCancelDelete.addEventListener('click', () => this.closeDeleteModal());
      if (btnCloseDelete) btnCloseDelete.addEventListener('click', () => this.closeDeleteModal());

      // 9. Global Escape Key Listener for Modals & Placement Mode
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (this.isPlacementMode) {
            this.deactivatePlacementMode();
          } else if (this.isTouchAddMode) {
            this.deactivateTouchAddMode();
          } else {
            this.hideContextMenu();
            this.closeLoginModal();
            this.closeAddBuildingModal();
            this.closeDeleteModal();
          }
        }
      });
    }
  };

  // Helper utility for safe HTML interpolation
  function escapeHtml(str) {
    if (typeof str !== 'string') return String(str || '');
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Expose globally on window
  window.AdminMapEditor = AdminMapEditor;

  // Initialize once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => AdminMapEditor.init());
  } else {
    AdminMapEditor.init();
  }

})(window, document);
