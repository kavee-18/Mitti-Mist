document.addEventListener('DOMContentLoaded', () => {
  // ==================== NEWSLETTER INFO MODAL ====================
  const infoBtn = document.getElementById('newsletter-info-btn');
  const infoModal = document.getElementById('newsletter-info-modal');
  const closeInfoBtn = document.getElementById('close-newsletter-info-btn');
  const infoOverlay = document.getElementById('newsletter-modal-overlay');
  const infoOkBtn = document.getElementById('newsletter-modal-ok-btn');

  function openNewsletterInfo() {
    if (infoModal) {
      infoModal.classList.remove('pointer-events-none');
      infoModal.classList.add('opacity-100');
      const innerCard = infoModal.querySelector('.scale-95');
      if (innerCard) {
        innerCard.classList.remove('scale-95');
        innerCard.classList.add('scale-100');
      }
    }
  }

  function closeNewsletterInfo() {
    if (infoModal) {
      infoModal.classList.add('pointer-events-none');
      infoModal.classList.remove('opacity-100');
      const innerCard = infoModal.querySelector('.scale-100');
      if (innerCard) {
        innerCard.classList.remove('scale-100');
        innerCard.classList.add('scale-95');
      }
    }
  }

  if (infoBtn) infoBtn.addEventListener('click', openNewsletterInfo);
  if (closeInfoBtn) closeInfoBtn.addEventListener('click', closeNewsletterInfo);
  if (infoOverlay) infoOverlay.addEventListener('click', closeNewsletterInfo);
  if (infoOkBtn) infoOkBtn.addEventListener('click', closeNewsletterInfo);
  
  // ==================== 1. MOBILE NAVIGATION TOGGLE ====================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');

  if (mobileMenuBtn && mobileMenuDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuDrawer.classList.toggle('hidden');
    });
  }

  // ==================== 2. KOLKATA IST PENDULUM CLOCK (IF PRESENT ON PAGE) ====================
  const clockDial = document.getElementById('ist-clock-dial');
  if (clockDial) {
    let demoOverride = null;

    function getKolkataTimeParts() {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        weekday: 'short',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: false
      });

      const parts = formatter.formatToParts(now);
      const map = {};
      parts.forEach(p => { map[p.type] = p.value; });

      const weekday = map.weekday;
      const hour24 = parseInt(map.hour, 10) % 24;
      const minute = parseInt(map.minute, 10);
      const second = parseInt(map.second, 10);

      const digitalStr = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }).format(now).toUpperCase();

      return { weekday, hour24, minute, second, digitalStr };
    }

    function updatePendulumClock() {
      const { weekday, hour24, minute, second, digitalStr } = getKolkataTimeParts();

      const secondDeg = second * 6;
      const minuteDeg = minute * 6 + second * 0.1;
      const hourDeg = ((hour24 % 12) * 30) + (minute * 0.5);

      document.getElementById('second-hand').style.transform = `rotate(${secondDeg}deg)`;
      document.getElementById('minute-hand').style.transform = `rotate(${minuteDeg}deg)`;
      document.getElementById('hour-hand').style.transform = `rotate(${hourDeg}deg)`;

      const readoutEl = document.getElementById('ist-digital-readout');
      if (readoutEl) readoutEl.textContent = `Kolkata Time: ${digitalStr} IST`;

      const isWeekend = (weekday === 'Sat' || weekday === 'Sun');
      const openMinutes = isWeekend ? (8 * 60 + 30) : (8 * 60);
      const closeMinutes = isWeekend ? (22 * 60 + 30) : (21 * 60 + 30);
      const currentMinutes = hour24 * 60 + minute;

      let isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
      if (demoOverride !== null) isOpen = demoOverride;

      const statusText = document.getElementById('status-text');
      const statusDot = document.getElementById('status-dot');
      const pendulumBob = document.getElementById('pendulum-bob');
      const hoursSubtext = document.getElementById('cafe-hours-subtext');

      if (isOpen) {
        statusText.textContent = "OPEN";
        statusText.style.color = "#14532D";
        statusDot.className = "w-2 h-2 rounded-full bg-emerald-600 animate-pulse mb-0.5";
        pendulumBob.style.boxShadow = "0 8px 22px rgba(20, 83, 45, 0.45), inset 0 0 0 2.5px #15803D";
        if (hoursSubtext) {
          hoursSubtext.textContent = isWeekend
            ? "Weekend Hours • Open until 10:30 PM IST"
            : "Weekday Hours • Open until 9:30 PM IST";
        }
      } else {
        statusText.textContent = "CLOSED";
        statusText.style.color = "#A81C24";
        statusDot.className = "w-2 h-2 rounded-full bg-[#A81C24] mb-0.5";
        pendulumBob.style.boxShadow = "0 8px 22px rgba(168, 28, 36, 0.5), inset 0 0 0 2.5px #A81C24";
        const opensAt = (weekday === 'Fri' && currentMinutes >= closeMinutes) || (weekday === 'Sat' && currentMinutes < openMinutes)
          ? "8:30 AM IST"
          : "8:00 AM IST";
        if (hoursSubtext) hoursSubtext.textContent = `Currently Resting • Opens at ${opensAt}`;
      }
    }

    function cyclePreviewState() {
      if (demoOverride === null) demoOverride = true;
      else if (demoOverride === true) demoOverride = false;
      else demoOverride = null;
      updatePendulumClock();
    }

    const bob = document.getElementById('pendulum-bob');
    const toggleDemo = document.getElementById('toggle-demo-status');
    if (bob) bob.addEventListener('click', cyclePreviewState);
    if (toggleDemo) toggleDemo.addEventListener('click', cyclePreviewState);

    updatePendulumClock();
    setInterval(updatePendulumClock, 1000);
  }

  // ==================== 3. HOME TASTING CAROUSEL (IF PRESENT) ====================
  const listContainer = document.getElementById('tasting-list');
  if (listContainer) {
    const tastingItems = [
      {
        num: "01",
        name: "Kulhad Masala Chai",
        subtitle: "Assam Orthodox • Crushed Green Cardamom • Organic Jaggery",
        price: "₹120",
        origin: "Upper Assam • Served in Terracotta",
        pair: "Kolkata Cardamom Bun",
        note: "Full-bodied second-flush Assam leaves simmered slowly with fresh ginger root, crushed Malabar cardamom pods, and unrefined palm jaggery.",
        img: "kulhad.jpg"
      },
      {
        num: "02",
        name: "Kolkata Cardamom Bun",
        subtitle: "24-Hr Laminated Brioche • Malabar Cardamom • Demerara Glaze",
        price: "₹150",
        origin: "Baked Fresh at 8:00 AM • 100% Eggless",
        pair: "Darjeeling First Flush",
        note: "Hand-knotted wild-yeast brioche layered with cultured butter, freshly ground green cardamom, and brushed with warm vanilla-sugar syrup.",
        img: "kolkata bun.avif"
      },
      {
        num: "03",
        name: "Darjeeling First Flush",
        subtitle: "Spring Harvest Loose Leaf • 85°C Clay Infusion • Floral Muscatel",
        price: "₹160",
        origin: "Kurseong Estate • Elevation 6,200 ft",
        pair: "Almond Frangipane Croissant",
        note: "Delicate early-spring tender shoots steeped in a pre-warmed stoneware pot, yielding a golden liquor with crisp floral and stone-fruit notes.",
        img: "darjeeling first flush.avif"
      },
      {
        num: "04",
        name: "Smoked Paneer Focaccia",
        subtitle: "Rosemary Olive-Oil Crust • Spiced Cottage Cheese • Sun-Dried Tomato",
        price: "₹210",
        origin: "Stone-Deck Baked • Savory Favorite",
        pair: "Spiced Cold Brew Tonic",
        note: "High-hydration rosemary focaccia baked crisp on stone, crowned with house-smoked paneer, roasted garlic confit, and tangy sun-dried tomatoes.",
        img: "paneer smoked.avif"
      },
      {
        num: "05",
        name: "Rose & Pistachio Hot Cocoa",
        subtitle: "70% Idukki Single-Origin Dark Chocolate • Kannauj Rose Petals",
        price: "₹175",
        origin: "Kerala Cacao • Oat Milk Option",
        pair: "Sourdough & Salted Butter",
        note: "Velvety single-origin dark chocolate whisked into steamed milk, finished with fragrant Kannauj damask rose petals and crushed Iranian pistachios.",
        img: "rose coffee.avif"
      }
    ];

    let activeIndex = 0;
    let autoSlideTimer;

    const dotsContainer = document.getElementById('carousel-dots');
    const spotlightCard = document.getElementById('spotlight-card');

    window.selectSlide = function(index) {
      activeIndex = (index + tastingItems.length) % tastingItems.length;
      updateSpotlight(activeIndex);
      resetAutoSlide();
    };

    function buildTastingList() {
      listContainer.innerHTML = tastingItems.map((item, idx) => `
        <div onclick="selectSlide(${idx})" class="showcase-row flex items-center justify-between gap-4 ${idx === activeIndex ? 'active' : ''}">
          <div class="flex items-center gap-4">
            <span class="row-num">${item.num}</span>
            <div>
              <h3 class="row-title font-serif text-xl sm:text-2xl font-bold text-[#1E1412] transition-colors">${item.name}</h3>
              <p class="text-xs text-[#1E1412]/65 mt-0.5">${item.subtitle}</p>
            </div>
          </div>
          <span class="font-serif text-xl font-bold text-[#A81C24] shrink-0">${item.price}</span>
        </div>
      `).join('');

      dotsContainer.innerHTML = tastingItems.map((_, idx) => `
        <button onclick="selectSlide(${idx})" aria-label="Go to slide ${idx + 1}" class="h-2.5 rounded-full transition-all duration-300 cursor-pointer ${idx === activeIndex ? 'w-8 bg-[#A81C24]' : 'w-2.5 bg-[#C69320]/45 hover:bg-[#C69320]'}"></button>
      `).join('');
    }

   function updateSpotlight(index) {
      const item = tastingItems[index];
      spotlightCard.classList.add('switching');

      setTimeout(() => {
        document.getElementById('spotlight-img').src = item.img;
        document.getElementById('spotlight-img').alt = item.name;
        document.getElementById('spotlight-origin').textContent = item.origin;
        document.getElementById('spotlight-pair').textContent = item.pair;
        document.getElementById('spotlight-name').textContent = item.name;
        document.getElementById('spotlight-price').textContent = item.price;
        document.getElementById('carousel-counter').textContent = `${item.num} / 0${tastingItems.length}`;
        spotlightCard.classList.remove('switching');
      }, 140);

      buildTastingList();
    }

    document.getElementById('prev-slide-btn').addEventListener('click', () => selectSlide(activeIndex - 1));
    document.getElementById('next-slide-btn').addEventListener('click', () => selectSlide(activeIndex + 1));

    function startAutoSlide() {
      autoSlideTimer = setInterval(() => {
        activeIndex = (activeIndex + 1) % tastingItems.length;
        updateSpotlight(activeIndex);
      }, 2800);
    }

    function resetAutoSlide() {
      clearInterval(autoSlideTimer);
      startAutoSlide();
    }

    const carouselContainer = document.getElementById('carousel-container');
    carouselContainer.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
    carouselContainer.addEventListener('mouseleave', startAutoSlide);

    updateSpotlight(0);
    startAutoSlide();
  }

 // ==================== INTERACTIVE MOOD & PAIRING CURATOR (WITH MENU COMBO DISCOUNTS) ====================
  const moodData = {
   study: {
      badge: "Recommended for Focus",
      discountTag: "✦ Special Menu Pairing • Save ₹35",
      title: "Darjeeling First Flush + Roasted Mushroom & Thyme Tartine",
      desc: "Gentle L-theanine from high-altitude Kurseong spring tea delivers calm alertness without jitters, paired with savory pan-seared mushrooms and thyme on charred wild-yeast sourdough.",
      seat: "✦ Best enjoyed at: Window Reading Booths (Booths #1–4 • 65W Outlets)",
      regularPrice: 385,
      specialPrice: 350,
      savingsNote: "Special pairing price on our Full Menu (₹160 + ₹190 tartine)",
      trayItems: [
        {
          id: 2,
          baseName: "Darjeeling First Flush",
          name: "Darjeeling First Flush",
          origin: "Kurseong • 6,200 ft",
          originalOrigin: "Kurseong • 6,200 ft",
          price: 160,
          originalPrice: 160,
          isComboAddon: false
        },
        {
          id: 8,
          baseName: "Roasted Mushroom & Thyme Tartine",
          name: "Roasted Mushroom & Thyme Tartine",
          origin: "Save ₹35 • Paired w/ Darjeeling First Flush",
          originalOrigin: "Open-Faced Sourdough",
          price: 190,
          originalPrice: 225,
          isComboAddon: true
        }
      ]
    },
    rain: {
      badge: "Monsoon Comfort",
      discountTag: "✦ Special Menu Pairing • Save ₹25",
      title: "Kulhad Masala Chai + Kolkata Cardamom Bun",
      desc: "Simmered Assam orthodox tea spiced with Malabar green cardamom and ginger in warm Krishnanagar clay, paired with a glossy demerara-glazed cardamom brioche bun.",
      seat: "✦ Best enjoyed at: The Terracotta Courtyard Verandah (Under the Pergola)",
      regularPrice: 270,
      specialPrice: 245,
      savingsNote: "Special pairing price on our Full Menu (₹120 + ₹125 bun)",
      trayItems: [
        {
          id: 1,
          baseName: "Kulhad Masala Chai",
          name: "Kulhad Masala Chai",
          origin: "Upper Assam • Terracotta",
          originalOrigin: "Upper Assam • Terracotta",
          price: 120,
          originalPrice: 120,
          isComboAddon: false
        },
        {
          id: 4,
          baseName: "Kolkata Cardamom Bun",
          name: "Kolkata Cardamom Bun",
          origin: "Save ₹25 • Paired w/ Kulhad Masala Chai",
          originalOrigin: "Baked 8:00 AM • Eggless",
          price: 125,
          originalPrice: 150,
          isComboAddon: true
        }
      ]
    },
    sweet: {
      badge: "Morning Viennoiserie",
      discountTag: "✦ Special Menu Pairing • Save ₹30",
      title: "Darjeeling First Flush + Almond Frangipane Croissant",
      desc: "Delicate muscatel notes from Kurseong spring leaves cut cleanly through the rich, roasted Mamra almond cream inside our 27-layer eggless sourdough croissant.",
      seat: "✦ Best enjoyed at: The Stone-Deck Hearth Counter",
      regularPrice: 345,
      specialPrice: 315,
      savingsNote: "Special pairing price on our Full Menu (₹160 + ₹155 croissant)",
      trayItems: [
        {
          id: 2,
          baseName: "Darjeeling First Flush",
          name: "Darjeeling First Flush",
          origin: "Kurseong • 6,200 ft",
          originalOrigin: "Kurseong • 6,200 ft",
          price: 160,
          originalPrice: 160,
          isComboAddon: false
        },
        {
          id: 5,
          baseName: "Almond Frangipane Croissant",
          name: "Almond Frangipane Croissant",
          origin: "Save ₹30 • Paired w/ Darjeeling First Flush",
          originalOrigin: "27-Layer Lamination • Eggless",
          price: 155,
          originalPrice: 185,
          isComboAddon: true
        }
      ]
    },
    golden: {
      badge: "Afternoon Refreshment",
      discountTag: "✦ Special Menu Pairing • Save ₹35",
      title: "Gondhoraj Iced Tea Sparkler + Smoked Paneer Rosemary Focaccia",
      desc: "Bright, aromatic Bengal Gondhoraj lime over chilled Darjeeling second-flush bubbles balances house-smoked cottage cheese and garlic confit on olive-oil focaccia.",
      seat: "✦ Best enjoyed at: The Terracotta Courtyard Verandah",
      regularPrice: 365,
      specialPrice: 330,
      savingsNote: "Special pairing price on our Full Menu (₹155 + ₹175 focaccia)",
      trayItems: [
        {
          id: 12,
          baseName: "Gondhoraj Iced Tea Sparkler",
          name: "Gondhoraj Iced Tea Sparkler",
          origin: "Bengal Fragrant Lime",
          originalOrigin: "Bengal Fragrant Lime",
          price: 155,
          originalPrice: 155,
          isComboAddon: false
        },
        {
          id: 7,
          baseName: "Smoked Paneer Rosemary Focaccia",
          name: "Smoked Paneer Rosemary Focaccia",
          origin: "Save ₹35 • Paired w/ Gondhoraj Iced Tea Sparkler",
          originalOrigin: "Stone-Deck Baked",
          price: 175,
          originalPrice: 210,
          isComboAddon: true
        }
      ]
    },
    savory: {
      badge: "Hearty Hearth Meal",
      discountTag: "✦ Special Menu Pairing • Save ₹25",
      title: "Roasted Mushroom & Thyme Tartine + Darjeeling First Flush",
      desc: "Pan-seared button and oyster mushrooms with fresh thyme and pickled shallots over charred wild-yeast sourdough, lifted by a crisp pot of floral First Flush.",
      seat: "✦ Best enjoyed at: The First-Flush Tasting Table",
      regularPrice: 385,
      specialPrice: 360,
      savingsNote: "Special pairing price on our Full Menu (₹225 + ₹135 pot)",
      trayItems: [
        {
          id: 8,
          baseName: "Roasted Mushroom & Thyme Tartine",
          name: "Roasted Mushroom & Thyme Tartine",
          origin: "Open-Faced Sourdough",
          originalOrigin: "Open-Faced Sourdough",
          price: 225,
          originalPrice: 225,
          isComboAddon: false
        },
        {
          id: 2,
          baseName: "Darjeeling First Flush",
          name: "Darjeeling First Flush",
          origin: "Save ₹25 • Paired w/ Roasted Mushroom & Thyme Tartine",
          originalOrigin: "Kurseong • 6,200 ft",
          price: 135,
          originalPrice: 160,
          isComboAddon: true
        }
      ]
    },
    evening: {
      badge: "Evening Indulgence",
      discountTag: "✦ Special Menu Pairing • Save ₹25",
      title: "Rose & Pistachio Hot Cocoa + Kolkata Cardamom Bun",
      desc: "70% Idukki single-origin dark chocolate whisked with Kannauj rose petals and pistachios, paired with a warm glazed cardamom bun for slow twilight conversations.",
      seat: "✦ Best enjoyed at: Window Reading Booths (Warm Brass Lamp)",
      regularPrice: 325,
      specialPrice: 300,
      savingsNote: "Special pairing price on our Full Menu (₹175 + ₹125 bun)",
      trayItems: [
        {
          id: 10,
          baseName: "Rose & Pistachio Hot Cocoa",
          name: "Rose & Pistachio Hot Cocoa",
          origin: "70% Idukki Single-Origin",
          originalOrigin: "70% Idukki Single-Origin",
          price: 175,
          originalPrice: 175,
          isComboAddon: false
        },
        {
          id: 4,
          baseName: "Kolkata Cardamom Bun",
          name: "Kolkata Cardamom Bun",
          origin: "Save ₹25 • Paired w/ Rose & Pistachio Hot Cocoa",
          originalOrigin: "Baked 8:00 AM • Eggless",
          price: 125,
          originalPrice: 150,
          isComboAddon: true
        }
      ]
    }
  };

  let activeMoodKey = "study";
  const moodButtons = document.querySelectorAll('#mood-buttons .mood-btn');
  const moodResultCard = document.getElementById('mood-result');

  function renderMoodSelection(moodKey) {
    const info = moodData[moodKey];
    if (!info) return;
    activeMoodKey = moodKey;

    moodButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mood === moodKey);
    });

    if (moodResultCard) {
      moodResultCard.style.opacity = '0.55';
      moodResultCard.style.transform = 'translateY(4px)';
    }

    setTimeout(() => {
      const badgeEl = document.getElementById('mood-badge');
      const discountEl = document.getElementById('mood-discount-tag');
      const titleEl = document.getElementById('mood-title');
      const descEl = document.getElementById('mood-desc');
      const seatEl = document.getElementById('mood-seat');
      const priceLabelEl = document.getElementById('mood-price-label');
      const origPriceEl = document.getElementById('mood-original-price');
      const priceEl = document.getElementById('mood-price');
      const savingsNoteEl = document.getElementById('mood-savings-note');

      if (badgeEl) badgeEl.textContent = info.badge;
      if (titleEl) titleEl.textContent = info.title;
      if (descEl) descEl.textContent = info.desc;
      if (seatEl) seatEl.textContent = info.seat;
      if (priceEl) priceEl.textContent = `₹${info.specialPrice}`;
      if (savingsNoteEl) savingsNoteEl.textContent = info.savingsNote;

      if (info.discountTag && info.specialPrice < info.regularPrice) {
        if (discountEl) {
          discountEl.textContent = info.discountTag;
          discountEl.classList.remove('hidden');
        }
        if (priceLabelEl) priceLabelEl.textContent = "Special Pairing Price";
        if (origPriceEl) {
          origPriceEl.textContent = `₹${info.regularPrice}`;
          origPriceEl.classList.remove('hidden');
        }
      } else {
        if (discountEl) discountEl.classList.add('hidden');
        if (priceLabelEl) priceLabelEl.textContent = "Pairing Value";
        if (origPriceEl) origPriceEl.classList.add('hidden');
      }

      if (moodResultCard) {
        moodResultCard.style.opacity = '1';
        moodResultCard.style.transform = 'translateY(0)';
      }
    }, 130);
  }

  moodButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      renderMoodSelection(btn.dataset.mood);
    });
  });

  // Surprise Me Button
  const surpriseBtn = document.getElementById('mood-surprise-btn');
  if (surpriseBtn) {
    surpriseBtn.addEventListener('click', () => {
      const keys = Object.keys(moodData).filter(k => k !== activeMoodKey);
      const randomKey = keys[Math.floor(Math.random() * keys.length)];
      renderMoodSelection(randomKey);
    });
  }

  // One-Click Pre-Book Mood Pairing -> Sends Directly to Tasting Tray & visit.html
  const bookMoodBtn = document.getElementById('book-mood-tray-btn');
  if (bookMoodBtn) {
    bookMoodBtn.addEventListener('click', () => {
      const current = moodData[activeMoodKey];
      if (!current) return;

      const baseUid = Date.now() + Math.random();
      const formattedItems = current.trayItems.map((item, idx) => ({
        ...item,
        uid: idx === 0 ? baseUid : baseUid + idx + Math.random(),
        parentUid: item.isComboAddon ? baseUid : null
      }));

      let existingTray = [];
      try {
        const raw = localStorage.getItem('mittiMistTray');
        if (raw) existingTray = JSON.parse(raw);
      } catch (e) {
        existingTray = [];
      }

      const updatedTray = [...existingTray, ...formattedItems];
      try {
        localStorage.setItem('mittiMistTray', JSON.stringify(updatedTray));
      } catch (e) {}

      const encoded = encodeURIComponent(JSON.stringify(updatedTray));
      window.location.href = `visit.html?tray=${encoded}#reserve-section`;
    });
  }
  // ==================== 5. 3D TILT, SCROLL PROGRESS, REVEAL & COUNTERS ====================
  const tiltWrapper = document.getElementById('tilt-wrapper');
  const tiltCard = document.getElementById('hero-tilt-card');
  if (tiltWrapper && tiltCard) {
    tiltWrapper.addEventListener('mousemove', (e) => {
      const rect = tiltWrapper.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      tiltCard.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    tiltWrapper.addEventListener('mouseleave', () => {
      tiltCard.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    });
  }

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progressEl = document.getElementById('scroll-progress');
    if (progressEl && docHeight > 0) {
      progressEl.style.width = `${(scrollTop / docHeight) * 100}%`;
    }

    const nav = document.getElementById('main-navbar');
    if (nav) {
      if (scrollTop > 20) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  document.querySelectorAll('.counter').forEach(counter => {
    const target = +counter.dataset.target;
    let count = 0;
    const step = Math.ceil(target / 35);
    const timer = setInterval(() => {
      count += step;
      if (count >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = count;
      }
    }, 30);
  });

  // ==================== 6. RESERVATION MODAL & NEWSLETTER ====================
  const resModal = document.getElementById('reservation-modal');
  const openModalBtn = document.getElementById('open-modal-btn');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalOverlay = document.getElementById('modal-overlay');
  const resForm = document.getElementById('res-form');

  if (resModal && openModalBtn) {
    openModalBtn.addEventListener('click', () => {
      if (resForm) resForm.classList.remove('hidden');
      const resSuccess = document.getElementById('res-success');
      if (resSuccess) resSuccess.classList.add('hidden');
      resModal.classList.add('open');
    });
  }
  if (closeModalBtn) closeModalBtn.addEventListener('click', () => resModal.classList.remove('open'));
  if (modalOverlay) modalOverlay.addEventListener('click', () => resModal.classList.remove('open'));
  if (resForm) {
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      resForm.classList.add('hidden');
      document.getElementById('res-success').classList.remove('hidden');
      e.target.reset();
    });
  }

  // Newsletter Thank-You Pop-Up
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterThanksModal = document.getElementById('newsletter-thanks-modal');
  const subscribedEmailSpan = document.getElementById('subscribed-user-email');
  const closeThanksBtn = document.getElementById('close-newsletter-thanks-btn');
  const thanksOverlay = document.getElementById('newsletter-thanks-overlay');
  const thanksOkBtn = document.getElementById('newsletter-thanks-ok-btn');

  function openNewsletterThanks(emailValue) {
    if (subscribedEmailSpan) {
      subscribedEmailSpan.textContent = emailValue;
    }
    if (newsletterThanksModal) {
      newsletterThanksModal.classList.remove('pointer-events-none');
      newsletterThanksModal.classList.add('opacity-100');
      const innerCard = newsletterThanksModal.querySelector('.scale-95');
      if (innerCard) {
        innerCard.classList.remove('scale-95');
        innerCard.classList.add('scale-100');
      }
    }
  }

  function closeNewsletterThanks() {
    if (newsletterThanksModal) {
      newsletterThanksModal.classList.add('pointer-events-none');
      newsletterThanksModal.classList.remove('opacity-100');
      const innerCard = newsletterThanksModal.querySelector('.scale-100');
      if (innerCard) {
        innerCard.classList.remove('scale-100');
        innerCard.classList.add('scale-95');
      }
    }
  }

  if (closeThanksBtn) closeThanksBtn.addEventListener('click', closeNewsletterThanks);
  if (thanksOverlay) thanksOverlay.addEventListener('click', closeNewsletterThanks);
  if (thanksOkBtn) thanksOkBtn.addEventListener('click', closeNewsletterThanks);

 if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      const enteredEmail = emailInput ? emailInput.value.trim() : '';
      if (!enteredEmail) return;

      const submitBtn = newsletterForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Subscribing...';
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
            subject: 'New First-Flush Club Subscriber — Mitti & Mist',
            from_name: 'Mitti & Mist Website',
            subscriber_email: enteredEmail
          })
        });
      } catch (err) {
        console.error('Newsletter submission error:', err);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }

      openNewsletterThanks(enteredEmail);
      e.target.reset();
    });
  }
});