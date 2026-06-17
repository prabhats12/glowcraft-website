/* GlowCraft Admin Dashboard - JavaScript */

let leads = [];
let filteredLeads = [];

function loadLeads() {
  leads = JSON.parse(localStorage.getItem('glowcraft_leads') || '[]');
  updateKPIs();
  renderCharts();
  renderTable();
}

function updateKPIs() {
  const today = new Date().toDateString();
  document.getElementById('kpi-total').textContent = leads.length;
  document.getElementById('kpi-enrolled').textContent = leads.filter(l => l.status === 'enrolled').length;
  document.getElementById('kpi-today').textContent = leads.filter(l => new Date(l.timestamp).toDateString() === today).length;
  document.getElementById('kpi-pending').textContent = leads.filter(l => l.status === 'new' || !l.status).length;
}

function renderCharts() {
  const courseCounts = {};
  leads.forEach(l => { if (l.course) courseCounts[l.course] = (courseCounts[l.course] || 0) + 1; });
  const maxC = Math.max(...Object.values(courseCounts), 1);
  const ce = document.getElementById('courseChart');
  if (ce) ce.innerHTML = Object.keys(courseCounts).length === 0
    ? '<div style="color:rgba(253,246,238,.2);font-size:.85rem;text-align:center;padding:20px">No data yet</div>'
    : Object.entries(courseCounts).sort((a,b)=>b[1]-a[1]).map(([c,n])=>
        `<div class="bar-row"><span class="bar-label">${c.length>16?c.slice(0,16)+'…':c}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round(n/maxC*100)}%"></div></div><span class="bar-count">${n}</span></div>`
      ).join('');

  const cityCounts = {};
  leads.forEach(l => { if (l.city) cityCounts[l.city] = (cityCounts[l.city] || 0) + 1; });
  const maxCity = Math.max(...Object.values(cityCounts), 1);
  const cye = document.getElementById('cityChart');
  if (cye) cye.innerHTML = Object.keys(cityCounts).length === 0
    ? '<div style="color:rgba(253,246,238,.2);font-size:.85rem;text-align:center;padding:20px">No data yet</div>'
    : Object.entries(cityCounts).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([c,n])=>
        `<div class="bar-row"><span class="bar-label">${c}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round(n/maxCity*100)}%"></div></div><span class="bar-count">${n}</span></div>`
      ).join('');
}

function renderTable() {
  const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const course = document.getElementById('filterCourse')?.value || '';
  const status = document.getElementById('filterStatus')?.value || '';
  filteredLeads = leads.filter(l => {
    const ms = !search || [l.name,l.phone,l.email,l.course,l.city,l.location].some(v => v && v.toLowerCase().includes(search));
    const mc = !course || l.course === course;
    const mst = !status || (l.status || 'new') === status;
    return ms && mc && mst;
  });
  const countEl = document.getElementById('tableCount');
  if (countEl) countEl.textContent = `${filteredLeads.length} record${filteredLeads.length !== 1 ? 's' : ''}`;

  const container = document.getElementById('tableContainer');
  if (!container) return;

  if (filteredLeads.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">${leads.length ? '🔍' : '📭'}</div><p>${leads.length ? 'No leads match your filter.' : 'No leads yet. Enquiries from the website appear here automatically.'}</p></div>`;
    return;
  }
  container.innerHTML = `
    <table>
      <thead><tr>
        <th>#</th><th>Name</th><th>Phone</th><th>Course</th><th>Location</th><th>Date</th><th>Status</th><th>Actions</th>
      </tr></thead>
      <tbody>
        ${filteredLeads.map((l, i) => `
          <tr>
            <td style="color:var(--muted)">${filteredLeads.length - i}</td>
            <td><strong style="color:var(--text)">${l.name || '—'}</strong><br><span style="font-size:.75rem;color:var(--muted)">${l.email || ''}</span></td>
            <td>${l.phone || '—'}</td>
            <td>${l.course || '—'}</td>
            <td style="font-size:.8rem">${l.location || l.city || '—'}</td>
            <td style="color:var(--muted);font-size:.8rem">${new Date(l.timestamp).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}<br>${new Date(l.timestamp).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</td>
            <td>
              <select class="filter-input" style="padding:5px 8px;font-size:.75rem" onchange="updateStatus(${l.id}, this.value)">
                <option value="new" ${(l.status||'new')==='new'?'selected':''}>New</option>
                <option value="contacted" ${l.status==='contacted'?'selected':''}>Contacted</option>
                <option value="enrolled" ${l.status==='enrolled'?'selected':''}>Enrolled</option>
                <option value="lost" ${l.status==='lost'?'selected':''}>Lost</option>
              </select>
            </td>
            <td>
              <button class="action-btn" onclick="viewLead(${l.id})">View</button>
              <button class="action-btn delete" onclick="deleteLead(${l.id})">Delete</button>
            </td>
          </tr>`).join('')}
      </tbody>
    </table>`;
}

function updateStatus(id, status) {
  const idx = leads.findIndex(l => l.id === id);
  if (idx !== -1) { leads[idx].status = status; localStorage.setItem('glowcraft_leads', JSON.stringify(leads)); updateKPIs(); }
}

function viewLead(id) {
  const l = leads.find(l => l.id === id);
  if (!l) return;
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-field"><label>Full Name</label><p>${l.name || '—'}</p></div>
    <div class="modal-field"><label>Phone</label><p>${l.phone || '—'}</p></div>
    <div class="modal-field"><label>Email</label><p>${l.email || '—'}</p></div>
    <div class="modal-field"><label>City / Location</label><p>${l.location || l.city || '—'}</p></div>
    <div class="modal-field"><label>Course</label><p>${l.course || '—'}</p></div>
    <div class="modal-field"><label>Qualification</label><p>${l.qualification || '—'}</p></div>
    <div class="modal-field"><label>Purpose</label><p>${l.purpose || '—'}</p></div>
    <div class="modal-field"><label>Status</label><p>${l.status || 'new'}</p></div>
    <div class="modal-field"><label>Submitted</label><p>${new Date(l.timestamp).toLocaleString('en-IN')}</p></div>`;
  document.getElementById('modal').classList.add('open');
}

function closeModal() { document.getElementById('modal').classList.remove('open'); }

function deleteLead(id) {
  if (!confirm('Delete this lead?')) return;
  leads = leads.filter(l => l.id !== id);
  localStorage.setItem('glowcraft_leads', JSON.stringify(leads));
  loadLeads();
}

function clearAllLeads() {
  if (!confirm('Clear ALL leads? This cannot be undone.')) return;
  localStorage.removeItem('glowcraft_leads');
  loadLeads();
}

function exportCSV() {
  if (leads.length === 0) { alert('No leads to export.'); return; }
  const headers = ['ID','Name','Phone','Email','City/Location','Course','Qualification','Purpose','Status','Date'];
  const rows = leads.map(l => [l.id,l.name,l.phone,l.email,l.location||l.city,l.course,l.qualification,l.purpose,l.status||'new',new Date(l.timestamp).toLocaleString('en-IN')]);
  const csv = [headers, ...rows].map(r => r.map(v => `"${v||''}"`).join(',')).join('\n');
  const a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
  a.download = `GlowCraft_Leads_${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
}

document.getElementById('searchInput')?.addEventListener('input', renderTable);
document.getElementById('modal')?.addEventListener('click', function(e) { if (e.target === this) closeModal(); });

// Auto-refresh
loadLeads();
setInterval(loadLeads, 5000);

// Seed demo data if empty
if (JSON.parse(localStorage.getItem('glowcraft_leads') || '[]').length === 0) {
  const demo = [
    {id:Date.now()-5000,name:'Priya Sharma',phone:'9876543210',email:'priya@gmail.com',location:'Delhi/NCR – Gurugram Sec-14',course:'Makeup Artistry',qualification:'12th class',purpose:'Job',timestamp:new Date(Date.now()-86400000*2).toISOString(),status:'contacted'},
    {id:Date.now()-4000,name:'Rohan Verma',phone:'9988776655',email:'rohan@gmail.com',location:'Mumbai – Borivali',course:'Hair Dressing & Technology',qualification:'Graduate',purpose:'Business',timestamp:new Date(Date.now()-86400000).toISOString(),status:'new'},
    {id:Date.now()-3000,name:'Ananya Gupta',phone:'9123456780',email:'ananya@gmail.com',location:'Bangalore – HSR Layout',course:'Aesthetics & Skin Care',qualification:'Graduate',purpose:'Job',timestamp:new Date(Date.now()-3600000*5).toISOString(),status:'enrolled'},
    {id:Date.now()-2000,name:'Simran Kaur',phone:'9911223344',email:'simran@gmail.com',location:'Chandigarh',course:'Nutrition Science',qualification:'Post Graduate',purpose:'Business',timestamp:new Date(Date.now()-3600000*2).toISOString(),status:'new'},
    {id:Date.now()-1000,name:'Meera Joshi',phone:'8877665544',email:'meera@gmail.com',location:'Pune – Shivaji Nagar',course:'Spa Therapies',qualification:'12th class',purpose:'Job',timestamp:new Date(Date.now()-1800000).toISOString(),status:'new'},
  ];
  localStorage.setItem('glowcraft_leads', JSON.stringify(demo));
  loadLeads();
}