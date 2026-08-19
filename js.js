/* ---------------- CLOCK ---------------- */
function tickClock(){
  const el = document.getElementById('clock-display');
  if(el) el.textContent = new Date().toLocaleTimeString('en-GB');
}
setInterval(tickClock, 1000); tickClock();

/* ---------------- TABS ---------------- */
const tabButtons = document.querySelectorAll('.tab-btn, .tab-btn-mobile');
function setActiveTab(name){
  document.querySelectorAll('.tab-view').forEach(v => v.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  tabButtons.forEach(btn=>{
    const isMatch = btn.dataset.tab === name;
    btn.classList.toggle('active', isMatch);
    if(btn.classList.contains('tab-btn')){
      btn.classList.toggle('text-[var(--ink-dim)]', !isMatch);
    } else {
      btn.classList.toggle('text-[var(--pod-green)]', isMatch);
      btn.classList.toggle('text-[var(--ink-dim)]', !isMatch);
    }
  });
  if(name==='market' && !stressMarketChart) initStressMarketChart();
}
tabButtons.forEach(btn => btn.addEventListener('click', () => setActiveTab(btn.dataset.tab)));

/* ---------------- TOAST ---------------- */
function showToast(html, accent){
  const toast = document.getElementById('toast');
  toast.style.borderColor = accent || 'var(--pod-green)';
  toast.innerHTML = html;
  toast.classList.remove('hidden');
  toast.classList.add('flex');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(()=>{ toast.classList.add('hidden'); toast.classList.remove('flex'); }, 3800);
}

/* ---------------- MODALS ---------------- */
function openModal(id){
  const m = document.getElementById(id);
  m.classList.remove('hidden');
  m.classList.add('flex');
}
function closeModal(id){
  const m = document.getElementById(id);
  m.classList.add('hidden');
  m.classList.remove('flex');
}
document.querySelectorAll('.modal-backdrop').forEach(m=>{
  m.addEventListener('click', (e)=>{ if(e.target === m) closeModal(m.id); });
});

/* ---------------- DRONE DISPATCH ---------------- */
let droneResolved = false;
function dispatchDrone(){
  if(droneResolved) return;
  const btn = document.getElementById('drone-btn');
  const label = document.getElementById('drone-label');
  const icon = document.getElementById('drone-icon');
  const alertTag = document.getElementById('alert-tag');
  const alertText = document.getElementById('alert-text');
  const banner = document.getElementById('alert-banner');
  const alertIcon = document.getElementById('alert-icon');

  btn.disabled = true;
  icon.className = 'fa-solid fa-circle-notch spin-slow';
  label.textContent = 'Dispatching drone…';

  setTimeout(()=>{
    droneResolved = true;
    icon.className = 'fa-solid fa-circle-check';
    label.textContent = 'Resolved';
    btn.classList.remove('bg-[var(--chili-red)]','hover:bg-[#ff5449]');
    btn.classList.add('bg-[var(--pod-green)]','cursor-default');

    banner.classList.remove('alert-flash');
    banner.style.borderColor = 'var(--pod-green)';
    alertIcon.className = 'fa-solid fa-circle-check';
    alertIcon.parentElement.classList.remove('bg-[var(--chili-red)]/15','border-[var(--chili-red)]/50','text-[var(--chili-red)]');
    alertIcon.parentElement.classList.add('bg-[var(--pod-green)]/15','border-[var(--pod-green)]/50','text-[var(--pod-green)]');
    alertTag.textContent = 'Resolved · Autonomous Response';
    alertTag.classList.remove('text-[var(--chili-red)]');
    alertTag.classList.add('text-[var(--pod-green)]');
    alertText.textContent = 'Drone Dispatched & RNAi Biopesticide Sprayed — Status Resolved';

    document.getElementById('stress-value').textContent = 'Low';
    showToast('<p class="text-sm font-semibold text-[var(--pod-green)]"><i class="fa-solid fa-helicopter mr-2"></i>Drone mission complete</p><p class="text-xs text-[var(--ink-dim)] mt-1">Block C sprayed with RNAi Biopesticide C-7.</p>');
  }, 2200);
}

/* ---------------- LEAF VISION MODAL ---------------- */
function openLeafModal(){
  document.getElementById('leaf-upload-zone').classList.remove('hidden');
  document.getElementById('leaf-analysis').classList.add('hidden');
  document.getElementById('leaf-loading').classList.add('hidden');
  openModal('leaf-modal');
}
function mockUploadLeaf(){
  document.getElementById('leaf-upload-zone').classList.add('hidden');
  document.getElementById('leaf-loading').classList.remove('hidden');
  setTimeout(()=>{
    document.getElementById('leaf-loading').classList.add('hidden');
    document.getElementById('leaf-analysis').classList.remove('hidden');
  }, 1600);
}

/* ---------------- IRRIGATION TOGGLE ---------------- */
let irrigationOn = false;
function toggleIrrigation(){
  irrigationOn = !irrigationOn;
  const badge = document.getElementById('irrigation-badge');
  if(irrigationOn){
    badge.textContent = 'ACTIVE';
    badge.classList.remove('border-[var(--line)]','text-[var(--ink-dim)]');
    badge.classList.add('bg-[var(--biosensor-teal)]/10','border-[var(--biosensor-teal)]/50','text-[var(--biosensor-teal)]');
    showToast('<p class="text-sm font-semibold text-[var(--biosensor-teal)]"><i class="fa-solid fa-droplet mr-2"></i>Fertigation started</p><p class="text-xs text-[var(--ink-dim)] mt-1">Automated dosing active for Block A–C.</p>', 'var(--biosensor-teal)');
  } else {
    badge.textContent = 'OFF';
    badge.classList.add('border-[var(--line)]','text-[var(--ink-dim)]');
    badge.classList.remove('bg-[var(--biosensor-teal)]/10','border-[var(--biosensor-teal)]/50','text-[var(--biosensor-teal)]');
    showToast('<p class="text-sm font-semibold">Fertigation stopped</p>');
  }
}

/* ---------------- STRESS VS MARKET CHART ---------------- */
let stressMarketChart = null;
function initStressMarketChart(){
  const ctx = document.getElementById('stressMarketChart');
  const weeks = Array.from({length:12}, (_,i)=>'W'+(i+1));
  const stress = [72,68,63,58,54,49,44,40,35,30,26,22];
  const value  = [40,44,48,53,58,63,69,75,81,87,93,99];
  stressMarketChart = new Chart(ctx, {
    type:'line',
    data:{
      labels:weeks,
      datasets:[
        { label:'Molecular Stress Index', data:stress, borderColor:'#FF3B30', backgroundColor:'rgba(255,59,48,0.08)', tension:.35, fill:true, pointRadius:2 },
        { label:'Market Value Index', data:value, borderColor:'#39FF88', backgroundColor:'rgba(57,255,136,0.08)', tension:.35, fill:true, pointRadius:2 }
      ]
    },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ labels:{ color:'#8DA294', font:{family:'JetBrains Mono', size:10} } } },
      scales:{
        x:{ ticks:{ color:'#8DA294', font:{family:'JetBrains Mono', size:10} }, grid:{ color:'#1E2A22' } },
        y:{ ticks:{ color:'#8DA294', font:{family:'JetBrains Mono', size:10} }, grid:{ color:'#1E2A22' } }
      }
    }
  });
}

/* ---------------- NODE MODALS ---------------- */
let biosensorChart = null;
function openNodeModal(node){
  if(node === 'biosensor'){
    openModal('biosensor-modal');
    if(!biosensorChart) initBiosensorChart();
  } else if(node === 'grader'){
    document.getElementById('fresh-amount').textContent = '—';
    document.getElementById('extract-amount').textContent = '—';
    document.getElementById('extract-uplift').textContent = '+0% value';
    openModal('grader-modal');
  } else if(node === 'extractor'){
    openModal('extractor-modal');
  }
}
function initBiosensorChart(){
  const ctx = document.getElementById('biosensorChart');
  const t = Array.from({length:20}, (_,i)=> i);
  const impedance = t.map(i => 40 + Math.sin(i/2)*6 + Math.random()*4);
  biosensorChart = new Chart(ctx, {
    type:'line',
    data:{ labels:t, datasets:[{ label:'Impedance (kΩ)', data:impedance, borderColor:'#2DD4C8', backgroundColor:'rgba(45,212,200,0.1)', tension:.4, fill:true, pointRadius:0 }] },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ labels:{ color:'#8DA294', font:{family:'JetBrains Mono', size:10} } } },
      scales:{
        x:{ ticks:{ display:false }, grid:{ color:'#1E2A22' } },
        y:{ ticks:{ color:'#8DA294', font:{family:'JetBrains Mono', size:10} }, grid:{ color:'#1E2A22' } }
      }
    }
  });
  setInterval(()=>{
    if(!biosensorChart) return;
    const d = biosensorChart.data.datasets[0].data;
    d.shift();
    d.push(40 + Math.sin(Date.now()/900)*6 + Math.random()*4);
    biosensorChart.update('none');
  }, 1200);
}

/* ---------------- SORTING SIM ---------------- */
function runSortingSim(){
  const btn = document.getElementById('run-sort-btn');
  const freshEl = document.getElementById('fresh-amount');
  const extractEl = document.getElementById('extract-amount');
  const upliftEl = document.getElementById('extract-uplift');
  btn.textContent = 'Sorting…';
  btn.disabled = true;
  freshEl.textContent = '0 kg';
  extractEl.textContent = '0 kg';

  let fresh = 0, extract = 0;
  const target = { fresh: 38, extract: 62 };
  const step = setInterval(()=>{
    fresh = Math.min(target.fresh, fresh + 4);
    extract = Math.min(target.extract, extract + 6);
    freshEl.textContent = fresh + ' kg';
    extractEl.textContent = extract + ' kg';
    if(fresh >= target.fresh && extract >= target.extract){
      clearInterval(step);
      upliftEl.textContent = '+500% value uplift';
      upliftEl.classList.add('text-[var(--capsaicin-gold)]');
      btn.textContent = 'Run Sorting Simulation';
      btn.disabled = false;
    }
  }, 140);
}

/* ---------------- ZERO-WASTE TOGGLES ---------------- */
const switches = { bioplastic:false, compost:false };
function toggleSwitch(name){
  switches[name] = !switches[name];
  const track = document.getElementById(name+'-toggle');
  const thumb = track.querySelector('.toggle-thumb');
  if(switches[name]){
    track.style.background = 'var(--pod-green)';
    thumb.style.transform = 'translateX(24px)';
    thumb.style.background = '#08130C';
  } else {
    track.style.background = 'var(--line)';
    thumb.style.transform = 'translateX(0)';
    thumb.style.background = 'var(--ink-dim)';
  }
}

/* ---------------- LEDGER FEED ---------------- */
const ledgerFeed = document.getElementById('ledger-feed');
const batchAdjectives = ['Certified','Verified','Audited'];
function pad(n){ return n.toString().padStart(2,'0'); }
function randomHash(){
  return '0x' + Array.from({length:8}, ()=> Math.floor(Math.random()*16).toString(16)).join('');
}
function addLedgerRow(){
  const now = new Date();
  const kg = (Math.random()*60+20).toFixed(1);
  const row = document.createElement('div');
  row.className = 'ledger-row flex items-center justify-between border border-[var(--line)] rounded-lg px-3 py-2';
  row.innerHTML = `
    <div class="flex items-center gap-2">
      <i class="fa-solid fa-cube text-[var(--pod-green)]"></i>
      <div>
        <p class="text-[var(--ink)]">${randomHash()} <span class="text-[var(--ink-dim)]">· Batch ${kg}kg</span></p>
        <p class="text-[10px] text-[var(--ink-dim)]">${batchAdjectives[Math.floor(Math.random()*batchAdjectives.length)]} · 0% chemical footprint</p>
      </div>
    </div>
    <span class="text-[10px] text-[var(--ink-dim)]">${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}</span>
  `;
  ledgerFeed.prepend(row);
  while(ledgerFeed.children.length > 12) ledgerFeed.removeChild(ledgerFeed.lastChild);
}
for(let i=0;i<5;i++) addLedgerRow();
setInterval(addLedgerRow, 4000);

/* ---------------- SMART CONTRACT PAYOUT ---------------- */
function executePayout(){
  const btn = document.getElementById('payout-btn');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-circle-notch spin-slow"></i> Processing on-chain…';
  setTimeout(()=>{
    btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Payout Sent';
    launchConfetti();
    showToast('<p class="text-sm font-semibold text-[var(--capsaicin-gold)]"><i class="fa-solid fa-wallet mr-2"></i>Payout complete</p><p class="text-xs text-[var(--ink-dim)] mt-1">Rp 18.450.000 sent to your wallet instantly.</p>', 'var(--capsaicin-gold)');
    addLedgerRow();
    setTimeout(()=>{
      btn.disabled = false;
      btn.innerHTML = '<i class="fa-solid fa-bolt"></i> Execute Smart Contract Payout';
    }, 3000);
  }, 1600);
}
function launchConfetti(){
  const colors = ['#39FF88','#F2A93B','#FF3B30','#2DD4C8'];
  for(let i=0;i<60;i++){
    const piece = document.createElement('div');
    const size = Math.random()*7+4;
    piece.className = 'confetti-piece';
    piece.style.left = Math.random()*100 + 'vw';
    piece.style.width = size+'px';
    piece.style.height = size+'px';
    piece.style.background = colors[Math.floor(Math.random()*colors.length)];
    piece.style.animationDuration = (Math.random()*1.6+1.8)+'s';
    document.body.appendChild(piece);
    setTimeout(()=> piece.remove(), 3600);
  }
}