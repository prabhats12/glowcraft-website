/* ==============================================
   GlowCraft Institute — Main JavaScript
   VS Code Ready
============================================== */

/* ─── COURSE DATA ─── */
const CD = {
  makeup: {
    badge: '⭐ Most Popular', tag: 'Professional Programme', title: 'Makeup Artistry',
    img: 'https://images.pexels.com/photos/3373716/pexels-photo-3373716.jpeg?auto=compress&cs=tinysrgb&w=900',
    lead: 'Master the art of transformation — from bridal to editorial, film to fashion. Taught by Bollywood and international makeup artists.',
    meta: [{i:'⏱️',v:'3–12 Months',k:'Duration'},{i:'📚',v:'100+ Hrs',k:'Practicals'},{i:'🎓',v:'IAO Certified',k:'Certificate'},{i:'💰',v:'₹3–8L/yr',k:'Avg. Salary'}],
    modules: ['Foundation & Skin Preparation – undertones, primers & base products','Eye Makeup Mastery – smoky eyes, cut creases, liner & brow styling','Contouring & Highlighting – chiseling, strobing & colour correction','Bridal Makeup – HD, airbrush, South Indian & Punjabi bridal looks','Editorial & Fashion – magazine, avant-garde, fantasy & runway','Film & TV Makeup – theatrical, age makeup, prosthetics & SFX','Hair & Makeup Coordination – updos, braids & blowouts for shoots','Client Consultation & Salon Management'],
    careers: ['Bridal Makeup Artist','Film & TV Makeup Artist','Editorial Artist','Freelance MUA','Brand Educator','Salon Owner','YouTube Creator']
  },
  skin: {
    badge: '🌿 Science-Based', tag: 'Professional Programme', title: 'Aesthetics & Skin Care',
    img: 'https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=900',
    lead: 'Science-driven aesthetics training from dermatology basics to advanced procedures. Ideal for skin clinic careers and entrepreneurs.',
    meta: [{i:'⏱️',v:'6–12 Months',k:'Duration'},{i:'📚',v:'120+ Hrs',k:'Practicals'},{i:'🎓',v:'IAO Certified',k:'Certificate'},{i:'💰',v:'₹3–10L/yr',k:'Avg. Salary'}],
    modules: ['Skin Science & Anatomy – histology, skin types & Fitzpatrick scale','Facial Protocols – cleansing, extraction, massage & mask techniques','Advanced Chemical Peels – AHA, BHA, TCA & enzyme peels','Microdermabrasion & Dermaplaning','Laser & Light Therapy – IPL, LED, RF & HIFU basics','Acne, Pigmentation & Anti-Ageing Protocols','Waxing & Hair Removal – hot wax, sugar, threading','Skin Clinic Management & Client Care'],
    careers: ['Aesthetic Therapist','Skin Care Specialist','Dermatology Assistant','Skin Clinic Owner','Product Educator','Brand Trainer']
  },
  hair: {
    badge: '🔥 High Demand', tag: 'Professional Programme', title: 'Hair Dressing & Technology',
    img: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=900',
    lead: 'Comprehensive hair training from basics to advanced colouring. For aspiring stylists, salon professionals and entrepreneurs.',
    meta: [{i:'⏱️',v:'3–18 Months',k:'Duration'},{i:'📚',v:'150+ Hrs',k:'Practicals'},{i:'🎓',v:'IAO + NSDC',k:'Certificate'},{i:'💰',v:'₹2.5–7L/yr',k:'Avg. Salary'}],
    modules: ['Trichology – hair science, types, disorders & scalp analysis','Cutting Techniques – blunt, layers, graduation, razor & freehand','Colour Theory – chemistry, colour wheel, bleaching & lifting','Global Colouring – highlights, balayage, ombre & foiling','Chemical Services – perming, straightening & keratin smoothening','Styling & Blow-Drying – roller sets, flat iron & editorial styles','Bridal Updos & Special Occasion Styling','Salon Operations & Business Development'],
    careers: ['Senior Stylist','Colourist Specialist','Salon Manager','Freelance Artist','Runway Stylist','Brand Educator','Salon Entrepreneur']
  },
  nutrition: {
    badge: '🥗 Healthcare Adjacent', tag: 'Professional Programme', title: 'Nutrition Science',
    img: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=900',
    lead: 'Comprehensive nutrition & dietetics programme combining food science, clinical nutrition and wellness coaching.',
    meta: [{i:'⏱️',v:'6–24 Months',k:'Duration'},{i:'📚',v:'100+ Hrs',k:'Theory'},{i:'🎓',v:'IAO + NSDC',k:'Certificate'},{i:'💰',v:'₹3–12L/yr',k:'Avg. Salary'}],
    modules: ['Fundamentals – macros, micros, water & energy balance','Human Physiology & Biochemistry for Nutritionists','Clinical Nutrition – diabetes, PCOS, thyroid diet planning','Sports & Performance Nutrition','Weight Management & Obesity Counselling','Maternal & Child Nutrition','Food Science, Safety & Technology','Wellness Coaching, Consultation Skills & Practice Setup'],
    careers: ['Clinical Dietitian','Sports Nutritionist','Wellness Coach','Hospital Dietitian','Research Associate','Nutrition Entrepreneur']
  },
  spa: {
    badge: '🧖 Luxury Sector', tag: 'Wellness Programme', title: 'Spa Therapies',
    img: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=900',
    lead: 'World-class spa therapist training covering international massage modalities, Ayurveda and luxury spa operations. Gateway to 5-star careers.',
    meta: [{i:'⏱️',v:'3–12 Months',k:'Duration'},{i:'📚',v:'130+ Hrs',k:'Practicals'},{i:'🎓',v:'IAO Certified',k:'Certificate'},{i:'💰',v:'₹2.5–8L/yr',k:'Avg. Salary'}],
    modules: ['Anatomy & Physiology for Therapists – muscles, bones, contraindications','Swedish Massage – effleurage, petrissage, tapotement & full protocol','Deep Tissue & Sports Massage','Aromatherapy – essential oil blending & therapeutic applications','Hot Stone Therapy & Body Wraps','Ayurvedic Treatments – Abhyanga, Shirodhara & Panchakarma basics','Reflexology & Foot Care','Spa Operations, Etiquette & Guest Experience Management'],
    careers: ['Spa Therapist','Wellness Coach','Resort Therapist','Ayurvedic Practitioner','Spa Manager','Cruise Ship Therapist','Own Spa Studio']
  },
  esthio: {
    badge: '🌿 Comprehensive', tag: 'Professional Programme', title: 'Esthiology / Cosmetology',
    img: 'https://images.pexels.com/photos/3997386/pexels-photo-3997386.jpeg?auto=compress&cs=tinysrgb&w=900',
    lead: 'Complete cosmetology science covering skin, hair, nails and wellness management. The most comprehensive beauty programme offered.',
    meta: [{i:'⏱️',v:'12–24 Months',k:'Duration'},{i:'📚',v:'200+ Hrs',k:'Practicals'},{i:'🎓',v:'IAO + UGC',k:'Certificate'},{i:'💰',v:'₹3–9L/yr',k:'Avg. Salary'}],
    modules: ['Complete Skin Science & Facial Protocols','Hair Science, Cutting & Colouring Techniques','Makeup Artistry Fundamentals','Nail Artistry – manicure, pedicure & extensions','Spa & Body Treatments','Waxing, Threading & Hair Removal','Salon & Beauty Business Management','Customer Service & Professional Soft Skills'],
    careers: ['Salon Manager','Beauty Centre Owner','Brand Representative','Beauty Instructor','Wellness Manager','Hotel Spa Director']
  },
  nail: {
    badge: '💅 Fast Growing', tag: 'Artistry Programme', title: 'Nail Artistry',
    img: 'https://images.pexels.com/photos/3997386/pexels-photo-3997386.jpeg?auto=compress&cs=tinysrgb&w=900',
    lead: 'From classic manicures to 3D nail art, gel systems and nail extensions. Become a complete nail artisan with a strong portfolio.',
    meta: [{i:'⏱️',v:'1–6 Months',k:'Duration'},{i:'📚',v:'80+ Hrs',k:'Practicals'},{i:'🎓',v:'IAO Certified',k:'Certificate'},{i:'💰',v:'₹1.5–5L/yr',k:'Avg. Salary'}],
    modules: ['Nail Anatomy, Diseases & Contraindications','Classic Manicure & Pedicure Protocols','Gel Polish – curing, layering & removal','Acrylic Nail Extensions – tips, forms & rebalancing','Poly Gel & Hard Gel Extensions','Nail Art – freehand, stamping, foil & chrome','3D Nail Art – flowers, charms & encapsulation','Nail Studio Business Setup & Pricing'],
    careers: ['Nail Technician','Nail Artist','Salon Specialist','Freelance Artist','Nail Studio Owner','Brand Educator']
  },
  faculty: {
    badge: '🎓 Advanced', tag: 'Faculty Programme', title: 'Faculty Development Program',
    img: 'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=900',
    lead: 'Advanced educator training for beauty professionals who want to become trainers, instructors or institute owners.',
    meta: [{i:'⏱️',v:'3–6 Months',k:'Duration'},{i:'📚',v:'80+ Hrs',k:'Training'},{i:'🎓',v:'IAO Certified',k:'Certificate'},{i:'💰',v:'₹4–12L/yr',k:'Avg. Salary'}],
    modules: ['Advanced Beauty Theory & Science','Pedagogy & Teaching Methodology','Curriculum Design & Lesson Planning','Practical Demonstration Techniques','Student Assessment & Evaluation','Institute Management & Operations','Marketing for Beauty Businesses','TOT (Training of Trainers) Certification'],
    careers: ['Beauty Trainer','Institute Director','Curriculum Developer','Brand Educator','International Instructor','Own Institute']
  },
  diabetes: {
    badge: '💊 Clinical', tag: 'Online Programme', title: 'Diabetes Educator Programme',
    img: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=900',
    lead: 'Certified diabetes counsellor training with clinical case studies. Flexible online learning for working professionals.',
    meta: [{i:'⏱️',v:'3–6 Months',k:'Duration'},{i:'📚',v:'Online',k:'Mode'},{i:'🎓',v:'Certified',k:'Certificate'},{i:'💰',v:'₹3–8L/yr',k:'Avg. Salary'}],
    modules: ['Pathophysiology of Diabetes','Insulin & Medication Management','Medical Nutrition Therapy for Diabetes','Blood Sugar Monitoring & Technology','Patient Education Techniques','Lifestyle Intervention Strategies','Complication Prevention & Management','Clinical Case Studies & Practicals'],
    careers: ['Diabetes Educator','Clinical Nutritionist','Hospital Wellness Counsellor','Corporate Health Coach','Private Practice']
  },
  nutgyn: {
    badge: '🌐 Online', tag: 'Online Programme', title: 'Nutritional Gynecology Course',
    img: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=900',
    lead: "Women's health nutrition focusing on hormonal balance, PCOS, reproductive wellness and menopause management.",
    meta: [{i:'⏱️',v:'2–4 Months',k:'Duration'},{i:'📚',v:'Online',k:'Mode'},{i:'🎓',v:'Certified',k:'Certificate'},{i:'💰',v:'₹3–10L/yr',k:'Avg. Salary'}],
    modules: ["Women's Hormonal Health & Nutrition","PCOS & Insulin Resistance Management","Prenatal & Postnatal Nutrition","Thyroid & Adrenal Health","Menopause Nutrition & Bone Health","Fertility Nutrition & Lifestyle","Female Athlete Nutrition","Counselling Skills for Women's Health"],
    careers: ["Women's Health Nutritionist",'Fertility Coach','Hospital Dietitian','Wellness Consultant','Private Practice']
  },
  digital: {
    badge: '📱 Online', tag: 'Online Programme', title: 'Diploma in Digital Marketing',
    img: 'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=900',
    lead: 'Comprehensive digital marketing for beauty and wellness brands. Grow your salon, clinic or personal brand online.',
    meta: [{i:'⏱️',v:'3–4 Months',k:'Duration'},{i:'📚',v:'Online',k:'Mode'},{i:'🎓',v:'Certified',k:'Certificate'},{i:'💰',v:'₹2.5–7L/yr',k:'Avg. Salary'}],
    modules: ['Social Media Marketing – Instagram, Facebook & YouTube','SEO & Google My Business for Salons','Paid Advertising – Meta Ads & Google Ads','Content Creation & Photography for Beauty','Influencer Marketing & Collaborations','Email Marketing & CRM Tools','E-commerce for Beauty Products','Analytics & Performance Tracking'],
    careers: ['Digital Marketing Manager','Beauty Brand Manager','Social Media Manager','Freelance Marketer','Salon Business Owner']
  }
};

/* ─── OPEN COURSE MODAL ─── */
function openCourse(k) {
  const c = CD[k];
  if (!c) return;
  document.getElementById('cmodBody').innerHTML = `
    <div class="cmod-hero">
      <img src="${c.img}" alt="${c.title}">
      <div class="cmod-hero-ov"></div>
      <div class="cmod-badge">${c.badge}</div>
    </div>
    <div class="cmod-body">
      <span class="cmod-stag">${c.tag}</span>
      <div class="cmod-h">${c.title}</div>
      <p class="cmod-lead">${c.lead}</p>
      <div class="cmod-meta">
        ${c.meta.map(m => `<div class="cmm"><span class="cmm-icon">${m.i}</span><div class="cmm-val">${m.v}</div><div class="cmm-key">${m.k}</div></div>`).join('')}
      </div>
      <span class="cmod-sec">Course Curriculum</span>
      <div class="cmod-modules">
        ${c.modules.map((m, i) => `<div class="cmod-mod"><span class="mn">0${i+1}</span>${m}</div>`).join('')}
      </div>
      <span class="cmod-sec">Career Opportunities</span>
      <div class="cmod-careers">
        ${c.careers.map(x => `<span class="cmod-career">→ ${x}</span>`).join('')}
      </div>
      <button class="cmod-enroll" onclick="closeCourse(); document.getElementById('enquiry').scrollIntoView({behavior:'smooth'})">
        ✦ Book Free Demo for ${c.title}
      </button>
    </div>`;
  document.getElementById('courseModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCourse() {
  document.getElementById('courseModal').classList.remove('open');
  document.body.style.overflow = '';
}

function closeCourseOut(e) {
  if (e.target === document.getElementById('courseModal')) closeCourse();
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeCourse();
});

/* ─── PLACEMENT TABS ─── */
function showBrands(btn, id) {
  document.querySelectorAll('.ptab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.brand-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('bp-' + id).classList.add('active');
}

/* ─── LOCATIONS DATA ─── */
const locs = [
  {state:'delhi', name:'Dwarka', city:'Delhi/NCR'},
  {state:'delhi', name:'Faridabad', city:'Delhi/NCR'},
  {state:'delhi', name:'Ghaziabad – GT Road', city:'Delhi/NCR'},
  {state:'delhi', name:'Ghaziabad – Vaishali', city:'Delhi/NCR'},
  {state:'delhi', name:'Greater Noida', city:'Delhi/NCR'},
  {state:'delhi', name:'Gurugram Sec-14', city:'Delhi/NCR'},
  {state:'delhi', name:'Gurugram Sec-49', city:'Delhi/NCR'},
  {state:'delhi', name:'Janakpuri', city:'Delhi/NCR'},
  {state:'delhi', name:'Kalkaji', city:'Delhi/NCR'},
  {state:'delhi', name:'Lajpat Nagar', city:'Delhi/NCR'},
  {state:'delhi', name:'Malviya Nagar', city:'Delhi/NCR'},
  {state:'delhi', name:'Noida', city:'Delhi/NCR'},
  {state:'delhi', name:'Pitampura', city:'Delhi/NCR'},
  {state:'mh', name:'Mumbai – Borivali', city:'Maharashtra'},
  {state:'mh', name:'Mumbai – Kalyan', city:'Maharashtra'},
  {state:'mh', name:'Mumbai – Vashi (Navi Mumbai)', city:'Maharashtra'},
  {state:'mh', name:'Mumbai – Panvel', city:'Maharashtra'},
  {state:'mh', name:'Pune – Shivaji Nagar', city:'Maharashtra'},
  {state:'mh', name:'Pune – Akurdi', city:'Maharashtra'},
  {state:'mh', name:'Nashik', city:'Maharashtra'},
  {state:'mh', name:'Aurangabad', city:'Maharashtra'},
  {state:'ka', name:'Bangalore – HSR Layout', city:'Karnataka'},
  {state:'ka', name:'Bangalore – Jayanagar', city:'Karnataka'},
  {state:'ka', name:'Bangalore – Old Airport Road', city:'Karnataka'},
  {state:'ka', name:'Bangalore – Rajaji Nagar', city:'Karnataka'},
  {state:'ka', name:'Bangalore – RR Nagar', city:'Karnataka'},
  {state:'tn', name:'Chennai – Adyar', city:'Tamil Nadu'},
  {state:'tn', name:'Chennai – Anna Nagar', city:'Tamil Nadu'},
  {state:'tn', name:'Chennai – Chromepet', city:'Tamil Nadu'},
  {state:'tn', name:'Coimbatore', city:'Tamil Nadu'},
  {state:'tn', name:'Madurai', city:'Tamil Nadu'},
  {state:'up', name:'Lucknow – Hazratganj', city:'Uttar Pradesh'},
  {state:'up', name:'Lucknow – Indira Nagar', city:'Uttar Pradesh'},
  {state:'up', name:'Lucknow – Alambagh', city:'Uttar Pradesh'},
  {state:'up', name:'Kanpur – Kidwai Nagar', city:'Uttar Pradesh'},
  {state:'up', name:'Varanasi', city:'Uttar Pradesh'},
  {state:'up', name:'Agra', city:'Uttar Pradesh'},
  {state:'up', name:'Allahabad / Prayagraj', city:'Uttar Pradesh'},
  {state:'other', name:'Hyderabad – Gachibowli', city:'Telangana'},
  {state:'other', name:'Hyderabad – Kukatpally', city:'Telangana'},
  {state:'other', name:'Hyderabad – Dilsukhnagar', city:'Telangana'},
  {state:'other', name:'Kochi', city:'Kerala'},
  {state:'other', name:'Kochi – Times Square', city:'Kerala'},
  {state:'other', name:'Calicut', city:'Kerala'},
  {state:'other', name:'Trivandrum', city:'Kerala'},
  {state:'other', name:'Chandigarh', city:'Punjab'},
  {state:'other', name:'Jaipur – C-Scheme', city:'Rajasthan'},
  {state:'other', name:'Jaipur – Gopalpura', city:'Rajasthan'},
  {state:'other', name:'Patna – Kankarbagh', city:'Bihar'},
  {state:'other', name:'Bhopal', city:'Madhya Pradesh'},
  {state:'other', name:'Indore', city:'Madhya Pradesh'},
  {state:'other', name:'Ahmedabad – Navrangpura', city:'Gujarat'},
  {state:'other', name:'Surat', city:'Gujarat'},
  {state:'other', name:'Dehradun', city:'Uttarakhand'},
  {state:'other', name:'Ranchi', city:'Jharkhand'},
];

let curState = 'all';

function renderLocs() {
  const q = document.getElementById('locSearch').value.toLowerCase();
  const filtered = locs.filter(l =>
    (curState === 'all' || l.state === curState) &&
    (l.name.toLowerCase().includes(q) || l.city.toLowerCase().includes(q))
  );
  const list = document.getElementById('locList');
  if (!list) return;
  list.innerHTML = filtered.length
    ? filtered.map(l => `
        <div class="loc-item">
          <div class="loc-icon">📍</div>
          <div>
            <div class="loc-name">${l.name}</div>
            <div class="loc-city">${l.city}</div>
          </div>
        </div>`).join('')
    : '<div style="padding:20px; color:var(--muted); font-size:.82rem; text-align:center">No institutes found in this area</div>';

  // Render animated map dots
  const md = document.getElementById('mapDots');
  if (md) {
    md.innerHTML = '';
    filtered.slice(0, 12).forEach(function(_, i) {
      const d = document.createElement('div');
      d.className = 'map-dot';
      d.style.cssText = `left:${15 + Math.random() * 70}%; top:${15 + Math.random() * 70}%; animation-delay:${i * 0.25}s`;
      md.appendChild(d);
    });
  }
}

function filterState(btn, state) {
  document.querySelectorAll('.lst').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  curState = state;
  renderLocs();
}

function filterLocations() {
  renderLocs();
}

/* ─── STUDENT LOGIN TABS ─── */
function switchLoginTab(btn, tab) {
  document.querySelectorAll('.lc-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
}

function handleLogin() {
  showToast('Demo mode — Student portal coming soon! 🎓');
}

/* ─── CUSTOM CURSOR ─── */
var cur = document.getElementById('cur');
var ring = document.getElementById('cur-ring');

if (cur && ring) {
  document.addEventListener('mousemove', function(e) {
    cur.style.left = e.clientX + 'px';
    cur.style.top  = e.clientY + 'px';
    setTimeout(function() {
      ring.style.left = e.clientX + 'px';
      ring.style.top  = e.clientY + 'px';
    }, 60);
  });

  document.querySelectorAll('a, button, .course-3d-card, .blog-card, .brand-card, .why-card, .tcard, .online-card, .job-card').forEach(function(el) {
    el.addEventListener('mouseenter', function() {
      cur.style.width  = '18px';
      cur.style.height = '18px';
      ring.style.width  = '50px';
      ring.style.height = '50px';
    });
    el.addEventListener('mouseleave', function() {
      cur.style.width  = '10px';
      cur.style.height = '10px';
      ring.style.width  = '32px';
      ring.style.height = '32px';
    });
  });
}

/* ─── PRELOADER ─── */
window.addEventListener('load', function() {
  setTimeout(function() {
    var pre = document.getElementById('preloader');
    if (pre) pre.classList.add('out');
  }, 2400);
});

/* ─── NAV SCROLL ─── */
var lastScrollY = 0;
window.addEventListener('scroll', function() {
  var y = window.scrollY;
  var nav = document.getElementById('mainnav');
  var tb  = document.getElementById('topbar');
  if (nav) nav.classList.toggle('scrolled', y > 80);
  if (tb)  tb.classList.toggle('hidden', y > lastScrollY && y > 120);
  lastScrollY = y;
});

/* ─── MOBILE MENU ─── */
function toggleMob() {
  var m = document.getElementById('mobMenu');
  if (m) m.classList.toggle('show');
}

/* ─── SCROLL REVEAL ─── */
var revealObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (e.isIntersecting) e.target.classList.add('on');
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal, .reveal-left').forEach(function(el) {
  revealObserver.observe(el);
});

/* ─── COUNTER ANIMATION ─── */
var counterObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(en) {
    if (!en.isIntersecting) return;
    var el = en.target;
    var target = parseInt(el.dataset.c, 10);
    var count = 0;
    var timer = setInterval(function() {
      count += target / 80;
      if (count >= target) {
        el.textContent = target + '+';
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(count) + '+';
      }
    }, 16);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-c]').forEach(function(el) {
  counterObserver.observe(el);
});

/* ─── ENQUIRY FORM ─── */
var enquiryForm = document.getElementById('enquiryForm');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', function(e) {
    e.preventDefault();
    var lead = {
      id:            Date.now(),
      name:          document.getElementById('eq-name').value,
      phone:         document.getElementById('eq-phone').value,
      email:         document.getElementById('eq-email').value,
      course:        document.getElementById('eq-course').value,
      location:      document.getElementById('eq-location').value,
      qualification: document.getElementById('eq-qual').value,
      purpose:       document.getElementById('eq-purpose').value,
      timestamp:     new Date().toISOString(),
      status:        'new'
    };
    var leads = JSON.parse(localStorage.getItem('glowcraft_leads') || '[]');
    leads.unshift(lead);
    localStorage.setItem('glowcraft_leads', JSON.stringify(leads));
    this.style.display = 'none';
    var success = document.getElementById('enqSuccess');
    if (success) success.style.display = 'block';
    showToast(lead.name + ' just booked a demo for ' + lead.course + '! 🎉');
  });
}

/* ─── TOAST ─── */
function showToast(msg) {
  var toast = document.getElementById('toast');
  var toastMsg = document.getElementById('toast-msg');
  if (!toast || !toastMsg) return;
  toastMsg.textContent = msg;
  toast.classList.add('show');
  setTimeout(function() { toast.classList.remove('show'); }, 4500);
}

function toast(msg) { showToast(msg); }

/* ─── FAKE NOTIFICATIONS ─── */
var fakeNotifs = [
  'Ananya from Mumbai booked Skin Aesthetics ✨',
  'Rohan from Bangalore booked Hair Dressing 💇',
  'Simran from Delhi enquired about Makeup Artistry 💄',
  'Pooja from Jaipur booked Nail Artistry 💅',
  'Riya from Hyderabad is interested in Spa Therapies 🧖',
  'Arun from Chennai asked about Nutrition Programme 🥗'
];
var fi = 0;
setTimeout(function() {
  setInterval(function() {
    showToast(fakeNotifs[fi++ % fakeNotifs.length]);
  }, 9000);
}, 7000);

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', function() {
  renderLocs();
});
