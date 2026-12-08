document.addEventListener('DOMContentLoaded', () => {
  // ==================== 1. CATALOG METADATA FOR PAIRING POP-UPS ====================
  const menuCatalog = [
    {
      id: 1,
      name: "Kulhad Masala Chai",
      price: 120,
      origin: "Upper Assam • Terracotta",
      comboPairings: [
        { targetId: 4, discountPrice: 125, tag: "Save ₹25" },
        { targetId: 6, discountPrice: 115, tag: "Save ₹25" }
      ]
    },
    {
      id: 2,
      name: "Darjeeling First Flush",
      price: 160,
      origin: "Kurseong • 6,200 ft",
      comboPairings: [
        { targetId: 5, discountPrice: 155, tag: "Save ₹30" },
        { targetId: 8, discountPrice: 190, tag: "Save ₹35" }
      ]
    },
    {
      id: 3,
      name: "Dooars Misty Green Tea",
      price: 145,
      origin: "Kalimpong Foothills",
      comboPairings: [
        { targetId: 6, discountPrice: 115, tag: "Save ₹25" },
        { targetId: 8, discountPrice: 190, tag: "Save ₹35" }
      ]
    },
    {
      id: 4,
      name: "Kolkata Cardamom Bun",
      price: 150,
      origin: "Baked 8:00 AM • Eggless",
      comboPairings: [
        { targetId: 2, discountPrice: 135, tag: "Save ₹25" },
        { targetId: 1, discountPrice: 100, tag: "Save ₹20" },
        { targetId: 10, discountPrice: 145, tag: "Save ₹30" }
      ]
    },
    {
      id: 5,
      name: "Almond Frangipane Croissant",
      price: 185,
      origin: "27-Layer Lamination • Eggless",
      comboPairings: [
        { targetId: 2, discountPrice: 135, tag: "Save ₹25" },
        { targetId: 11, discountPrice: 150, tag: "Save ₹30" }
      ]
    },
    {
      id: 6,
      name: "Country Sourdough & Cultured Butter",
      price: 140,
      origin: "24-Hr Starter 'Gouri'",
      comboPairings: [
        { targetId: 3, discountPrice: 120, tag: "Save ₹25" },
        { targetId: 12, discountPrice: 130, tag: "Save ₹25" }
      ]
    },
    {
      id: 7,
      name: "Smoked Paneer Rosemary Focaccia",
      price: 210,
      origin: "Stone-Deck Baked",
      comboPairings: [
        { targetId: 11, discountPrice: 150, tag: "Save ₹30" },
        { targetId: 12, discountPrice: 130, tag: "Save ₹25" }
      ]
    },
    {
      id: 8,
      name: "Roasted Mushroom & Thyme Tartine",
      price: 225,
      origin: "Open-Faced Sourdough",
      comboPairings: [
        { targetId: 2, discountPrice: 135, tag: "Save ₹25" },
        { targetId: 3, discountPrice: 120, tag: "Save ₹25" }
      ]
    },
    {
      id: 9,
      name: "Caramelized Onion & Cheddar Brioche Melt",
      price: 235,
      origin: "Griddled to Order",
      comboPairings: [
        { targetId: 1, discountPrice: 100, tag: "Save ₹20" },
        { targetId: 11, discountPrice: 150, tag: "Save ₹30" }
      ]
    },
    {
      id: 10,
      name: "Rose & Pistachio Hot Cocoa",
      price: 175,
      origin: "70% Idukki Single-Origin",
      comboPairings: [
        { targetId: 4, discountPrice: 125, tag: "Save ₹25" },
        { targetId: 5, discountPrice: 155, tag: "Save ₹30" }
      ]
    },
    {
      id: 11,
      name: "Spiced Orange Cold Brew Tonic",
      price: 180,
      origin: "18-Hr Chikmagalur Steep",
      comboPairings: [
        { targetId: 7, discountPrice: 175, tag: "Save ₹35" },
        { targetId: 5, discountPrice: 155, tag: "Save ₹30" }
      ]
    },
    {
      id: 12,
      name: "Gondhoraj Iced Tea Sparkler",
      price: 155,
      origin: "Bengal Fragrant Lime",
      comboPairings: [
        { targetId: 6, discountPrice: 115, tag: "Save ₹25" },
        { targetId: 7, discountPrice: 175, tag: "Save ₹35" }
      ]
    }
  ];

  // ==================== 2. LIVE BARDHAMAN CAFÉ HOURS STATUS ====================
  function updateCafeLiveStatus() {
    const badgeText = document.getElementById('live-status-text');
    const badgeDot = document.getElementById('live-status-dot');
    if (!badgeText || !badgeDot) return;

    const now = new Date();
    const day = now.getDay();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const isWeekend = (day === 0 || day === 6);
    const openMinutes = isWeekend ? (8 * 60 + 30) : (8 * 60);
    const closeMinutes = isWeekend ? (22 * 60 + 30) : (21 * 60 + 30);

    if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
      badgeText.textContent = isWeekend
        ? "Open Now • Serving Until 10:30 PM"
        : "Open Now • Serving Until 9:30 PM";
      badgeDot.className = "w-2.5 h-2.5 rounded-full bg-[#15803D]";
    } else {
      badgeText.textContent = isWeekend
        ? "Ovens Resting • Opens 8:30 AM"
        : "Ovens Resting • Opens 8:00 AM";
      badgeDot.className = "w-2.5 h-2.5 rounded-full bg-[#C69320]";
    }
  }
  updateCafeLiveStatus();

  // ==================== 3. INTERACTIVE CAFÉ FLOORPLAN & SEATING SELECTOR ====================
  const seatingZones = {
    booths: {
      title: "Window Reading Booths (Booths #1 – #4)",
      badge: "Solo Study & Quiet Pairings",
      capacity: "1 – 2 Guests per Booth",
      acoustics: "Library-Hushed • Ambient Instrumental",
      amenities: "Dedicated 65W Type-C & AC Power Outlets + Warm Brass Task Lamp",
      desc: "Tucked beside tall teak-framed casement windows overlooking the Golapbag neem canopy. Designed for unhurried reading, journaling, and deep laptop focus with bottomless stoneware tea service.",
      selectValue: "Window Reading Booth (1–2 Guests)"
    },
    courtyard: {
      title: "The Terracotta Courtyard Verandah",
      badge: "Open-Air Mist & Garden Breeze",
      capacity: "2 – 4 Guests per Table",
      acoustics: "Gentle Breeze & Birdsong",
      amenities: "Hand-Thrown Krishnanagar Planters • Shaded Pergola • Pet-Friendly",
      desc: "Our sunlit inner courtyard paved in handmade red clay tiles and framed by fragrant jasmine and frangipani. Ideal for golden-hour conversations over Kulhad Masala Chai and warm cardamom buns.",
      selectValue: "Terracotta Courtyard Verandah (2–4 Guests)"
    },
    hearth: {
      title: "The Stone-Deck Hearth Counter",
      badge: "Front-Row Bakehouse Aromas",
      capacity: "1 – 2 Guests (High Teak Stools)",
      acoustics: "Warm Kitchen Crackles & Espresso Steam",
      amenities: "Direct View of Sourdough Scoring & Pour-Over Bar",
      desc: "Watch Nandini and our bakers score 24-hour fermented loaves and brew single-estate Kurseong flushes at 85°C right across the solid teak counter.",
      selectValue: "Stone-Deck Hearth Counter (1–2 Guests)"
    },
    cupping: {
      title: "The First-Flush Tasting Table",
      badge: "Small Gatherings & Book Clubs",
      capacity: "4 – 6 Guests (Communal Slab)",
      acoustics: "Conversational • Semi-Private Alcove",
      amenities: "Live-Edge Sal Wood Table • Dedicated Sommelier Flight Option",
      desc: "A single hand-planed sal wood table in our rear heritage alcove, crafted for study groups, weekend tea cuppings, and celebratory sourdough brunches.",
      selectValue: "First-Flush Tasting Table (4–6 Guests)"
    }
  };

  const seatingSelect = document.getElementById('visit-seating-select');

  function activateSeatingZone(zoneKey) {
    const zone = seatingZones[zoneKey];
    if (!zone) return;

    document.querySelectorAll('.blueprint-spot').forEach(spot => {
      spot.classList.toggle('selected-spot', spot.dataset.zone === zoneKey);
    });

    document.getElementById('zone-detail-badge').textContent = zone.badge;
    document.getElementById('zone-detail-title').textContent = zone.title;
    document.getElementById('zone-detail-desc').textContent = zone.desc;
    document.getElementById('zone-detail-cap').textContent = zone.capacity;
    document.getElementById('zone-detail-sound').textContent = zone.acoustics;
    document.getElementById('zone-detail-perk').textContent = zone.amenities;

    if (seatingSelect) {
      seatingSelect.value = zone.selectValue;
    }
  }

  document.querySelectorAll('.blueprint-spot').forEach(el => {
    el.addEventListener('click', () => {
      activateSeatingZone(el.dataset.zone);
    });
  });

// ==================== 4. PRE-ORDERED TRAY STATE + INSTANCE-SAFE GROUPING ====================
  let savedTray = [];
  try {
    const params = new URLSearchParams(window.location.search);
    const urlTray = params.get('tray');
    if (urlTray) {
      const parsedUrlTray = JSON.parse(urlTray);
      if (Array.isArray(parsedUrlTray) && parsedUrlTray.length > 0) {
        savedTray = parsedUrlTray;
        localStorage.setItem('mittiMistTray', JSON.stringify(savedTray));
      }

      // Strip ?tray=... from URL bar after reading so manual reloads start fresh if cleared
      const cleanUrl = window.location.pathname + window.location.hash;
      window.history.replaceState({}, document.title, cleanUrl);
    } else {
      const raw = localStorage.getItem('mittiMistTray');
      if (raw) {
        const parsed = JSON.parse(raw);
        savedTray = Array.isArray(parsed) ? parsed : [];
      }
    }
  } catch (err) {
    console.error('Tray load error:', err);
    savedTray = [];
  }

  let selectedPairingIds = new Set();
  let currentBaseDish = null;
  let currentBaseUid = null;
  let pendingRemovalParentUid = null;

  function persistTray() {
    try {
      localStorage.setItem('mittiMistTray', JSON.stringify(savedTray));
    } catch (e) {}
  }

  // Group identical items visually while preserving exact instance order & parentUid ownership
  function getGroupedTrayRows() {
    const groups = [];
    const map = new Map();

    savedTray.forEach(item => {
      const key = item.isComboAddon
        ? `addon-${item.id}-${item.price}-${item.parentUid || 'none'}`
        : `base-${item.id}-${item.price}`;

      if (!map.has(key)) {
        const group = {
          key,
          id: item.id,
          name: item.name,
          baseName: item.baseName || item.name,
          origin: item.origin,
          price: Number(item.price) || 0,
          originalPrice: Number(item.originalPrice) || Number(item.price) || 0,
          isComboAddon: Boolean(item.isComboAddon),
          parentUid: item.parentUid || null,
          instances: [item] // Chronological order: index 0 = oldest, last index = newest
        };
        map.set(key, group);
        groups.push(group);
      } else {
        map.get(key).instances.push(item);
      }
    });

    return groups;
  }
  // ==================== 5. QUANTITY INCREMENT (+) & INSTANCE-AWARE DECREMENT (−) ====================
  window.incrementTrayGroup = function(groupKey) {
    const groups = getGroupedTrayRows();
    const grp = groups.find(g => g.key === groupKey);
    if (!grp) return;

    const catalogItem = menuCatalog.find(m => m.id === grp.id);
    if (!catalogItem) return;

    if (grp.isComboAddon) {
      // Increment discounted pairing add-on linked to the same parentUid
      const template = grp.instances[grp.instances.length - 1];
      savedTray.push({
        ...template,
        uid: Date.now() + Math.random()
      });
      persistTray();
      renderAllTrayViews();
      return;
    }

    // Incrementing an original base item: create new independent instance + open pairing offer
    const newBaseUid = Date.now() + Math.random();
    savedTray.push({
      uid: newBaseUid,
      id: catalogItem.id,
      baseName: catalogItem.name,
      name: catalogItem.name,
      origin: catalogItem.origin,
      originalOrigin: catalogItem.origin,
      price: catalogItem.price,
      originalPrice: catalogItem.price,
      isComboAddon: false,
      parentUid: null
    });

    persistTray();
    renderAllTrayViews();
    openVisitPairingModal(catalogItem, newBaseUid);
  };

  window.decrementTrayGroup = function(groupKey) {
    const groups = getGroupedTrayRows();
    const grp = groups.find(g => g.key === groupKey);
    if (!grp || grp.instances.length === 0) return;

    // LIFO: Always remove the most recently added instance first!
    // If Chai #1 has a discounted bun and Chai #2 does not, clicking "-" removes Chai #2 first,
    // leaving Chai #1 and its discounted bun completely intact.
    const targetInstance = grp.instances[grp.instances.length - 1];

    if (!grp.isComboAddon) {
      const linkedPairings = savedTray.filter(
        item => item.isComboAddon && item.parentUid === targetInstance.uid
      );

      if (linkedPairings.length > 0) {
        openVisitComboRemovalModal(targetInstance, linkedPairings);
        return;
      }
    }

    savedTray = savedTray.filter(item => item.uid !== targetInstance.uid);
    persistTray();
    renderAllTrayViews();
  };

  window.removeSingleTrayInstance = function(uid) {
    const targetInstance = savedTray.find(item => item.uid === uid);
    if (!targetInstance) return;

    const linkedPairings = savedTray.filter(
      item => item.isComboAddon && item.parentUid === uid
    );

    if (linkedPairings.length > 0) {
      openVisitComboRemovalModal(targetInstance, linkedPairings);
      return;
    }

    savedTray = savedTray.filter(item => item.uid !== uid);
    persistTray();
    renderAllTrayViews();
  };

  // ==================== 6. DISCOUNTED PAIRING POP-UP ON VISIT PAGE ====================
  function openVisitPairingModal(baseDish, baseUid) {
    currentBaseDish = baseDish;
    currentBaseUid = baseUid;
    selectedPairingIds.clear();

    const pairingModal = document.getElementById('visit-pairing-modal');
    const baseNameEl = document.getElementById('visit-pairing-base-dish');
    const optionsListEl = document.getElementById('visit-pairing-options-list');
    if (!pairingModal || !optionsListEl) return;

    baseNameEl.textContent = baseDish.name;

    const options = (baseDish.comboPairings || []).map(p => {
      const target = menuCatalog.find(m => m.id === p.targetId);
      return target ? { ...target, discountPrice: p.discountPrice, tag: p.tag } : null;
    }).filter(Boolean);

    optionsListEl.innerHTML = options.map(opt => `
      <div class="pairing-option-row p-3.5 flex items-center justify-between gap-3" onclick="toggleVisitPairingOption(${opt.id}, this)">
        <div class="flex items-center gap-3">
          <input type="checkbox" id="visit-pair-chk-${opt.id}" class="w-4 h-4 accent-[#A81C24] pointer-events-none" />
          <div>
            <p class="font-serif font-bold text-sm text-[#1E1412] leading-snug">${opt.name}</p>
            <p class="text-[11px] text-[#9B6F10] font-medium">${opt.origin}</p>
          </div>
        </div>
        <div class="text-right shrink-0">
          <span class="inline-block text-[10px] font-bold uppercase tracking-wider bg-[#FBECEF] text-[#A81C24] border border-[#C69320]/60 px-2 py-0.5 rounded-full mb-0.5">
            ${opt.tag}
          </span>
          <div class="flex items-center justify-end gap-1.5">
            <span class="text-xs text-[#1E1412]/45 line-through">₹${opt.price}</span>
            <span class="font-serif font-bold text-base text-[#A81C24]">₹${opt.discountPrice}</span>
          </div>
        </div>
      </div>
    `).join('');

    updateVisitPairingConfirmBtn();
    pairingModal.classList.add('open');
  }

  window.toggleVisitPairingOption = function(targetId, rowEl) {
    const chk = document.getElementById(`visit-pair-chk-${targetId}`);
    if (selectedPairingIds.has(targetId)) {
      selectedPairingIds.delete(targetId);
      rowEl.classList.remove('selected');
      if (chk) chk.checked = false;
    } else {
      selectedPairingIds.add(targetId);
      rowEl.classList.add('selected');
      if (chk) chk.checked = true;
    }
    updateVisitPairingConfirmBtn();
  };

  function updateVisitPairingConfirmBtn() {
    const btn = document.getElementById('visit-confirm-pairings-btn');
    if (!btn) return;
    btn.textContent = selectedPairingIds.size === 0
      ? "Keep Individual Dish Only"
      : `Add ${selectedPairingIds.size} Selected Pairing${selectedPairingIds.size > 1 ? 's' : ''} to Tray`;
  }

  const visitConfirmPairingsBtn = document.getElementById('visit-confirm-pairings-btn');
  if (visitConfirmPairingsBtn) {
    visitConfirmPairingsBtn.addEventListener('click', () => {
      if (currentBaseDish && currentBaseUid && selectedPairingIds.size > 0) {
        selectedPairingIds.forEach(targetId => {
          const pairMeta = currentBaseDish.comboPairings.find(p => p.targetId === targetId);
          const targetDish = menuCatalog.find(m => m.id === targetId);
          if (pairMeta && targetDish) {
            savedTray.push({
              uid: Date.now() + Math.random(),
              id: targetDish.id,
              baseName: targetDish.name,
              name: targetDish.name,
              origin: `${pairMeta.tag} • Paired w/ ${currentBaseDish.name}`,
              originalOrigin: targetDish.origin,
              price: pairMeta.discountPrice,
              originalPrice: targetDish.price,
              isComboAddon: true,
              parentUid: currentBaseUid
            });
          }
        });
        persistTray();
        renderAllTrayViews();
      }
      closeVisitPairingModal();
    });
  }

  function closeVisitPairingModal() {
    const m = document.getElementById('visit-pairing-modal');
    if (m) m.classList.remove('open');
  }

  const closeVisitPairingBtn = document.getElementById('close-visit-pairing-btn');
  const visitPairingOverlay = document.getElementById('visit-pairing-overlay');
  if (closeVisitPairingBtn) closeVisitPairingBtn.addEventListener('click', closeVisitPairingModal);
  if (visitPairingOverlay) visitPairingOverlay.addEventListener('click', closeVisitPairingModal);

  // ==================== 7. COMBO-AWARE REMOVAL POP-UP ON VISIT PAGE ====================
  function openVisitComboRemovalModal(mainItem, linkedPairings) {
    pendingRemovalParentUid = mainItem.uid;

    const modal = document.getElementById('visit-combo-remove-modal');
    const mainNameEl = document.getElementById('visit-combo-remove-main-name');
    const listEl = document.getElementById('visit-combo-remove-pairings-list');
    const keepBtn = document.getElementById('visit-keep-pairings-regular-btn');
    if (!modal || !listEl) return;

    mainNameEl.textContent = mainItem.name;

    listEl.innerHTML = linkedPairings.map(p => `
      <div class="combo-remove-inner-card flex items-center justify-between gap-2 text-xs sm:text-sm">
        <div>
          <span class="block text-[9px] font-bold uppercase tracking-widest text-[#A81C24]">Discounted Pairing</span>
          <span class="font-serif font-bold text-[#1E1412]">${p.baseName || p.name}</span>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <span class="gold-strike-price text-xs font-semibold">₹${p.price}</span>
          <span class="font-serif font-bold text-base text-[#A81C24]">→ ₹${p.originalPrice}</span>
        </div>
      </div>
    `).join('');

    const totalRegular = linkedPairings.reduce((s, p) => s + (Number(p.originalPrice) || 0), 0);
    if (keepBtn) {
      keepBtn.textContent = `Keep ${linkedPairings.length === 1 ? 'Item' : 'Items'} at Original Price (₹${totalRegular})`;
    }

    modal.classList.add('open');
  }

  function closeVisitComboRemovalModal() {
    pendingRemovalParentUid = null;
    const modal = document.getElementById('visit-combo-remove-modal');
    if (modal) modal.classList.remove('open');
  }

  const visitKeepPairingsBtn = document.getElementById('visit-keep-pairings-regular-btn');
  if (visitKeepPairingsBtn) {
    visitKeepPairingsBtn.addEventListener('click', () => {
      if (!pendingRemovalParentUid) return;

      savedTray = savedTray
        .filter(item => item.uid !== pendingRemovalParentUid)
        .map(item => {
          if (item.isComboAddon && item.parentUid === pendingRemovalParentUid) {
            return {
              ...item,
              name: item.baseName || item.name,
              origin: item.originalOrigin || item.origin,
              price: item.originalPrice,
              isComboAddon: false,
              parentUid: null
            };
          }
          return item;
        });

      persistTray();
      renderAllTrayViews();
      closeVisitComboRemovalModal();
    });
  }

  const visitRemoveAllComboBtn = document.getElementById('visit-remove-all-combo-btn');
  if (visitRemoveAllComboBtn) {
    visitRemoveAllComboBtn.addEventListener('click', () => {
      if (!pendingRemovalParentUid) return;

      savedTray = savedTray.filter(
        item => item.uid !== pendingRemovalParentUid && item.parentUid !== pendingRemovalParentUid
      );

      persistTray();
      renderAllTrayViews();
      closeVisitComboRemovalModal();
    });
  }

  const closeVisitComboRemoveBtn = document.getElementById('close-visit-combo-remove-btn');
  const visitComboRemoveOverlay = document.getElementById('visit-combo-remove-overlay');
  if (closeVisitComboRemoveBtn) closeVisitComboRemoveBtn.addEventListener('click', closeVisitComboRemovalModal);
  if (visitComboRemoveOverlay) visitComboRemoveOverlay.addEventListener('click', closeVisitComboRemovalModal);

  // ==================== 8. RENDER INLINE BOOKING TRAY + REVIEW TRAY POP-UP ====================
  const preorderPanel = document.getElementById('visit-preorder-panel');
  const preorderEmptyHint = document.getElementById('visit-preorder-empty-hint');
  const preorderList = document.getElementById('visit-preorder-list');
  const preorderTotal = document.getElementById('visit-preorder-total');
  const includePreorderChk = document.getElementById('include-preorder-checkbox');

  const visitTrayModal = document.getElementById('visit-tray-modal');
  const visitModalTrayList = document.getElementById('visit-modal-tray-list');
  const visitModalTrayTotal = document.getElementById('visit-modal-tray-total');

  function renderAllTrayViews() {
    const groups = getGroupedTrayRows();
    const totalSum = savedTray.reduce((acc, item) => acc + (Number(item.price) || 0), 0);

    // 1. Inline Booking Form Summary
    // 1. Inline Booking Form Summary
    if (preorderPanel && preorderList && preorderTotal) {
      if (groups.length === 0) {
        preorderPanel.classList.add('hidden');
        if (preorderEmptyHint) preorderEmptyHint.classList.remove('hidden');
      } else {
        if (preorderEmptyHint) preorderEmptyHint.classList.add('hidden');
        preorderPanel.classList.remove('hidden');

        preorderList.innerHTML = groups.map((grp, idx) => {
          const qty = grp.instances.length;
          const lineTotal = grp.price * qty;
          const lineOrigTotal = grp.originalPrice * qty;

          return `
            <div class="py-3 border-b border-[#C69320]/30 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
              <div class="min-w-0 flex-1">
                ${grp.isComboAddon
                  ? `<span class="inline-block whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.14em] text-[#A81C24] bg-[#FBECEF] border border-[#C69320]/60 px-2.5 py-0.5 rounded-full mb-1">Discounted Pairing</span>`
                  : ``
                }
                <p class="font-serif font-bold text-sm text-[#1E1412] leading-snug break-words">${idx + 1}. ${grp.name}</p>
                <p class="text-[11px] text-[#9B6F10] leading-snug mt-0.5">${grp.origin}</p>
              </div>

              <div class="flex items-center justify-between sm:justify-end gap-3 pt-1 sm:pt-0 shrink-0">
                <div class="qty-pill" aria-label="Adjust quantity for ${grp.name}">
                  <button type="button" onclick="decrementTrayGroup('${grp.key}')" class="qty-pill-btn" title="Decrease quantity">−</button>
                  <span class="text-xs font-extrabold text-[#1E1412] min-w-[1rem] text-center">${qty}</span>
                  <button type="button" onclick="incrementTrayGroup('${grp.key}')" class="qty-pill-btn" title="Increase quantity">+</button>
                </div>

                <div class="text-right min-w-[4rem]">
                  ${grp.isComboAddon && grp.originalPrice > grp.price
                    ? `<span class="gold-strike-price text-[11px] font-semibold mr-1 sm:mr-0 sm:block">₹${lineOrigTotal}</span>
                       <span class="font-serif font-bold text-sm sm:text-base text-[#A81C24]">₹${lineTotal}</span>`
                    : `<span class="font-serif font-bold text-sm sm:text-base text-[#A81C24]">₹${lineTotal}</span>`
                  }
                </div>
              </div>
            </div>
          `;
        }).join('');

        preorderTotal.textContent = `₹${totalSum}`;
      }
    }

    // 2. "Edit Tray" Review Pop-Up Modal
    if (visitModalTrayList && visitModalTrayTotal) {
      if (groups.length === 0) {
        visitModalTrayList.innerHTML = `<p class="text-sm text-[#1E1412]/65 py-6 text-center">Your tasting tray is currently empty.</p>`;
      } else {
        visitModalTrayList.innerHTML = groups.map((grp, idx) => {
          const qty = grp.instances.length;
          const lineTotal = grp.price * qty;
          const lineOrigTotal = grp.originalPrice * qty;

          return `
            <div class="py-3.5 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
              <div class="min-w-0 flex-1">
                ${grp.isComboAddon
                  ? `<span class="inline-block whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.14em] text-[#A81C24] bg-[#FBECEF] border border-[#C69320]/60 px-2.5 py-0.5 rounded-full mb-1">Discounted Pairing</span>`
                  : ``
                }
                <p class="font-serif font-bold text-[#1E1412] leading-snug break-words">${idx + 1}. ${grp.name}</p>
                <p class="text-[11px] text-[#9B6F10] leading-snug mt-0.5">${grp.origin}</p>
              </div>

              <div class="flex items-center justify-between sm:justify-end gap-3 pt-1 sm:pt-0 shrink-0">
                <div class="qty-pill" aria-label="Adjust quantity for ${grp.name}">
                  <button type="button" onclick="decrementTrayGroup('${grp.key}')" class="qty-pill-btn" title="Decrease quantity">−</button>
                  <span class="text-xs font-extrabold text-[#1E1412] min-w-[1rem] text-center">${qty}</span>
                  <button type="button" onclick="incrementTrayGroup('${grp.key}')" class="qty-pill-btn" title="Increase quantity">+</button>
                </div>

                <div class="text-right min-w-[4rem]">
                  ${grp.isComboAddon && grp.originalPrice > grp.price
                    ? `<span class="gold-strike-price text-xs font-semibold mr-1 sm:mr-0 sm:block">₹${lineOrigTotal}</span>
                       <span class="font-serif font-bold text-base text-[#A81C24]">₹${lineTotal}</span>`
                    : `<span class="font-serif font-bold text-base text-[#A81C24]">₹${lineTotal}</span>`
                  }
                </div>
              </div>
            </div>
          `;
        }).join('');
      }
      visitModalTrayTotal.textContent = `₹${totalSum}`;
    }
  }

  // Open / Close "Edit Tray" Review Modal
  const editTrayBtn = document.getElementById('visit-edit-tray-btn');
  const closeVisitTrayBtn = document.getElementById('close-visit-tray-btn');
  const doneVisitTrayBtn = document.getElementById('done-visit-tray-btn');
  const visitTrayOverlay = document.getElementById('visit-tray-overlay');

  if (editTrayBtn && visitTrayModal) {
    editTrayBtn.addEventListener('click', () => {
      renderAllTrayViews();
      visitTrayModal.classList.add('open');
    });
  }
  function closeVisitTrayModal() {
    if (visitTrayModal) visitTrayModal.classList.remove('open');
  }
  if (closeVisitTrayBtn) closeVisitTrayBtn.addEventListener('click', closeVisitTrayModal);
  if (doneVisitTrayBtn) doneVisitTrayBtn.addEventListener('click', closeVisitTrayModal);
  if (visitTrayOverlay) visitTrayOverlay.addEventListener('click', closeVisitTrayModal);

  renderAllTrayViews();

  // ==================== 9. SPECIAL OCCASION DROPDOWN + "OTHER" TEXTBOX ====================
  const occasionSelect = document.getElementById('visit-occasion-select');
  const otherOccasionWrapper = document.getElementById('other-occasion-wrapper');
  const otherOccasionInput = document.getElementById('other-occasion-input');

  if (occasionSelect && otherOccasionWrapper) {
    occasionSelect.addEventListener('change', () => {
      if (occasionSelect.value === 'Other') {
        otherOccasionWrapper.classList.remove('hidden');
        if (otherOccasionInput) otherOccasionInput.required = true;
      } else {
        otherOccasionWrapper.classList.add('hidden');
        if (otherOccasionInput) {
          otherOccasionInput.required = false;
          otherOccasionInput.value = '';
        }
      }
    });
  }

  // ==================== 10. MAIN RESERVATION FORM & THANK YOU POP-UP MODAL ====================
  const visitForm = document.getElementById('visit-booking-form');
  const thankyouModal = document.getElementById('thankyou-booking-modal');
  const closeThankyouBtn = document.getElementById('close-thankyou-btn');
  const thankyouOverlay = document.getElementById('thankyou-overlay');
  const thankyouDoneBtn = document.getElementById('thankyou-done-btn');

  const dateInput = document.getElementById('visit-date-input');
  if (dateInput) {
    const todayIso = new Date().toISOString().split('T')[0];
    dateInput.value = todayIso;
    dateInput.min = todayIso;
  }

  function closeThankyouModal() {
    if (thankyouModal) thankyouModal.classList.remove('open');
  }

  if (closeThankyouBtn) closeThankyouBtn.addEventListener('click', closeThankyouModal);
  if (thankyouOverlay) thankyouOverlay.addEventListener('click', closeThankyouModal);
  if (thankyouDoneBtn) thankyouDoneBtn.addEventListener('click', closeThankyouModal);

  if (visitForm && thankyouModal) {
    visitForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const guestName = document.getElementById('visit-guest-name').value.trim();
      const guestPhone = document.getElementById('visit-guest-phone').value.trim();
      const guestEmail = document.getElementById('visit-guest-email').value.trim();
      const guestCount = document.getElementById('visit-guest-count').value;
      const dateVal = document.getElementById('visit-date-input').value;
      const timeVal = document.getElementById('visit-time-select').value;
      const zoneVal = document.getElementById('visit-seating-select').value;

      let occasionText = occasionSelect ? occasionSelect.value : 'None';
      if (occasionText === 'Other' && otherOccasionInput && otherOccasionInput.value.trim()) {
        occasionText = `Other (${otherOccasionInput.value.trim()})`;
      }

      const attachTray = includePreorderChk && includePreorderChk.checked && savedTray.length > 0;
      const groups = getGroupedTrayRows();
      const trayTotal = savedTray.reduce((acc, item) => acc + (Number(item.price) || 0), 0);
      const traySummaryText = attachTray
        ? `${groups.map(g => `${g.name} x${g.instances.length} (₹${g.price * g.instances.length})`).join(', ')} | Est. Total: ₹${trayTotal}`
        : 'No pre-ordered tray attached';

      const submitBtn = visitForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Confirming Table...';
      }

      try {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: 'f1a07e95-aab0-467c-8f65-bcc6c09ca1b4',
            subject: `New Table Reservation: ${guestName} (${dateVal} at ${timeVal})`,
            from_name: 'Mitti & Mist Reservations',
            guest_name: guestName,
            phone: guestPhone,
            email: guestEmail,
            guests: guestCount,
            date: dateVal,
            time_slot: timeVal,
            seating_zone: zoneVal,
            occasion: occasionText,
            pre_ordered_tray: traySummaryText
          })
        });
      } catch (err) {
        console.error('Reservation submission error:', err);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }

      // Populate and open your existing Thank You confirmation modal
      document.getElementById('popup-guest-name').textContent = guestName || "Guest";
      document.getElementById('popup-slot-summary').textContent = `${dateVal} • ${timeVal} • ${guestCount}`;
      document.getElementById('popup-zone-summary').textContent = zoneVal;
      document.getElementById('popup-contact-summary').textContent = `${guestPhone} • ${guestEmail}`;

      const popupOccasionRow = document.getElementById('popup-occasion-row');
      if (occasionText && occasionText !== 'None') {
        popupOccasionRow.textContent = `✦ Celebration Prep Noted: ${occasionText}`;
        popupOccasionRow.classList.remove('hidden');
      } else {
        popupOccasionRow.classList.add('hidden');
      }

      const popupTrayBox = document.getElementById('popup-tray-summary');
      if (attachTray) {
        const itemSummary = groups.map(g => `${g.name} ×${g.instances.length}`).join(', ');
        popupTrayBox.innerHTML = `<strong class="text-[#A81C24]">Pre-Ordered Tray (${savedTray.length} items • Est. ₹${trayTotal}):</strong> ${itemSummary}`;
        popupTrayBox.classList.remove('hidden');
      } else {
        popupTrayBox.classList.add('hidden');
      }

      thankyouModal.classList.add('open');
    });
  }

  // ==================== 11. COPY BARDHAMAN ADDRESS BUTTON ====================
  const copyAddressBtn = document.getElementById('copy-address-btn');
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', () => {
      const fullAddress = "Mitti & Mist Café, 14 Heritage Lane, Golapbag Road, Bardhaman, West Bengal 713104";
      if (navigator.clipboard) {
        navigator.clipboard.writeText(fullAddress);
      }
      const original = copyAddressBtn.textContent;
      copyAddressBtn.textContent = "✓ Address Copied!";
      setTimeout(() => {
        copyAddressBtn.textContent = original;
      }, 1800);
    });
  }
});