document.addEventListener('DOMContentLoaded', () => {
  const bookWithTrayBtn = document.getElementById('book-with-tray-btn');
if (bookWithTrayBtn) {
  bookWithTrayBtn.addEventListener('click', (e) => {
    e.preventDefault();
    try {
      localStorage.setItem('mittiMistTray', JSON.stringify(tastingTray));
    } catch (err) {}

    if (tastingTray.length > 0) {
      const encoded = encodeURIComponent(JSON.stringify(tastingTray));
      window.location.href = `visit.html?tray=${encoded}#reserve-section`;
    } else {
      window.location.href = `visit.html#reserve-section`;
    }
  });
}
  // ==================== 1. FULL 12-ITEM ARTISANAL CATALOG ====================
  const menuCatalog = [
    {
      id: 1,
      name: "Kulhad Masala Chai",
      category: "tea",
      categoryLabel: "Single-Estate Tea",
      price: 120,
      origin: "Upper Assam • Terracotta",
      pairing: "Kolkata Cardamom Bun",
      comboPairings: [
        { targetId: 4, discountPrice: 125, tag: "Save ₹25" },
        { targetId: 6, discountPrice: 115, tag: "Save ₹25" }
      ],
      vegan: false,
      eggless: true,
      desc: "Second-flush orthodox Assam leaves simmered slowly with crushed Malabar green cardamom, fresh ginger root, and organic palm jaggery, served in warm Krishnanagar clay.",
      img: "kulhad.jpg"
    },
    {
      id: 2,
      name: "Darjeeling First Flush",
      category: "tea",
      categoryLabel: "Single-Estate Tea",
      price: 160,
      origin: "Kurseong • 6,200 ft",
      pairing: "Almond Frangipane Croissant",
      comboPairings: [
        { targetId: 5, discountPrice: 155, tag: "Save ₹30" },
        { targetId: 8, discountPrice: 190, tag: "Save ₹35" }
      ],
      vegan: true,
      eggless: true,
      desc: "Delicate early-spring tender shoots steeped at 85°C in a stoneware pot, yielding a bright golden liquor with crisp floral and muscatel stone-fruit notes.",
      img: "darjeeling first flush.avif"
    },
    {
      id: 3,
      name: "Dooars Misty Green Tea",
      category: "tea",
      categoryLabel: "Single-Estate Tea",
      price: 145,
      origin: "Kalimpong Foothills",
      pairing: "Country Sourdough & Cultured Butter",
      comboPairings: [
        { targetId: 6, discountPrice: 115, tag: "Save ₹25" },
        { targetId: 8, discountPrice: 190, tag: "Save ₹35" }
      ],
      vegan: true,
      eggless: true,
      desc: "Steamed whole-leaf green tea harvested after morning mountain mist clears, offering a clean, grassy sweetness with zero astringency.",
      img: "dooars green tea.avif"
    },
    {
      id: 4,
      name: "Kolkata Cardamom Bun",
      category: "bakery",
      categoryLabel: "Sourdough & Viennoiserie",
      price: 150,
      origin: "Baked 8:00 AM • Eggless",
      pairing: "Darjeeling First Flush",
      comboPairings: [
        { targetId: 2, discountPrice: 135, tag: "Save ₹25" },
        { targetId: 1, discountPrice: 100, tag: "Save ₹20" },
        { targetId: 10, discountPrice: 145, tag: "Save ₹30" }
      ],
      vegan: false,
      eggless: true,
      desc: "24-hour cold-fermented wild-yeast brioche laminated with cultured butter, freshly ground green cardamom, and brushed with warm demerara syrup.",
      img: "kolkata bun.avif"
    },
    {
      id: 5,
      name: "Almond Frangipane Croissant",
      category: "bakery",
      categoryLabel: "Sourdough & Viennoiserie",
      price: 185,
      origin: "27-Layer Lamination • Eggless",
      pairing: "Darjeeling First Flush",
      comboPairings: [
        { targetId: 2, discountPrice: 135, tag: "Save ₹25" },
        { targetId: 11, discountPrice: 150, tag: "Save ₹30" }
      ],
      vegan: false,
      eggless: true,
      desc: "Crisp honeycomb-layered sourdough croissant filled with roasted Mamra almond cream and crowned with toasted flaked almonds.",
      img: "almond croissant.avif"
    },
    {
      id: 6,
      name: "Country Sourdough & Cultured Butter",
      category: "bakery",
      categoryLabel: "Sourdough & Viennoiserie",
      price: 140,
      origin: "24-Hr Starter 'Gouri'",
      pairing: "Dooars Misty Green Tea",
      comboPairings: [
        { targetId: 3, discountPrice: 120, tag: "Save ₹25" },
        { targetId: 12, discountPrice: 130, tag: "Save ₹25" }
      ],
      vegan: true,
      eggless: true,
      desc: "Two thick stone-deck slices of blistered whole-wheat country boule served warm with whipped sea-salt cultured butter (or cold-pressed olive oil).",
      img: "gouri.avif"
    },
    {
      id: 7,
      name: "Smoked Paneer Rosemary Focaccia",
      category: "savory",
      categoryLabel: "Savory Hearth",
      price: 210,
      origin: "Stone-Deck Baked",
      pairing: "Spiced Orange Cold Brew Tonic",
      comboPairings: [
        { targetId: 11, discountPrice: 150, tag: "Save ₹30" },
        { targetId: 12, discountPrice: 130, tag: "Save ₹25" }
      ],
      vegan: false,
      eggless: true,
      desc: "High-hydration olive-oil rosemary focaccia topped with house-smoked cottage cheese, roasted garlic confit, and sun-dried tomatoes.",
      img: "paneer smoked.avif"
    },
    {
      id: 8,
      name: "Roasted Mushroom & Thyme Tartine",
      category: "savory",
      categoryLabel: "Savory Hearth",
      price: 225,
      origin: "Open-Faced Sourdough",
      pairing: "Darjeeling First Flush",
      comboPairings: [
        { targetId: 2, discountPrice: 135, tag: "Save ₹25" },
        { targetId: 3, discountPrice: 120, tag: "Save ₹25" }
      ],
      vegan: true,
      eggless: true,
      desc: "Charred wild-yeast sourdough layered with cashew-herb spread, pan-seared button & oyster mushrooms, fresh thyme, and pickled shallots.",
      img: "mushroom.jpg"
    },
    {
      id: 9,
      name: "Caramelized Onion & Cheddar Brioche Melt",
      category: "savory",
      categoryLabel: "Savory Hearth",
      price: 235,
      origin: "Griddled to Order",
      pairing: "Kulhad Masala Chai",
      comboPairings: [
        { targetId: 1, discountPrice: 100, tag: "Save ₹20" },
        { targetId: 11, discountPrice: 150, tag: "Save ₹30" }
      ],
      vegan: false,
      eggless: true,
      desc: "Thick-cut eggless sourdough brioche pressed golden with slow-jammed red onions, aged white cheddar, and whole-grain mustard.",
      img: "brioche.jpg"
    },
    {
      id: 10,
      name: "Rose & Pistachio Hot Cocoa",
      category: "cocoa",
      categoryLabel: "Cocoa & Cold Brews",
      price: 175,
      origin: "70% Idukki Single-Origin",
      pairing: "Kolkata Cardamom Bun",
      comboPairings: [
        { targetId: 4, discountPrice: 125, tag: "Save ₹25" },
        { targetId: 5, discountPrice: 155, tag: "Save ₹30" }
      ],
      vegan: true,
      eggless: true,
      desc: "Velvety Kerala single-origin dark chocolate whisked into steamed milk (or oat milk), finished with Kannauj rose petals and crushed pistachios.",
      img: "rose coffee.avif"
    },
    {
      id: 11,
      name: "Spiced Orange Cold Brew Tonic",
      category: "cocoa",
      categoryLabel: "Cocoa & Cold Brews",
      price: 180,
      origin: "18-Hr Chikmagalur Steep",
      pairing: "Smoked Paneer Rosemary Focaccia",
      comboPairings: [
        { targetId: 7, discountPrice: 175, tag: "Save ₹35" },
        { targetId: 5, discountPrice: 155, tag: "Save ₹30" }
      ],
      vegan: true,
      eggless: true,
      desc: "18-hour slow-dripped Chikmagalur Arabica poured over artisanal quinine tonic, star anise syrup, and a charred Nagpur orange wheel.",
      img: "orange tonic.jpg"
    },
    {
      id: 12,
      name: "Gondhoraj Iced Tea Sparkler",
      category: "cocoa",
      categoryLabel: "Cocoa & Cold Brews",
      price: 155,
      origin: "Bengal Fragrant Lime",
      pairing: "Country Sourdough & Cultured Butter",
      comboPairings: [
        { targetId: 6, discountPrice: 115, tag: "Save ₹25" },
        { targetId: 7, discountPrice: 175, tag: "Save ₹35" }
      ],
      vegan: true,
      eggless: true,
      desc: "Chilled Darjeeling second-flush infusion shaken with freshly zested Bengal Gondhoraj lime, raw forest honey, and sparkling spring water.",
      img: "gondhoraj.avif"
    }
  ];

  let activeCategory = "all";
  let veganOnly = false;
  let searchQuery = "";
  let tastingTray = [];
  try {
    const saved = localStorage.getItem('mittiMistTray');
    if (saved) tastingTray = JSON.parse(saved);
  } catch (e) {
    tastingTray = [];
  }

  let selectedPairingIds = new Set();
  let currentBaseDish = null;
  let currentBaseUid = null;
  let pendingRemovalParentUid = null;

  const menuGrid = document.getElementById('full-menu-grid');
  const countLabel = document.getElementById('menu-count-label');
  const emptyState = document.getElementById('menu-empty-state');

  // ==================== 2. RENDER & FILTER MENU CATALOG ====================
  function renderMenu() {
    const filtered = menuCatalog.filter(item => {
      const matchesCategory = (activeCategory === "all" || item.category === activeCategory);
      const matchesVegan = (!veganOnly || item.vegan);
      const matchesSearch = item.name.toLowerCase().includes(searchQuery) ||
                            item.desc.toLowerCase().includes(searchQuery) ||
                            item.origin.toLowerCase().includes(searchQuery);
      return matchesCategory && matchesVegan && matchesSearch;
    });

    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${menuCatalog.length} handcrafted offerings`;
    }

    if (filtered.length === 0) {
      menuGrid.innerHTML = "";
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');

    menuGrid.innerHTML = filtered.map(item => `
      <article class="menu-item-card">
        <div class="relative aspect-[16/11] overflow-hidden bg-[#F2ECE1]">
          <img src="${item.img}" alt="${item.name}" class="menu-card-img w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#1E1412]/65 via-transparent to-transparent"></div>
          
          <!-- Top Badges -->
          <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <span class="bg-[#FBF7F0]/95 text-[#1E1412] text-[11px] font-bold px-3 py-1 rounded-full border border-[#C69320]">
              ${item.origin}
            </span>
            ${item.vegan
              ? `<span class="bg-[#14532D]/95 text-[#FBF7F0] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#C69320]">Plant-Based</span>`
              : `<span class="bg-[#A81C24]/95 text-[#FBF7F0] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#C69320]">100% Eggless</span>`
            }
          </div>

          <!-- Bottom Price Tag -->
          <div class="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-[#FBF7F0]">
            <span class="text-[11px] uppercase tracking-widest text-[#E8C97A] font-semibold">${item.categoryLabel}</span>
            <span class="font-serif text-2xl font-bold text-[#E8C97A]">₹${item.price}</span>
          </div>
        </div>

        <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div>
            <h3 class="font-serif text-2xl font-bold text-[#1E1412] leading-snug">${item.name}</h3>
            <p class="text-xs sm:text-sm text-[#1E1412]/75 mt-2 leading-relaxed">${item.desc}</p>
          </div>

          <div class="pt-3.5 border-t border-[#C69320]/35 flex items-center justify-between gap-3">
            <div class="text-xs">
              <span class="text-[#9B6F10] font-bold uppercase tracking-wider block text-[10px]">Pairs Best With</span>
              <span class="font-serif font-semibold text-[#1E1412]">${item.pairing}</span>
            </div>
            <button onclick="addToTray(${item.id}, this)" class="btn-crimson-shimmer text-xs font-bold px-4 py-2 rounded-full cursor-pointer shrink-0">
              + Add to Tray
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  // Category Pills
  document.querySelectorAll('#menu-category-tabs .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#menu-category-tabs .filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      renderMenu();
    });
  });

  // Vegan / Plant-Based Toggle
  const veganBtn = document.getElementById('vegan-toggle-btn');
  if (veganBtn) {
    veganBtn.addEventListener('click', () => {
      veganOnly = !veganOnly;
      veganBtn.classList.toggle('active', veganOnly);
      renderMenu();
    });
  }

  // Live Search Input
  const searchInput = document.getElementById('menu-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderMenu();
    });
  }

  // Reset Filters Button
  const resetBtn = document.getElementById('reset-filters-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeCategory = "all";
      veganOnly = false;
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      if (veganBtn) veganBtn.classList.remove('active');
      document.querySelectorAll('#menu-category-tabs .filter-pill').forEach(b => {
        b.classList.toggle('active', b.dataset.category === "all");
      });
      renderMenu();
    });
  }

  // ==================== 3. ADD TO TRAY + DISCOUNTED PAIRING BOX ====================
  window.addToTray = function(itemId, btnEl) {
    const found = menuCatalog.find(i => i.id === itemId);
    if (!found) return;

    const baseUid = Date.now() + Math.random();

    tastingTray.push({
      uid: baseUid,
      id: found.id,
      baseName: found.name,
      name: found.name,
      origin: found.origin,
      originalOrigin: found.origin,
      price: found.price,
      originalPrice: found.price,
      isComboAddon: false,
      parentUid: null
    });
    updateTrayUI();

    if (btnEl) {
      const originalText = btnEl.textContent;
      btnEl.textContent = "✓ Added";
      setTimeout(() => {
        btnEl.textContent = originalText;
      }, 900);
    }

    openPairingModal(found, baseUid);
  };

  function openPairingModal(baseDish, baseUid) {
    currentBaseDish = baseDish;
    currentBaseUid = baseUid;
    selectedPairingIds.clear();

    const pairingModal = document.getElementById('pairing-modal');
    const baseNameEl = document.getElementById('pairing-base-dish');
    const optionsListEl = document.getElementById('pairing-options-list');

    if (!pairingModal || !optionsListEl) return;

    baseNameEl.textContent = baseDish.name;

    const options = (baseDish.comboPairings || []).map(p => {
      const target = menuCatalog.find(m => m.id === p.targetId);
      return target ? { ...target, discountPrice: p.discountPrice, tag: p.tag } : null;
    }).filter(Boolean);

    optionsListEl.innerHTML = options.map(opt => `
      <div class="pairing-option-row p-3.5 flex items-center justify-between gap-3" data-target-id="${opt.id}" onclick="togglePairingOption(${opt.id}, this)">
        <div class="flex items-center gap-3">
          <input type="checkbox" id="pair-chk-${opt.id}" class="w-4 h-4 accent-[#A81C24] cursor-pointer pointer-events-none" />
          <div>
            <p class="font-serif font-bold text-sm sm:text-base text-[#1E1412] leading-snug">${opt.name}</p>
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

    updatePairingConfirmBtn();
    pairingModal.classList.add('open');
  }

  window.togglePairingOption = function(targetId, rowEl) {
    const chk = document.getElementById(`pair-chk-${targetId}`);
    if (selectedPairingIds.has(targetId)) {
      selectedPairingIds.delete(targetId);
      rowEl.classList.remove('selected');
      if (chk) chk.checked = false;
    } else {
      selectedPairingIds.add(targetId);
      rowEl.classList.add('selected');
      if (chk) chk.checked = true;
    }
    updatePairingConfirmBtn();
  };

  function updatePairingConfirmBtn() {
    const confirmBtn = document.getElementById('confirm-pairings-btn');
    if (!confirmBtn) return;
    if (selectedPairingIds.size === 0) {
      confirmBtn.textContent = "Keep Individual Dish Only";
    } else {
      confirmBtn.textContent = `Add ${selectedPairingIds.size} Selected Pairing${selectedPairingIds.size > 1 ? 's' : ''} to Tray`;
    }
  }

  const confirmPairingsBtn = document.getElementById('confirm-pairings-btn');
  if (confirmPairingsBtn) {
    confirmPairingsBtn.addEventListener('click', () => {
      if (currentBaseDish && currentBaseUid && selectedPairingIds.size > 0) {
        selectedPairingIds.forEach(targetId => {
          const pairMeta = currentBaseDish.comboPairings.find(p => p.targetId === targetId);
          const targetDish = menuCatalog.find(m => m.id === targetId);
          if (pairMeta && targetDish) {
            tastingTray.push({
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
        updateTrayUI();
      }
      closePairingModal();
    });
  }

  window.closePairingModal = function() {
    const pairingModal = document.getElementById('pairing-modal');
    if (pairingModal) pairingModal.classList.remove('open');
  };

  const closePairingBtn = document.getElementById('close-pairing-btn');
  const pairingOverlay = document.getElementById('pairing-overlay');
  if (closePairingBtn) closePairingBtn.addEventListener('click', closePairingModal);
  if (pairingOverlay) pairingOverlay.addEventListener('click', closePairingModal);

  // ==================== 4. INSTANCE-TRACKED GROUPING + QUANTITY PILLS (− / +) ====================
  function getGroupedMenuTrayRows() {
    const groups = [];
    const map = new Map();

    tastingTray.forEach(item => {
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
          instances: [item] // Chronological order: index 0 = oldest, last = newest
        };
        map.set(key, group);
        groups.push(group);
      } else {
        map.get(key).instances.push(item);
      }
    });

    return groups;
  }

  window.incrementMenuTrayGroup = function(groupKey) {
    const groups = getGroupedMenuTrayRows();
    const grp = groups.find(g => g.key === groupKey);
    if (!grp) return;

    const catalogItem = menuCatalog.find(m => m.id === grp.id);
    if (!catalogItem) return;

    if (grp.isComboAddon) {
      // Add another discounted pairing add-on linked to the same parentUid
      const template = grp.instances[grp.instances.length - 1];
      tastingTray.push({
        ...template,
        uid: Date.now() + Math.random()
      });
      updateTrayUI();
      return;
    }

    // Incrementing an original base item creates a fresh independent instance + opens pairing offer
    const newBaseUid = Date.now() + Math.random();
    tastingTray.push({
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

    updateTrayUI();
    openPairingModal(catalogItem, newBaseUid);
  };

  window.decrementMenuTrayGroup = function(groupKey) {
    const groups = getGroupedMenuTrayRows();
    const grp = groups.find(g => g.key === groupKey);
    if (!grp || grp.instances.length === 0) return;

    // LIFO: Remove the newest instance first so an earlier item's discounted pairing stays untouched
    const targetInstance = grp.instances[grp.instances.length - 1];

    if (!grp.isComboAddon) {
      const linkedPairings = tastingTray.filter(
        item => item.isComboAddon && item.parentUid === targetInstance.uid
      );

      if (linkedPairings.length > 0) {
        openComboRemovalModal(targetInstance, linkedPairings);
        return;
      }
    }

    tastingTray = tastingTray.filter(item => item.uid !== targetInstance.uid);
    updateTrayUI();
  };

  // ==================== 5. COMBO-AWARE REMOVAL POP-UP ====================
  window.removeTrayItem = function(uid) {
    const targetItem = tastingTray.find(item => item.uid === uid);
    if (!targetItem) return;

    const linkedPairings = tastingTray.filter(item => item.isComboAddon && item.parentUid === uid);

    if (linkedPairings.length > 0) {
      openComboRemovalModal(targetItem, linkedPairings);
      return;
    }

    tastingTray = tastingTray.filter(item => item.uid !== uid);
    updateTrayUI();
  };

  function openComboRemovalModal(mainItem, linkedPairings) {
    pendingRemovalParentUid = mainItem.uid;

    const modal = document.getElementById('combo-remove-modal');
    const mainNameEl = document.getElementById('combo-remove-main-name');
    const listEl = document.getElementById('combo-remove-pairings-list');
    const keepBtn = document.getElementById('keep-pairings-regular-btn');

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

    const totalRegularPrice = linkedPairings.reduce((sum, p) => sum + (Number(p.originalPrice) || 0), 0);
    if (keepBtn) {
      keepBtn.textContent = `Keep ${linkedPairings.length === 1 ? 'Item' : 'Items'} at Original Price (₹${totalRegularPrice})`;
    }

    modal.classList.add('open');
  }

  window.closeComboRemovalModal = function() {
    pendingRemovalParentUid = null;
    const modal = document.getElementById('combo-remove-modal');
    if (modal) modal.classList.remove('open');
  };

  const keepPairingsRegularBtn = document.getElementById('keep-pairings-regular-btn');
  if (keepPairingsRegularBtn) {
    keepPairingsRegularBtn.addEventListener('click', () => {
      if (!pendingRemovalParentUid) return;

      tastingTray = tastingTray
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

      updateTrayUI();
      closeComboRemovalModal();
    });
  }

  const removeAllComboBtn = document.getElementById('remove-all-combo-btn');
  if (removeAllComboBtn) {
    removeAllComboBtn.addEventListener('click', () => {
      if (!pendingRemovalParentUid) return;

      tastingTray = tastingTray.filter(
        item => item.uid !== pendingRemovalParentUid && item.parentUid !== pendingRemovalParentUid
      );

      updateTrayUI();
      closeComboRemovalModal();
    });
  }

  const closeComboRemoveBtn = document.getElementById('close-combo-remove-btn');
  const comboRemoveOverlay = document.getElementById('combo-remove-overlay');
  if (closeComboRemoveBtn) closeComboRemoveBtn.addEventListener('click', closeComboRemovalModal);
  if (comboRemoveOverlay) comboRemoveOverlay.addEventListener('click', closeComboRemovalModal);

  window.clearTray = function() {
    tastingTray = [];
    updateTrayUI();
    const trayModal = document.getElementById('tray-modal');
    if (trayModal) trayModal.classList.remove('open');
  };

  // ==================== 6. SYNC STORAGE, FLOATING BAR & REVIEW TRAY MODAL ====================
  function updateTrayUI() {
    try {
      localStorage.setItem('mittiMistTray', JSON.stringify(tastingTray));
    } catch (e) {}

    const bookWithTrayLink = document.querySelector('#tray-modal a[href^="visit.html"]');
    if (bookWithTrayLink) {
      if (tastingTray.length > 0) {
        const encoded = encodeURIComponent(JSON.stringify(tastingTray));
        bookWithTrayLink.href = `visit.html?tray=${encoded}#reserve-section`;
      } else {
        bookWithTrayLink.href = `visit.html#reserve-section`;
      }
    }

    const floatingBar = document.getElementById('tray-floating-bar');
    const trayCount = document.getElementById('tray-count');
    const trayTotal = document.getElementById('tray-total');
    const trayList = document.getElementById('tray-items-list');
    const trayModalTotal = document.getElementById('tray-modal-total');

    const totalAmount = tastingTray.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
    const groups = getGroupedMenuTrayRows();

    if (floatingBar && trayCount && trayTotal) {
      if (tastingTray.length > 0) {
        floatingBar.classList.remove('hidden-tray');
        trayCount.textContent = `${tastingTray.length} ${tastingTray.length === 1 ? 'Item' : 'Items'}`;
        trayTotal.textContent = `₹${totalAmount}`;
      } else {
        floatingBar.classList.add('hidden-tray');
      }
    }

    if (trayList && trayModalTotal) {
      if (groups.length === 0) {
        trayList.innerHTML = `<p class="text-sm text-[#1E1412]/65 py-6 text-center">Your tasting tray is currently empty.</p>`;
      } else {
        trayList.innerHTML = groups.map((grp, idx) => {
          const qty = grp.instances.length;
          const lineTotal = grp.price * qty;
          const lineOrigTotal = grp.originalPrice * qty;

          return `
            <div class="py-3.5 border-b border-[#C69320]/30 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
              <!-- Top / Left: Full-Width Badge, Dish Name & Subtitle -->
              <div class="min-w-0 flex-1">
                ${grp.isComboAddon
                  ? `<span class="inline-block whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.14em] text-[#A81C24] bg-[#FBECEF] border border-[#C69320]/60 px-2.5 py-0.5 rounded-full mb-1">Discounted Pairing</span>`
                  : ``
                }
                <p class="font-serif font-bold text-[#1E1412] leading-snug break-words">${idx + 1}. ${grp.name}</p>
                <p class="text-[11px] text-[#9B6F10] leading-snug mt-0.5">${grp.origin}</p>
              </div>

              <!-- Bottom / Right: Quantity Pill & Line Price -->
              <div class="flex items-center justify-between sm:justify-end gap-3 pt-1 sm:pt-0 shrink-0">
                <div class="qty-pill" aria-label="Adjust quantity for ${grp.name}">
                  <button type="button" onclick="decrementMenuTrayGroup('${grp.key}')" class="qty-pill-btn" title="Decrease quantity">−</button>
                  <span class="text-xs font-extrabold text-[#1E1412] min-w-[1rem] text-center">${qty}</span>
                  <button type="button" onclick="incrementMenuTrayGroup('${grp.key}')" class="qty-pill-btn" title="Increase quantity">+</button>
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
      trayModalTotal.textContent = `₹${totalAmount}`;
    }
  }

  const openTrayBtn = document.getElementById('open-tray-btn');
  const trayModal = document.getElementById('tray-modal');
  const closeTrayBtn = document.getElementById('close-tray-btn');
  const trayOverlay = document.getElementById('tray-overlay');

  if (openTrayBtn && trayModal) {
    openTrayBtn.addEventListener('click', () => {
      updateTrayUI();
      trayModal.classList.add('open');
    });
  }
  if (closeTrayBtn) closeTrayBtn.addEventListener('click', () => trayModal.classList.remove('open'));
  if (trayOverlay) trayOverlay.addEventListener('click', () => trayModal.classList.remove('open'));

  // ==================== 7. TEA SOMMELIER BREWING GUIDE ====================
  const brewSpecs = {
    firstFlush: {
      name: "Darjeeling First Flush",
      temp: "85°C",
      time: "3m 30s",
      vessel: "Pre-Warmed Stoneware Teapot",
      ratio: "2.5g loose leaf per 200ml spring water",
      notes: "Never use rolling boiling water—85°C protects delicate spring polyphenols so the liquor stays bright gold with floral muscatel sweetness."
    },
    assam: {
      name: "Assam Second Flush Masala",
      temp: "95°C",
      time: "4m 00s",
      vessel: "Heavy Brass Saucepan + Terracotta Kulhad",
      ratio: "4g orthodox CTC/leaf + crushed green cardamom",
      notes: "Simmered briskly with bruised ginger and palm jaggery before resting in porous Krishnanagar clay to mellow tannins."
    },
    greenMist: {
      name: "Dooars Misty Green Leaf",
      temp: "78°C",
      time: "2m 30s",
      vessel: "Wide-Mouth Porcelain Gaiwan",
      ratio: "2g whole steamed leaves per 180ml water",
      notes: "A short 2.5-minute infusion extracts sweet L-theanine umami while preventing bitterness."
    },
    cocoa: {
      name: "70% Idukki Single-Origin Cocoa",
      temp: "72°C",
      time: "2m 00s",
      vessel: "Copper Whisking Bowl + Earthen Mug",
      ratio: "28g shaved Kerala couverture per 200ml milk",
      notes: "Emulsified gently below simmer so the single-origin cacao butter stays glossy and aromatic."
    }
  };

  document.querySelectorAll('#brew-tabs .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#brew-tabs .filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const spec = brewSpecs[btn.dataset.brew];
      if (!spec) return;

      document.getElementById('brew-temp').textContent = spec.temp;
      document.getElementById('brew-time').textContent = spec.time;
      document.getElementById('brew-name').textContent = spec.name;
      document.getElementById('brew-vessel').textContent = spec.vessel;
      document.getElementById('brew-ratio').textContent = spec.ratio;
      document.getElementById('brew-notes').textContent = spec.notes;
    });
  });

  // Initial Render
  updateTrayUI();
  renderMenu();
});