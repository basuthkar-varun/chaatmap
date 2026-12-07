/* ChaatMap – StreetBite Safety Sprint
   Plain JavaScript (+ Leaflet for the map). Reviews are saved in localStorage. */
(function () {
  'use strict';

  /* ======================================================
     1. DATA  (20 vendors, hygiene reviews coded as "W C G S")
        W = RO water used (1/0), C = covered food (1/0),
        G = gloves/headgear (1/0), S = surroundings (1-5)
     ====================================================== */
  const VENDORS = [
    { id: 1, name: 'Mahalaxmi Chaat Center', area: 'Sindhi Colony', lat: 17.4412, lng: 78.4889, landmark: 'Opposite State Bank, Near Gandhi Statue',
      spec: ['Pani Puri', 'Chaat'], dishes: [['Pani Puri', 40], ['Dahi Puri', 60], ['Sev Puri', 50], ['Raj Kachori', 80]],
      time: '4 PM – 10 PM', fssai: true, open: true, r: '1115 1114 1115 1114 1115 1114' },
    { id: 2, name: 'Ganesh Pani Puri Stall', area: 'Sindhi Colony', lat: 17.4428, lng: 78.4871, landmark: 'Beside Sai Medicals, SP Road',
      spec: ['Pani Puri'], dishes: [['Pani Puri', 30], ['Masala Puri', 40], ['Ragda Puri', 50]],
      time: '5 PM – 10 PM', fssai: false, open: true, r: '1104 1013 1114 0113' },
    { id: 3, name: 'Bombay Pav Bhaji Corner', area: 'Secunderabad', lat: 17.4402, lng: 78.4961, landmark: 'Near Paradise Circle Bus Stop',
      spec: ['Pav Bhaji'], dishes: [['Pav Bhaji', 90], ['Cheese Pav Bhaji', 120], ['Masala Pav', 70]],
      time: '6 PM – 12 AM', fssai: true, open: true, r: '1115 1114 1105 1115' },
    { id: 4, name: 'Kishan Dosa Cart', area: 'Ameerpet', lat: 17.4366, lng: 78.4487, landmark: 'Near Satyam Theatre Lane',
      spec: ['Dosa'], dishes: [['Plain Dosa', 40], ['Masala Dosa', 60], ['Ghee Podi Dosa', 70], ['Egg Dosa', 80]],
      time: '6 AM – 11 AM, 5 PM – 10 PM', fssai: true, open: true, r: '1113 1114 1013 1114 1113' },
    { id: 5, name: 'Charminar Mirchi Bajji Thela', area: 'Old City', lat: 17.3622, lng: 78.4741, landmark: 'Pathergatti Road, Next to Bangle Shop',
      spec: ['Bajji'], dishes: [['Mirchi Bajji', 30], ['Aloo Bajji', 30], ['Onion Pakoda', 40]],
      time: '3 PM – 9 PM', fssai: false, open: true, r: '1013 0112 1002 1013' },
    { id: 6, name: 'Madina Momos Cart', area: 'Old City', lat: 17.3638, lng: 78.4730, landmark: 'Near Madina Building Junction',
      spec: ['Momos'], dishes: [['Veg Momos', 60], ['Chicken Momos', 90], ['Fried Momos', 100], ['Schezwan Momos', 100]],
      time: '4 PM – 11 PM', fssai: true, open: true, r: '1114 1113 1013' },
    { id: 7, name: 'Madhapur Momo Express', area: 'Madhapur', lat: 17.4491, lng: 78.3912, landmark: 'Near Cyber Towers, Gate 2',
      spec: ['Momos'], dishes: [['Steamed Momos', 70], ['Tandoori Momos', 110], ['Paneer Momos', 80]],
      time: '12 PM – 11 PM', fssai: true, open: true, r: '1115 1115 1114 1115' },
    { id: 8, name: 'Hitech Chaat Bandi', area: 'Madhapur', lat: 17.4503, lng: 78.3885, landmark: 'Behind Shilpa Park, Food Street',
      spec: ['Chaat', 'Pani Puri'], dishes: [['Pani Puri', 40], ['Bhel Puri', 50], ['Papdi Chaat', 60], ['Samosa Chaat', 60]],
      time: '4 PM – 10 PM', fssai: true, open: true, r: '1114 1114 1105 1014' },
    { id: 9, name: 'Cheruvu Mirchi Bajji Point', area: 'Madhapur', lat: 17.4343, lng: 78.3918, landmark: 'Near Durgam Cheruvu Cable Bridge Lane',
      spec: ['Bajji'], dishes: [['Mirchi Bajji', 30], ['Punugulu', 40], ['Corn Cup', 50]],
      time: '5 PM – 10 PM', fssai: false, open: false, r: '1002 0113 1102' },
    { id: 10, name: 'Banjara Pav Bhaji Point', area: 'Banjara Hills', lat: 17.4148, lng: 78.4361, landmark: 'Near Road No. 1 Signal, Opposite Fruit Shop',
      spec: ['Pav Bhaji'], dishes: [['Pav Bhaji', 100], ['Tawa Pulao', 110], ['Masala Pav', 70]],
      time: '6 PM – 1 AM', fssai: true, open: true, r: '1114 1115 1114' },
    { id: 11, name: 'Jubilee Chaat Chowk', area: 'Jubilee Hills', lat: 17.4318, lng: 78.4083, landmark: 'Near Check Post Junction',
      spec: ['Chaat', 'Pani Puri'], dishes: [['Dahi Puri', 60], ['Aloo Tikki Chaat', 70], ['Pani Puri', 40]],
      time: '4 PM – 10 PM', fssai: true, open: true, r: '1115 1114 1115' },
    { id: 12, name: 'Sai Dosa Bandi', area: 'Kukatpally', lat: 17.4939, lng: 78.3992, landmark: 'Near KPHB Phase 1 Park Gate',
      spec: ['Dosa'], dishes: [['Masala Dosa', 50], ['Onion Dosa', 55], ['Pesarattu', 60], ['Upma Dosa', 60]],
      time: '5 PM – 10 PM', fssai: false, open: true, r: '1013 1113 0112 1014' },
    { id: 13, name: 'Balaji Pani Puri Wala', area: 'Kukatpally', lat: 17.4960, lng: 78.4017, landmark: 'Opposite Rythu Bazaar',
      spec: ['Pani Puri'], dishes: [['Pani Puri', 30], ['Sukha Puri', 30], ['Ragda Puri', 50]],
      time: '4 PM – 9 PM', fssai: false, open: true, r: '0012 1013 0102 1013' },
    { id: 14, name: 'Dilsukhnagar Bajji Corner', area: 'Dilsukhnagar', lat: 17.3694, lng: 78.5258, landmark: 'Near Bus Stand, Beside Sweet Shop',
      spec: ['Bajji'], dishes: [['Mirchi Bajji', 30], ['Mixed Bajji Plate', 60], ['Samosa', 30]],
      time: '4 PM – 9 PM', fssai: false, open: false, r: '1013 1002 1103' },
    { id: 15, name: 'Sri Sai Momos Cart', area: 'Dilsukhnagar', lat: 17.3681, lng: 78.5231, landmark: 'Near Flyover Foot Steps',
      spec: ['Momos'], dishes: [['Veg Momos', 50], ['Chicken Momos', 80], ['Peri Peri Momos', 90]],
      time: '4 PM – 11 PM', fssai: true, open: true, r: '1114 1114 1013' },
    { id: 16, name: 'Gachibowli Chaat House', area: 'Gachibowli', lat: 17.4412, lng: 78.3501, landmark: 'Near Indira Nagar Bus Stop',
      spec: ['Chaat'], dishes: [['Papdi Chaat', 60], ['Bhel Puri', 50], ['Dahi Bhalla', 70]],
      time: '4 PM – 10 PM', fssai: true, open: true, r: '1115 1114 1114' },
    { id: 17, name: 'Station Dosa Point', area: 'Secunderabad', lat: 17.4338, lng: 78.5014, landmark: 'Near Railway Station East Entrance',
      spec: ['Dosa'], dishes: [['Plain Dosa', 40], ['Masala Dosa', 60], ['Mysore Masala', 80], ['Cheese Dosa', 90]],
      time: '6 AM – 10 PM', fssai: false, open: true, r: '1013 1114 1002 1113' },
    { id: 18, name: 'Tank Bund Pani Puri Cart', area: 'Tank Bund', lat: 17.4258, lng: 78.4741, landmark: 'Near Buddha Statue Entry',
      spec: ['Pani Puri', 'Chaat'], dishes: [['Pani Puri', 40], ['Bhel Puri', 50], ['Corn Chaat', 60]],
      time: '5 PM – 10 PM', fssai: false, open: true, r: '1113 1014 1004 0112' },
    { id: 19, name: 'Dahi Bhalla Wala', area: 'Sindhi Colony', lat: 17.4398, lng: 78.4902, landmark: 'Next to Sindhi Sweets',
      spec: ['Chaat'], dishes: [['Dahi Bhalla', 60], ['Aloo Tikki', 50], ['Papdi Chaat', 60], ['Raj Kachori', 80]],
      time: '4 PM – 10 PM', fssai: true, open: true, r: '1114 1115 1114 1113' },
    { id: 20, name: 'Afzal Gunj Pav Bhaji Thela', area: 'Old City', lat: 17.3714, lng: 78.4768, landmark: 'Near Afzal Gunj Bridge, Opposite Tailor Shop',
      spec: ['Pav Bhaji'], dishes: [['Pav Bhaji', 80], ['Butter Pav', 40], ['Masala Pav', 60]],
      time: '7 PM – 12 AM', fssai: false, open: true, r: '1013 1113 0102 1013' }
  ];

  const SPECIALTIES = ['Chaat', 'Pani Puri', 'Pav Bhaji', 'Dosa', 'Momos', 'Bajji'];
  const SPEC_LABEL = { Bajji: 'Mirchi Bajji' };
  const specLabel = s => SPEC_LABEL[s] || s;

  const TRAILS = [
    { id: 'chaat', emoji: '🥘', name: 'Top Hygiene Chaat Trail', areas: ['Sindhi Colony', 'Secunderabad'],
      desc: 'Sindhi Colony and Secunderabad: shielded chaat, pani puri and pav bhaji.' },
    { id: 'hitech', emoji: '🌆', name: 'Hitech City Evening Bites', areas: ['Madhapur', 'Gachibowli'],
      desc: 'After-work momos and chaat around the tech corridor.' },
    { id: 'banjara', emoji: '🌙', name: 'Banjara & Jubilee Late Trail', areas: ['Banjara Hills', 'Jubilee Hills'],
      desc: 'Late-evening favourites in the hills. A short ride between stops.' }
  ];

  const FACTORS = [
    { key: 'w', label: 'Clean / RO Water', weight: 0.40, icon: '💧' },
    { key: 'c', label: 'Covered Food Display', weight: 0.25, icon: '🍱' },
    { key: 'g', label: 'Gloves / Headgear', weight: 0.20, icon: '🧤' },
    { key: 's', label: 'Surroundings Cleanliness', weight: 0.15, icon: '🧹' }
  ];

  /* seed review text pools */
  const NAMES = ['Priya S.', 'Rahul K.', 'Ananya R.', 'Mohammed A.', 'Sneha P.', 'Vikram T.', 'Kavya M.', 'Arjun D.', 'Neha G.', 'Imran Q.', 'Divya L.', 'Suresh B.'];
  const GOOD = ['Sealed RO water cans and gloves on. Felt safe eating here.', 'Everything covered, very tidy cart. Tasty too!', 'Clean plates, gloves used, no flies at all.', 'Best hygiene I have seen on a street cart.'];
  const MID = ['Water looked fine but some items were uncovered.', 'Gloves were not used, rest was okay.', 'Decent overall, could keep the food covered.'];
  const LOW = ['Water source was unclear and food was uncovered.', 'No gloves, food open to dust. Taste was good though.', 'Needs better covering and cleaner surroundings.'];

  VENDORS.forEach((v, vi) => {
    v.seed = v.r.split(' ').map((code, i) => {
      const w = code[0] === '1', c = code[1] === '1', g = code[2] === '1', s = +code[3];
      const q = (w ? 1 : 0) + (c ? 1 : 0) + (g ? 1 : 0);
      const pool = q === 3 ? GOOD : q === 2 ? MID : LOW;
      return { id: 's' + v.id + '-' + i, name: NAMES[(vi * 3 + i) % NAMES.length], w, c, g, s,
        text: pool[(vi + i) % pool.length], date: Date.now() - (((vi * 2 + i * 3) % 40) + 1) * 864e5,
        fssaiSeen: v.fssai && i % 2 === 0, lapse: false, seed: true };
    });
  });

  /* ======================================================
     2. HELPERS & STORAGE
     ====================================================== */
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = id => VENDORS.find(v => v.id === +id);

  const LS = {
    get(k, d) { try { const x = JSON.parse(localStorage.getItem(k)); return x == null ? d : x; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };
  const K_REV = 'chaatmap.reviews.v1', K_STAT = 'chaatmap.status.v1', K_LAST = 'chaatmap.last.v1';
  let userReviews = LS.get(K_REV, {});
  let statusOverride = LS.get(K_STAT, {});

  const reviewsOf = v => v.seed.concat(userReviews[v.id] || []);

  function timeAgo(ts) {
    const m = Math.round((Date.now() - ts) / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return m + ' min ago';
    const h = Math.round(m / 60);
    if (h < 24) return h + ' h ago';
    const d = Math.round(h / 24);
    return d + (d === 1 ? ' day ago' : ' days ago');
  }

  function haversine(a, b) {
    const R = 6371, rad = x => x * Math.PI / 180;
    const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  /* ======================================================
     3. HYGIENE TRUST SCORE
        Score = 0.40*Water + 0.25*Covered + 0.20*Gloves + 0.15*Surroundings
        (Yes = 5, No = 1, surroundings 1-5, each averaged over all reviews)
     ====================================================== */
  const yn = b => (b ? 5 : 1);

  function computeScore(avg) {
    return 0.40 * avg.w + 0.25 * avg.c + 0.20 * avg.g + 0.15 * avg.s;
  }

  function stats(v, extra) {
    const rs = reviewsOf(v).concat(extra ? [extra] : []);
    const n = rs.length;
    if (!n) return { n: 0, score: null, avg: null, pct: null, lapses: 0, fssaiSeen: 0 };
    const avg = { w: 0, c: 0, g: 0, s: 0 }, yes = { w: 0, c: 0, g: 0 };
    let lapses = 0, fssaiSeen = 0;
    rs.forEach(r => {
      avg.w += yn(r.w); avg.c += yn(r.c); avg.g += yn(r.g); avg.s += r.s;
      if (r.w) yes.w++; if (r.c) yes.c++; if (r.g) yes.g++;
      if (r.lapse) lapses++; if (r.fssaiSeen) fssaiSeen++;
    });
    Object.keys(avg).forEach(k => (avg[k] /= n));
    return { n, avg, pct: { w: yes.w / n, c: yes.c / n, g: yes.g / n }, score: computeScore(avg), lapses, fssaiSeen };
  }

  const fmt = s => (s == null ? '–' : s.toFixed(1));
  const colorFor = s => (s == null ? '#9a9a9a' : s >= 4.5 ? '#1b8a3a' : s >= 3.5 ? '#7cb518' : s >= 2.5 ? '#f0a202' : '#d1495b');
  const tierFor = s => (s == null ? 'No ratings' : s >= 4.5 ? 'Hygiene Shield' : s >= 3.5 ? 'Good' : s >= 2.5 ? 'Fair' : 'Caution');
  const starsHtml = s => `<span class="stars" style="--p:${s == null ? 0 : (s / 5) * 100}%" aria-hidden="true">★★★★★</span>`;

  function fssaiVerified(v, st) { return v.fssai || st.fssaiSeen >= 3; }

  function isOpen(v) {
    const o = statusOverride[v.id];
    return o ? o.open : v.open;
  }
  function statusText(v) {
    const o = statusOverride[v.id], open = isOpen(v);
    const base = open ? 'Open now' : 'Closed / not at spot';
    return `<span class="${open ? 'status-open' : 'status-closed'}">${open ? '● ' : '○ '}${base}</span>` + (o ? ` <small>(reported ${timeAgo(o.ts)})</small>` : '');
  }
  const priceRange = v => {
    const p = v.dishes.map(d => d[1]);
    return '₹' + Math.min(...p) + ' – ₹' + Math.max(...p);
  };

  /* ======================================================
     4. MAP
     ====================================================== */
  const hasMap = typeof L !== 'undefined';
  let map, markerLayer, trailLayer;
  const markers = {};

  if (hasMap) {
    map = L.map('map').setView([17.41, 78.46], 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    markerLayer = L.layerGroup().addTo(map);
    trailLayer = L.layerGroup().addTo(map);
    map.on('popupopen', e => {
      const b = e.popup.getElement().querySelector('[data-open]');
      if (b) b.onclick = () => openDetail(b.dataset.open);
    });
  } else {
    $('#map').innerHTML = '<div class="nomap">Map could not load. Please connect to the internet and refresh.<br>The vendor list below still works.</div>';
  }

  function pinIcon(v) {
    const s = stats(v).score;
    return L.divIcon({
      className: 'pin-wrap',
      html: `<div class="pin ${isOpen(v) ? '' : 'closed'}" style="background:${colorFor(s)}"><span>🛒</span></div>`,
      iconSize: [34, 34], iconAnchor: [17, 34], popupAnchor: [0, -32]
    });
  }

  function popupHtml(v) {
    const st = stats(v);
    return `<div class="pop"><h4>${esc(v.name)}</h4>
      <div class="meta">${esc(v.area)} · ${priceRange(v)}</div>
      <div style="margin:6px 0">${starsHtml(st.score)} <b>${fmt(st.score)}</b> <small>(${st.n} reviews)</small></div>
      <div class="meta">${v.spec.map(specLabel).join(', ')}</div>
      <button type="button" data-open="${v.id}">View details</button></div>`;
  }

  function renderMarkers(list, fit) {
    if (!hasMap) return;
    markerLayer.clearLayers();
    Object.keys(markers).forEach(k => delete markers[k]);
    list.forEach(v => {
      const m = L.marker([v.lat, v.lng], { icon: pinIcon(v), title: v.name }).bindPopup(popupHtml(v));
      m.addTo(markerLayer);
      markers[v.id] = m;
    });
    if (fit && list.length) {
      map.fitBounds(L.latLngBounds(list.map(v => [v.lat, v.lng])), { padding: [50, 50], maxZoom: 15 });
    }
  }

  function focusOnMap(id) {
    const v = byId(id);
    if (!hasMap) return;
    document.body.classList.add('show-map');
    setTimeout(() => {
      map.invalidateSize();
      map.flyTo([v.lat, v.lng], 16, { duration: 0.8 });
      if (markers[v.id]) markers[v.id].openPopup();
    }, 60);
  }

  /* ======================================================
     5. FILTERS + DIRECTORY LIST
     ====================================================== */
  const filters = { q: '', area: 'All', spec: 'All', fssai: false, open: false, top: false, sort: 'score' };
  const AREAS = ['All'].concat([...new Set(VENDORS.map(v => v.area))].sort());

  function renderPills() {
    $('#areaPills').innerHTML = AREAS.map(a => `<button type="button" class="pill ${filters.area === a ? 'active' : ''}" data-area="${esc(a)}">${esc(a)}</button>`).join('');
    $('#specPills').innerHTML = ['All'].concat(SPECIALTIES).map(s => `<button type="button" class="pill ${filters.spec === s ? 'active' : ''}" data-spec="${esc(s)}">${esc(s === 'All' ? 'All' : specLabel(s))}</button>`).join('');
  }

  function filtered() {
    const q = filters.q.trim().toLowerCase();
    let list = VENDORS.filter(v => {
      if (filters.area !== 'All' && v.area !== filters.area) return false;
      if (filters.spec !== 'All' && !v.spec.includes(filters.spec)) return false;
      const st = stats(v);
      if (filters.fssai && !fssaiVerified(v, st)) return false;
      if (filters.open && !isOpen(v)) return false;
      if (filters.top && !(st.score >= 4.0)) return false;
      if (q) {
        const hay = [v.name, v.area, v.landmark, v.spec.join(' '), v.dishes.map(d => d[0]).join(' ')].join(' ').toLowerCase();
        if (!q.split(/\s+/).every(t => hay.includes(t))) return false;
      }
      return true;
    });
    const sc = v => stats(v).score || 0;
    const sorters = {
      score: (a, b) => sc(b) - sc(a),
      reviews: (a, b) => stats(b).n - stats(a).n,
      price: (a, b) => Math.min(...a.dishes.map(d => d[1])) - Math.min(...b.dishes.map(d => d[1])),
      name: (a, b) => a.name.localeCompare(b.name)
    };
    return list.sort(sorters[filters.sort]);
  }

  function cardHtml(v) {
    const st = stats(v);
    const tags = v.spec.map(s => `<span class="tag">${esc(specLabel(s))}</span>`).join('');
    const shield = st.score >= 4.5 ? '<span class="tag green">🛡️ Hygiene Shield</span>' : '';
    const fssai = fssaiVerified(v, st) ? '<span class="tag green">✔ FSSAI</span>' : '';
    return `<li class="card" data-id="${v.id}" tabindex="0">
      <div><h3>${esc(v.name)}</h3><div class="meta">📍 ${esc(v.area)} · ${priceRange(v)}</div></div>
      <div class="score-pill" style="background:${colorFor(st.score)}">${fmt(st.score)}<small>${st.n} reviews</small></div>
      <div class="tags">${tags}${shield}${fssai}</div>
      <div class="foot"><span>${statusText(v)}</span><button type="button" class="mapbtn" data-map="${v.id}">Show on map ›</button></div>
    </li>`;
  }

  function applyFilters(fit) {
    const list = filtered();
    $('#count').textContent = list.length + (list.length === 1 ? ' vendor found' : ' vendors found');
    $('#list').innerHTML = list.length ? list.map(cardHtml).join('') :
      '<li class="empty">No vendors match these filters.<br>Try clearing a filter.</li>';
    renderMarkers(list, fit);
  }

  function renderVom() {
    const best = VENDORS.map(v => ({ v, st: stats(v) })).filter(x => x.st.n >= 4)
      .sort((a, b) => b.st.score - a.st.score || b.st.n - a.st.n)[0];
    const el = $('#vom');
    if (!best) { el.hidden = true; return; }
    el.hidden = false;
    el.dataset.id = best.v.id;
    el.innerHTML = `<small>🏆 Clean Street Food Vendor of the Month</small>
      <strong>${esc(best.v.name)}</strong>
      <span>${esc(best.v.area)} · ${fmt(best.st.score)}★ from ${best.st.n} diners. Tap to view.</span>`;
  }

  /* ======================================================
     6. VENDOR DETAIL
     ====================================================== */
  let currentId = null;

  function badgesFor(v, st) {
    const b = [];
    if (st.n >= 3 && st.pct.w === 1) b.push('<span class="badge">💧 100% RO Purified Water</span>');
    else if (st.n && st.pct.w >= 0.75) b.push(`<span class="badge">💧 RO Water reported (${Math.round(st.pct.w * 100)}%)</span>`);
    if (st.n && st.pct.g >= 0.8) b.push('<span class="badge">🧤 Gloves Used</span>');
    if (st.n && st.pct.c >= 0.8) b.push('<span class="badge">🍱 Food Covered</span>');
    if (v.fssai) b.push('<span class="badge">🛡️ FSSAI Verified</span>');
    else if (st.fssaiSeen >= 3) b.push('<span class="badge">🛡️ FSSAI (community-verified)</span>');
    else b.push('<span class="badge neutral">FSSAI not verified yet</span>');
    if (st.lapses) b.push(`<span class="badge warn">⚠ ${st.lapses} hygiene lapse report${st.lapses > 1 ? 's' : ''}</span>`);
    return b.join('');
  }

  function renderDetail(pulse) {
    const v = byId(currentId), st = stats(v), color = colorFor(st.score);
    const rs = reviewsOf(v).slice().sort((a, b) => b.date - a.date);
    const photos = rs.filter(r => r.photo);
    const bars = FACTORS.map(f => {
      const a = st.avg ? st.avg[f.key] : 0;
      const txt = f.key === 's' ? `${a.toFixed(1)} / 5 avg` : `${Math.round(st.pct[f.key] * 100)}% confirmed`;
      return `<div class="bar-row"><div class="lab"><span>${f.icon} ${f.label} <small>(weight ${f.weight * 100}%)</small></span><b>${txt}</b></div>
        <div class="bar"><i style="width:${(a / 5) * 100}%;background:${colorFor(a)}"></i></div></div>`;
    }).join('');

    $('#detailBody').innerHTML = `
      <div class="d-head">
        <div>
          <h2>${esc(v.name)}</h2>
          <div class="loc">📍 ${esc(v.area)}</div>
          <div style="margin-top:6px">${starsHtml(st.score)} <small>${tierFor(st.score)} · ${st.n} reviews</small></div>
        </div>
        <div class="d-score ${pulse ? 'pulse' : ''}" style="background:${color}"><b>${fmt(st.score)}</b><small>Hygiene Index</small></div>
      </div>
      <div class="badges">${badgesFor(v, st)}</div>
      <div class="loc">
        🧭 <b>${esc(v.landmark)}</b><br>
        🕒 ${esc(v.time)} · ${statusText(v)}<br>
        🗺️ GPS ${v.lat.toFixed(4)}, ${v.lng.toFixed(4)} ·
        <a href="https://www.google.com/maps/search/?api=1&query=${v.lat},${v.lng}" target="_blank" rel="noopener">Open directions</a>
      </div>
      <div class="sec"><h3>Signature dishes</h3>
        <div class="dishes">${v.dishes.map(d => `<div class="dish"><span>${esc(d[0])}</span><b>₹${d[1]}</b></div>`).join('')}</div></div>
      <div class="sec"><h3>Hygiene breakdown</h3>${bars}</div>
      <div class="sec"><h3>Community photos</h3>
        ${photos.length ? `<div class="gallery">${photos.map(r => `<img src="${r.photo}" alt="Stall photo by ${esc(r.name)}">`).join('')}</div>`
          : '<p class="muted">No photos yet. Be the first to add one with your rating!</p>'}</div>
      <div class="d-actions">
        <button class="btn primary" type="button" id="rateBtn">⭐ Rate hygiene</button>
        <button class="btn ghost" type="button" id="mapBtn">📍 Show on map</button>
      </div>
      <div class="beacon">Is this cart at its spot right now?
        <button class="btn green small" type="button" data-beacon="1">Open</button>
        <button class="btn ghost small" type="button" data-beacon="0">Closed</button></div>
      <div class="sec"><h3>Diner reviews</h3>
        ${rs.slice(0, 8).map(r => `
          <div class="review">
            <div class="rh"><b>${esc(r.name)}</b><small>${timeAgo(r.date)}</small></div>
            <div class="mini">
              <span class="tag ${r.w ? 'green' : 'red'}">💧 Water ${r.w ? '✔' : '✘'}</span>
              <span class="tag ${r.c ? 'green' : 'red'}">🍱 Covered ${r.c ? '✔' : '✘'}</span>
              <span class="tag ${r.g ? 'green' : 'red'}">🧤 Gloves ${r.g ? '✔' : '✘'}</span>
              <span class="tag grey">🧹 ${r.s}/5</span>
              ${r.lapse ? '<span class="tag red">⚠ Lapse reported</span>' : ''}
              ${r.fssaiSeen ? '<span class="tag green">FSSAI seen</span>' : ''}
            </div>
            ${r.text ? `<p>${esc(r.text)}</p>` : ''}
          </div>`).join('')}
      </div>`;
  }

  function openDetail(id) {
    currentId = +id;
    renderDetail(false);
    const dlg = $('#detail');
    if (!dlg.open) dlg.showModal();
    $('#detail').scrollTop = 0;
  }

  /* beacon + buttons inside detail (event delegation) */
  $('#detailBody').addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t) return;
    if (t.id === 'rateBtn') openReview(currentId);
    else if (t.id === 'mapBtn') { $('#detail').close(); focusOnMap(currentId); }
    else if (t.dataset.beacon !== undefined) {
      statusOverride[currentId] = { open: t.dataset.beacon === '1', ts: Date.now() };
      LS.set(K_STAT, statusOverride);
      toast(t.dataset.beacon === '1' ? 'Thanks! Marked as open.' : 'Thanks! Marked as closed.');
      refreshAll(false);
    }
  });

  /* ======================================================
     7. REVIEW FORM
     ====================================================== */
  const form = $('#reviewForm');
  let reviewVendorId = null, pendingPhoto = null;

  function openReview(id) {
    reviewVendorId = +id;
    form.reset();
    pendingPhoto = null;
    $('#photoPreview').hidden = true;
    $('#reviewVendor').textContent = byId(id).name + ' · ' + byId(id).area;
    updatePreview();
    $('#reviewDlg').showModal();
  }

  function formReview() {
    const fd = new FormData(form);
    if (!['w', 'c', 'g', 's'].every(k => fd.get(k) !== null)) return null;
    return {
      w: fd.get('w') === '1', c: fd.get('c') === '1', g: fd.get('g') === '1', s: +fd.get('s'),
      name: (fd.get('name') || '').trim().slice(0, 30) || 'Anonymous Diner',
      text: (fd.get('text') || '').trim().slice(0, 200),
      lapse: !!fd.get('lapse'), fssaiSeen: !!fd.get('fssai'), photo: pendingPhoto, date: Date.now()
    };
  }

  function updatePreview() {
    const r = formReview(), box = $('#preview');
    if (!r) { box.textContent = 'Answer all four to preview the score impact.'; return; }
    const v = byId(reviewVendorId);
    const before = stats(v).score, after = stats(v, r).score;
    const mine = computeScore({ w: yn(r.w), c: yn(r.c), g: yn(r.g), s: r.s });
    box.innerHTML = `Your rating works out to <b>${mine.toFixed(1)}★</b>. Vendor score would go <b>${fmt(before)} → ${fmt(after)}</b>.`;
  }
  form.addEventListener('change', updatePreview);

  /* photo: resize to keep localStorage small */
  $('#photo').addEventListener('change', e => {
    const file = e.target.files[0];
    const prev = $('#photoPreview');
    if (!file) { pendingPhoto = null; prev.hidden = true; return; }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 520, scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        pendingPhoto = c.toDataURL('image/jpeg', 0.7);
        prev.src = pendingPhoto; prev.hidden = false;
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const r = formReview();
    if (!r) return;
    const v = byId(reviewVendorId);
    const last = LS.get(K_LAST, {});
    if (Date.now() - (last[v.id] || 0) < 120000) {
      toast('You just rated this vendor. Please wait a couple of minutes.');
      return;
    }
    const before = stats(v).score;
    r.id = 'u' + Date.now();
    userReviews[v.id] = (userReviews[v.id] || []).concat(r);
    if (!LS.set(K_REV, userReviews) && r.photo) {            // storage full: retry without photo
      userReviews[v.id][userReviews[v.id].length - 1].photo = null;
      LS.set(K_REV, userReviews);
      toast('Photo was too large to store, saved rating only.');
    }
    last[v.id] = Date.now();
    LS.set(K_LAST, last);
    const after = stats(v).score;
    $('#reviewDlg').close();
    refreshAll(false);
    if ($('#detail').open) renderDetail(true);
    toast(`Thanks! Hygiene score recalculated: ${fmt(before)} → ${fmt(after)}`);
  });

  /* ======================================================
     8. TRAILS
     ====================================================== */
  function trailStops(t) {
    let pool = VENDORS.filter(v => t.areas.includes(v.area)).filter(v => {
      const s = stats(v); return s.n >= 3 && s.score >= 4.0;
    });
    if (!pool.length) return [];
    pool.sort((a, b) => stats(b).score - stats(a).score);
    const route = [pool.shift()];
    while (pool.length) {
      const last = route[route.length - 1];
      pool.sort((a, b) => haversine(last, a) - haversine(last, b));
      route.push(pool.shift());
    }
    return route;
  }

  function trailDistance(stops) {
    let d = 0;
    for (let i = 1; i < stops.length; i++) d += haversine(stops[i - 1], stops[i]);
    return d;
  }

  function renderTrails() {
    $('#trailList').innerHTML = TRAILS.map(t => {
      const stops = trailStops(t);
      if (stops.length < 2) {
        return `<div class="trail"><h3>${t.emoji} ${esc(t.name)}</h3><p class="muted">Not enough verified high-hygiene vendors yet. Rate vendors to help unlock this trail!</p></div>`;
      }
      const km = trailDistance(stops), mins = Math.round((km / 4.8) * 60);
      return `<div class="trail" data-trail="${t.id}">
        <h3>${t.emoji} ${esc(t.name)}</h3>
        <div class="muted" style="margin:2px 0 0">${esc(t.desc)}</div>
        <div class="stats">${stops.length} stops · ${km.toFixed(1)} km · ≈ ${mins} min on foot</div>
        <ol class="stops" style="list-style:none">${stops.map((v, i) => `
          <li data-open="${v.id}"><span class="num">${i + 1}</span>
            <span class="info"><b>${esc(v.name)}</b><small>${esc(v.spec.map(specLabel).join(', '))} · ${fmt(stats(v).score)}★</small></span></li>`).join('')}
        </ol>
        <div class="btnrow">
          <button class="btn primary small" type="button" data-show="${t.id}">Show on map</button>
          <button class="btn ghost small" type="button" data-dl="${t.id}">⬇ Offline guide</button>
        </div></div>`;
    }).join('');
  }

  function showTrail(id) {
    const t = TRAILS.find(x => x.id === id), stops = trailStops(t);
    if (!hasMap || stops.length < 2) return;
    trailLayer.clearLayers();
    const pts = stops.map(v => [v.lat, v.lng]);
    L.polyline(pts, { color: '#2a211a', weight: 4, dashArray: '8 8', opacity: 0.85 }).addTo(trailLayer);
    stops.forEach((v, i) => {
      L.marker([v.lat, v.lng], {
        zIndexOffset: 1000,
        icon: L.divIcon({ className: 'pin-wrap', html: `<div class="stop-pin">${i + 1}</div>`, iconSize: [30, 30], iconAnchor: [15, 15] })
      }).bindPopup(popupHtml(v)).addTo(trailLayer);
    });
    document.body.classList.add('show-map');
    setTimeout(() => { map.invalidateSize(); map.fitBounds(L.latLngBounds(pts), { padding: [60, 60], maxZoom: 16 }); }, 60);
    toast('Trail shown on map: ' + t.name);
  }

  function downloadTrail(id) {
    const t = TRAILS.find(x => x.id === id), stops = trailStops(t);
    const lines = [
      'CHAATMAP OFFLINE TRAIL GUIDE', '============================', t.name, t.desc,
      `Saved on ${new Date().toLocaleDateString()} · ${stops.length} stops · ${trailDistance(stops).toFixed(1)} km`, ''
    ];
    stops.forEach((v, i) => {
      const st = stats(v);
      lines.push(`${i + 1}. ${v.name} (${v.area})`,
        `   Hygiene score: ${fmt(st.score)}/5 (${tierFor(st.score)}) · ${st.n} reviews`,
        `   Find it: ${v.landmark}`, `   GPS: ${v.lat.toFixed(5)}, ${v.lng.toFixed(5)}`,
        `   Timings: ${v.time}`, `   Try: ${v.dishes.map(d => d[0] + ' ₹' + d[1]).join(', ')}`,
        `   Water: ${Math.round(st.pct.w * 100)}% RO · Gloves: ${Math.round(st.pct.g * 100)}% · Covered: ${Math.round(st.pct.c * 100)}%`, '');
    });
    lines.push('Tip: Scores were correct when saved. Re-check ChaatMap online for the latest.');
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'chaatmap-' + id + '-trail.txt';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  $('#trailList').addEventListener('click', e => {
    const show = e.target.closest('[data-show]'), dl = e.target.closest('[data-dl]'), stop = e.target.closest('[data-open]');
    if (show) showTrail(show.dataset.show);
    else if (dl) downloadTrail(dl.dataset.dl);
    else if (stop) openDetail(stop.dataset.open);
  });

  /* ======================================================
     9. UI WIRING
     ====================================================== */
  function refreshAll(fit) {
    applyFilters(!!fit);
    renderVom();
    renderTrails();
  }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3600);
  }

  /* tabs */
  $$('.tab').forEach(btn => btn.addEventListener('click', () => {
    $$('.tab').forEach(b => b.classList.toggle('active', b === btn));
    $$('.pane').forEach(p => p.classList.toggle('active', p.id === 'pane-' + btn.dataset.tab));
    document.body.classList.remove('show-map');
    $('#sidebar').scrollTop = 0;
  }));

  /* filters */
  $('#areaPills').addEventListener('click', e => {
    const b = e.target.closest('[data-area]'); if (!b) return;
    filters.area = b.dataset.area; renderPills(); applyFilters(true);
  });
  $('#specPills').addEventListener('click', e => {
    const b = e.target.closest('[data-spec]'); if (!b) return;
    filters.spec = b.dataset.spec; renderPills(); applyFilters(true);
  });
  $('#search').addEventListener('input', e => { filters.q = e.target.value; applyFilters(true); });
  $('#fFssai').addEventListener('change', e => { filters.fssai = e.target.checked; applyFilters(true); });
  $('#fOpen').addEventListener('change', e => { filters.open = e.target.checked; applyFilters(true); });
  $('#fTop').addEventListener('change', e => { filters.top = e.target.checked; applyFilters(true); });
  $('#sort').addEventListener('change', e => { filters.sort = e.target.value; applyFilters(false); });
  $('#reset').addEventListener('click', () => {
    Object.assign(filters, { q: '', area: 'All', spec: 'All', fssai: false, open: false, top: false, sort: 'score' });
    $('#search').value = ''; $('#fFssai').checked = $('#fOpen').checked = $('#fTop').checked = false; $('#sort').value = 'score';
    renderPills(); applyFilters(true);
  });

  /* vendor cards */
  $('#list').addEventListener('click', e => {
    const mapBtn = e.target.closest('[data-map]');
    if (mapBtn) { e.stopPropagation(); focusOnMap(mapBtn.dataset.map); return; }
    const card = e.target.closest('.card');
    if (card) openDetail(card.dataset.id);
  });
  $('#list').addEventListener('keydown', e => {
    if (e.key === 'Enter') { const c = e.target.closest('.card'); if (c) openDetail(c.dataset.id); }
  });
  $('#vom').addEventListener('click', () => openDetail($('#vom').dataset.id));

  /* dialogs */
  $$('[data-close]').forEach(b => b.addEventListener('click', () => document.getElementById(b.dataset.close).close()));
  ['detail', 'reviewDlg'].forEach(id => {
    const d = document.getElementById(id);
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
  });

  /* mobile map/list toggle */
  $('#viewToggle').addEventListener('click', () => {
    document.body.classList.toggle('show-map');
    if (hasMap) setTimeout(() => map.invalidateSize(), 60);
  });
  function syncFab() {
    $('#viewToggle').textContent = document.body.classList.contains('show-map') ? '☰ List' : '🗺️ Map';
  }
  new MutationObserver(syncFab).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  window.addEventListener('resize', () => hasMap && map.invalidateSize());

  /* go! */
  renderPills();
  refreshAll(true);
  syncFab();
})();
