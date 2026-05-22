// ========== PAGE NAVIGATION ==========
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + name);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === name);
  });
  // Close hamburger
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');

  // Trigger skill bars on skills page
  if (name === 'skills') {
    setTimeout(animateSkillBars, 300);
  }
}

// ========== HAMBURGER MENU ==========
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// ========== NAVBAR SCROLL ==========
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

// ========== TYPED TEXT ==========
const phrases = [
  'Network Engineer 🌐',
  'Teknik Jaringan Komputer 💻',
  'IT Enthusiast 🎨',
  'Problem Solving 🔧',
];
let phraseIdx = 0, charIdx = 0, isDeleting = false;
const typedEl = document.getElementById('typedText');

function type() {
  const current = phrases[phraseIdx];
  if (isDeleting) {
    charIdx--;
  } else {
    charIdx++;
  }
  typedEl.textContent = current.substring(0, charIdx);

  let speed = isDeleting ? 50 : 90;
  if (!isDeleting && charIdx === current.length) {
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    speed = 300;
  }
  setTimeout(type, speed);
}
setTimeout(type, 800);

// ========== SKILL BARS ANIMATION ==========
let skillsAnimated = false;
function animateSkillBars() {
  if (skillsAnimated) return;
  skillsAnimated = true;
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const target = bar.style.getPropertyValue('--w');
    bar.style.width = '0';
    setTimeout(() => {
      bar.style.width = target;
    }, 50);
  });
}

// ========== PORTFOLIO FILTER ==========
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const show = filter === 'all' || card.dataset.cat === filter;
      card.style.display = show ? '' : 'none';
      if (show) {
        card.style.animation = 'fadeUp .4s ease forwards';
      }
    });
  });
});

// ========== MODAL ==========
const modalData = {
  mikrotik: {
    title: 'Konfigurasi Jaringan MikroTik',
    tag: 'Networking',
    desc: 'Proyek ini meliputi setup lengkap router MikroTik untuk jaringan laboratorium komputer sekolah. Mencakup konfigurasi VLAN untuk segmentasi jaringan, DHCP server, NAT, dan firewall rules untuk keamanan jaringan. Proyek berhasil meningkatkan performa dan keamanan jaringan sekolah secara signifikan.',
    techs: ['MikroTik RouterOS', 'VLAN', 'DHCP', 'NAT', 'Firewall', 'Winbox']
  },
  cisco: {
    title: 'Simulasi Cisco Packet Tracer',
    tag: 'Networking',
    desc: 'Simulasi topologi jaringan skala enterprise menggunakan Cisco Packet Tracer. Proyek mencakup implementasi routing dinamis dengan protokol OSPF, konfigurasi VLAN pada switch layer 2 dan 3, inter-VLAN routing, serta troubleshooting konektivitas antar divisi.',
    techs: ['Cisco IOS', 'Packet Tracer', 'OSPF', 'VLAN', 'STP', 'ACL']
  },
  websekolah: {
    title: 'Website Profil Sekolah',
    tag: 'Web Development',
    desc: 'Website profil sekolah yang responsif dan modern dibangun dengan HTML5, CSS3, dan JavaScript vanilla. Dilengkapi dengan halaman berita, galeri foto, informasi akademik, dan formulir pendaftaran. Website dioptimasi untuk performa dan accessibility.',
    techs: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'SEO']
  },
  ecommerce: {
    title: 'E-Commerce Mini',
    tag: 'Web Development',
    desc: 'Aplikasi belanja online mini dengan fitur produk listing, filter kategori, keranjang belanja dinamis, dan simulasi halaman checkout. Desain menggunakan pendekatan mobile-first dengan animasi interaktif yang meningkatkan user experience.',
    techs: ['HTML', 'CSS', 'JavaScript', 'Local Storage', 'Flexbox', 'Grid']
  },
  uiux: {
    title: 'Desain Aplikasi Mobile Task Manager',
    tag: 'UI/UX Design',
    desc: 'Prototype high-fidelity aplikasi manajemen tugas sekolah menggunakan Figma. Mencakup user flow lengkap dari onboarding, dashboard tugas, pengingat deadline, hingga laporan progress. Desain berfokus pada kemudahan penggunaan dan aksesibilitas.',
    techs: ['Figma', 'Prototyping', 'User Research', 'Wireframing', 'UI Design']
  },
  security: {
    title: 'Network Security Lab',
    tag: 'Network Security',
    desc: 'Lab keamanan jaringan yang mencakup setup firewall berbasis Linux (iptables), konfigurasi VPN site-to-site menggunakan OpenVPN, analisis paket jaringan dengan Wireshark untuk mendeteksi anomali trafik, dan implementasi IDS sederhana.',
    techs: ['Linux', 'iptables', 'OpenVPN', 'Wireshark', 'Snort', 'Security Audit']
  }
};

function openModal(key) {
  const data = modalData[key];
  if (!data) return;
  document.getElementById('modalContent').innerHTML = `
    <span class="modal-tag">${data.tag}</span>
    <h2 class="modal-title">${data.title}</h2>
    <p class="modal-desc">${data.desc}</p>
    <div class="modal-techs">
      ${data.techs.map(t => `<span class="tech-badge">${t}</span>`).join('')}
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ========== CONTACT FORM ==========
function submitForm(e) {
  e.preventDefault();
  const form    = e.target;
  const success = document.getElementById('formSuccess');
  form.style.display = 'none';
  success.style.display = 'block';
  setTimeout(() => {
    form.reset();
    form.style.display = 'flex';
    success.style.display = 'none';
  }, 4000);
}

// ========== INIT ==========
showPage('home');