document.addEventListener('DOMContentLoaded', () => {
  // ==================== 1. SOIL TO SIP INTERACTIVE EXPLORER ====================
  const craftData = {
    clay: {
      tag: "Nadia District • 95 km South",
      title: "Hand-Thrown by Third-Generation Potters",
      desc: "Our signature kulhads and tasting plates are shaped on traditional kick-wheels using alluvial clay from the Jalangi riverbanks in Krishnanagar. Fired at controlled kiln temperatures and finished with a food-safe natural beeswax burnish, each vessel gently buffers heat and imparts an unmistakable earthy aroma to hot masala chai.",
      stat1: "12 Master Potters",
      stat2: "100% Reusable & Biodegradable",
      img: "terracotta.avif",
      alt: "Handcrafted unglazed terracotta clay cups and earthen tableware"
    },
    tea: {
      tag: "Kurseong Valley • Elevation 6,200 ft",
      title: "Single-Estate Mountain Harvests",
      desc: "We source unblended lots directly from family-managed slopes in Darjeeling and Dooars, where cool morning mist slows leaf growth and concentrates natural floral aromatics. Each flush is steeped in pre-warmed stoneware at its exact botanical temperature—85°C for delicate First Flush muscatel, 95°C for robust Assam orthodox—never scalded or rushed.",
      stat1: "48-Hr Garden-to-Jar Dispatch",
      stat2: "Zero Artificial Flavors",
      img: "kurseong.avif",
      alt: "Lush terraced Darjeeling tea plantations surrounded by morning mist"
    },
    dough: {
      tag: "Stone-Deck Bakehouse • 5:00 AM Daily",
      title: "24-Hour Cold-Fermented Wild Sourdough",
      desc: "Every loaf and laminated brioche begins with our living wild-yeast starter, 'Gouri', and unbleached stone-milled flour. A slow 24-hour cold proof develops complex nutty aromatics, an open blistered crumb, and natural digestibility—100% eggless across our entire pastry counter.",
      stat1: "24-Hr Cold Fermentation",
      stat2: "100% Eggless Viennoiserie",
      img: "sourdough.avif",
      alt: "Baker dusting raw wild-yeast sourdough loaves with flour before baking"
    }
  };

  const craftTabs = document.querySelectorAll('#craft-tabs .filter-pill');
  const craftPanel = document.getElementById('craft-panel');

  if (craftTabs.length && craftPanel) {
    craftTabs.forEach(btn => {
      btn.addEventListener('click', () => {
        craftTabs.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const item = craftData[btn.dataset.craft];
        if (!item) return;

        craftPanel.style.opacity = '0.35';
        craftPanel.style.transform = 'scale(0.99)';

        setTimeout(() => {
          document.getElementById('craft-tag').textContent = item.tag;
          document.getElementById('craft-title').textContent = item.title;
          document.getElementById('craft-desc').textContent = item.desc;
          document.getElementById('craft-stat1').textContent = item.stat1;
          document.getElementById('craft-stat2').textContent = item.stat2;

          const imgEl = document.getElementById('craft-img');
          imgEl.src = item.img;
          imgEl.alt = item.alt;

          craftPanel.style.opacity = '1';
          craftPanel.style.transform = 'scale(1)';
        }, 160);
      });
    });
  }
});

// ==================== 2. INTERACTIVE CHRONICLE CHAPTER EXPANSION ====================
function toggleChronicle(entryEl) {
  const wasActive = entryEl.classList.contains('active');

  document.querySelectorAll('.timeline-entry').forEach(entry => {
    entry.classList.remove('active');
    const card = entry.querySelector('.timeline-card');
    const note = entry.querySelector('.chronicle-note');
    if (card) card.classList.remove('active-chapter');
    if (note) note.classList.add('hidden');
  });

  if (!wasActive) {
    entryEl.classList.add('active');
    const card = entryEl.querySelector('.timeline-card');
    const note = entryEl.querySelector('.chronicle-note');
    if (card) card.classList.add('active-chapter');
    if (note) note.classList.remove('hidden');
  }
}