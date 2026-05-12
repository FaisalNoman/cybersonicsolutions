/**
 * CyberSonic Solutions — Main JS
 * Stripe design system
 */

// Prevent FOUC
(function () {
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
  }
})();

document.addEventListener('DOMContentLoaded', () => { initApp(); });

function getRootPath() {
  return window.location.pathname.includes('/services/') ? '../' : './';
}

async function initApp() {
  const rootPath = getRootPath();

  await injectHeader(rootPath);
  await injectFooter(rootPath);

  const page = (window.location.pathname.split('/').pop() || 'index.html');

  if (page === 'index.html' || page === '')      await renderHomePage(rootPath);
  else if (page === 'services.html')             await renderServicesPage(rootPath);
  else if (page === 'portfolio.html')            await renderPortfolioPage(rootPath);
  else if (page === 'blog.html')                 await renderBlogPage(rootPath);
  else if (page === 'blog-detail.html')          await renderBlogDetail(rootPath);
  else if (page === 'contact.html')              await renderContactPage(rootPath);

  setupThemeToggle();
  setupMobileMenu();
  setupContactForm();
  setupDropdownLinks();
  setupScrollReveal();
  setupNavScroll();
  setupScrollProgress();
  setActiveNavLink(rootPath);
}

/* ── Theme toggle ─────────────────────────────────────────────── */
function setupThemeToggle() {
  const btn = document.createElement('button');
  btn.className = 'theme-toggle';
  btn.id = 'theme-toggle';
  btn.setAttribute('aria-label', 'Toggle dark mode');
  btn.innerHTML = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
  document.body.appendChild(btn);

  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const dark = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    btn.innerHTML = dark ? '☀️' : '🌙';
  });
}

/* ── Data ─────────────────────────────────────────────────────── */
async function fetchData(rootPath = './') {
  try {
    const res = await fetch(`${rootPath}assets/data/content.json`);
    return await res.json();
  } catch (e) {
    console.error('Content fetch failed:', e);
    return null;
  }
}

/* ── Header ───────────────────────────────────────────────────── */
async function injectHeader(rootPath) {
  const header = document.createElement('header');
  header.className = 'sticky-header';
  header.innerHTML = `
    <div class="container header-wrapper">
      <div class="logo">
        <a href="${rootPath}index.html">
          <strong>CyberSonic</strong><span>Solutions</span>
        </a>
      </div>

      <ul class="nav-links" id="nav-links">
        <li><a href="${rootPath}index.html">Home</a></li>
        <li><a href="${rootPath}about.html">About</a></li>
        <li class="dropdown">
          <a href="${rootPath}services.html">
            Services
            <svg class="nav-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
          <ul class="dropdown-menu">
            <li><a href="${rootPath}services/custom-software.html">Custom Software</a></li>
            <li><a href="${rootPath}services/odoo-erp.html">Odoo ERP</a></li>
            <li><a href="${rootPath}services/web-ui-ux.html">Web &amp; UI/UX</a></li>
            <li><a href="${rootPath}services/mobile-apps.html">Mobile Apps</a></li>
            <li><a href="${rootPath}services/cloud-devops.html">Cloud &amp; DevOps</a></li>
            <li><a href="${rootPath}services/digital-marketing.html">Digital Marketing</a></li>
          </ul>
        </li>
        <li><a href="${rootPath}solutions.html">Solutions</a></li>
        <li><a href="${rootPath}portfolio.html">Portfolio</a></li>
        <li><a href="${rootPath}blog.html">Blog</a></li>

        <li class="nav-cta">
          <a href="${rootPath}contact.html" class="btn btn-ghost btn-sm">Contact</a>
          <a href="${rootPath}contact.html" class="btn btn-primary btn-sm">Book a Call →</a>
        </li>
      </ul>

      <div class="mobile-menu-toggle" id="mobile-toggle" aria-label="Toggle menu" role="button" tabindex="0">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  document.body.prepend(header);
}

/* ── Footer ───────────────────────────────────────────────────── */
async function injectFooter(rootPath) {
  const data = await fetchData(rootPath);
  const co = data?.company || {};

  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <h3>CyberSonic<span class="logo-accent">Solutions</span></h3>
          <p>${co.tagline || 'End-to-end software solutions designed for growth, efficiency, and innovation.'}</p>
          <div class="social-links">
            <a href="${co.socials?.linkedin || '#'}" class="social-icon" aria-label="LinkedIn">in</a>
            <a href="${co.socials?.twitter  || '#'}" class="social-icon" aria-label="Twitter">𝕏</a>
            <a href="${co.socials?.github   || '#'}" class="social-icon" aria-label="GitHub">gh</a>
          </div>
        </div>

        <div class="footer-col">
          <h4>Company</h4>
          <div class="footer-links">
            <a href="${rootPath}about.html">About Us</a>
            <a href="${rootPath}portfolio.html">Portfolio</a>
            <a href="${rootPath}blog.html">Blog</a>
            <a href="${rootPath}contact.html">Contact</a>
          </div>
        </div>

        <div class="footer-col">
          <h4>Services</h4>
          <div class="footer-links">
            <a href="${rootPath}services/custom-software.html">Custom Software</a>
            <a href="${rootPath}services/odoo-erp.html">Odoo ERP</a>
            <a href="${rootPath}services/web-ui-ux.html">Web &amp; UI/UX</a>
            <a href="${rootPath}services/mobile-apps.html">Mobile Apps</a>
            <a href="${rootPath}services/cloud-devops.html">Cloud &amp; DevOps</a>
            <a href="${rootPath}services/digital-marketing.html">Digital Marketing</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© ${new Date().getFullYear()} CyberSonic Solutions. All rights reserved.</p>
        <div style="display:flex;gap:20px;">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(footer);
}

/* ── Mobile menu ──────────────────────────────────────────────── */
function setupMobileMenu() {
  const toggle = document.getElementById('mobile-toggle');
  const nav    = document.getElementById('nav-links');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    toggle.classList.toggle('open');
  });

  // Close when clicking a non-dropdown link
  nav.querySelectorAll('a').forEach(link => {
    if (!link.closest('.dropdown') || !link.parentElement.classList.contains('dropdown')) {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        toggle.classList.remove('open');
      });
    }
  });
}

/* ── Dropdown (mobile tap-to-open) ───────────────────────────── */
function setupDropdownLinks() {
  const dropdownToggle = document.querySelector('.dropdown > a');
  if (!dropdownToggle) return;

  dropdownToggle.addEventListener('click', e => {
    if (window.innerWidth < 1024) {
      e.preventDefault();
      dropdownToggle.parentElement.classList.toggle('mobile-open');
    }
  });
}

/* ── Active nav link ──────────────────────────────────────────── */
function setActiveNavLink(rootPath) {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links > li > a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href.endsWith(page) || (page === 'index.html' && href.endsWith('index.html'))) {
      a.closest('li')?.classList.add('active');
    }
  });
}

/* ── Scroll reveal (Intersection Observer) ────────────────────── */
function setupScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => observer.observe(el));
}

/* ── Nav: elevated state on scroll ───────────────────────────── */
function setupNavScroll() {
  const header = document.querySelector('.sticky-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── Scroll progress bar ──────────────────────────────────────── */
function setupScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  document.body.appendChild(bar);
  window.addEventListener('scroll', () => {
    const scrolled = document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrolled / max : 0})`;
  }, { passive: true });
}

/* ── Contact form ─────────────────────────────────────────────── */
function setupContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;

    await new Promise(r => setTimeout(r, 1000));
    alert('Thank you! We\'ll be in touch shortly.');
    btn.textContent = orig;
    btn.disabled = false;
    form.reset();
  });
}

/* ── Page renderers ───────────────────────────────────────────── */
async function renderHomePage(rootPath) {
  const data = await fetchData(rootPath);
  if (!data) return;

  const servicesGrid = document.querySelector('#services-grid');
  if (servicesGrid && data.services) {
    servicesGrid.innerHTML = data.services.slice(0, 3).map((s, i) => `
      <div class="feature-card reveal reveal-delay-${i + 1}">
        <div class="feature-icon">${serviceIcon(s.icon)}</div>
        <h3>${s.title}</h3>
        <p>${s.description}</p>
        <a href="${rootPath}${s.link}" class="btn btn-ghost btn-sm">Learn more →</a>
      </div>
    `).join('');
    setupScrollReveal();
  }

  const testimonialGrid = document.querySelector('#testimonial-grid');
  if (testimonialGrid && data.testimonials) {
    testimonialGrid.innerHTML = data.testimonials.map(t => `
      <div class="testimonial-card reveal">
        <div class="stars">${'★'.repeat(5)}</div>
        <p class="testimonial-quote">${t.quote}</p>
        <div class="testimonial-author">
          <div class="testimonial-avatar">${t.name.charAt(0)}</div>
          <div>
            <div class="testimonial-name">${t.name}</div>
            <div class="testimonial-role">${t.role}</div>
          </div>
        </div>
      </div>
    `).join('');
    setupScrollReveal();
  }
}

async function renderServicesPage(rootPath) {
  const data = await fetchData(rootPath);
  if (!data) return;

  const grid = document.querySelector('#services-grid');
  if (grid && data.services) {
    grid.innerHTML = data.services.map((s, i) => `
      <div class="feature-card reveal reveal-delay-${(i % 3) + 1}">
        <div class="feature-icon">${serviceIcon(s.icon)}</div>
        <h3>${s.title}</h3>
        <p>${s.description}</p>
        <a href="${rootPath}${s.link}" class="btn btn-primary btn-sm">View Service →</a>
      </div>
    `).join('');
    setupScrollReveal();
  }
}

async function renderPortfolioPage(rootPath) {
  const data = await fetchData(rootPath);
  if (!data) return;

  const grid = document.querySelector('#portfolio-grid');
  if (grid && data.caseStudies) {
    grid.innerHTML = data.caseStudies.map(p => `
      <div class="card portfolio-card reveal">
        <img src="${p.image}" alt="${p.title}">
        <div class="portfolio-card-body">
          <span class="badge badge-accent mb-8">${p.category}</span>
          <h3 style="margin-top:12px;font-size:20px;">${p.title}</h3>
          <p style="font-size:14px;color:var(--text-muted);margin:8px 0 20px;">${p.description}</p>
          <a href="${p.link}" class="btn btn-ghost btn-sm">View Case Study →</a>
        </div>
      </div>
    `).join('');
    setupScrollReveal();
  }
}

async function renderBlogPage(rootPath) {
  const data = await fetchData(rootPath);
  if (!data) return;

  const grid = document.querySelector('#blog-grid');
  if (grid && data.blogPosts) {
    grid.innerHTML = data.blogPosts.map(post => `
      <div class="card blog-card reveal">
        <span class="badge badge-accent mb-8">${post.category}</span>
        <h3 style="margin-top:12px;font-size:20px;">${post.title}</h3>
        <p style="font-size:14px;color:var(--text-muted);margin:8px 0;">${post.excerpt}</p>
        <div class="card-meta">
          <span class="card-date">${post.date}</span>
          <a href="${rootPath}blog-detail.html?id=${post.id}" class="btn btn-ghost btn-sm">Read →</a>
        </div>
      </div>
    `).join('');
    setupScrollReveal();
  }
}

async function renderBlogDetail(rootPath) {
  const id   = new URLSearchParams(window.location.search).get('id');
  const data = await fetchData(rootPath);
  if (!data) return;

  const post = data.blogPosts?.find(p => p.id == id);
  const div  = document.querySelector('#blog-content');
  if (!div) return;

  if (!post) { div.innerHTML = '<h2>Article not found.</h2>'; return; }

  document.title = `${post.title} | CyberSonic Solutions`;
  div.innerHTML = `
    <div style="margin-bottom:24px;display:flex;gap:12px;align-items:center;">
      <span class="badge badge-accent">${post.category}</span>
      <span style="font-size:13px;color:var(--text-muted);">${post.date}</span>
    </div>
    <h1 style="font-family:'sohne-var',sans-serif;font-size:clamp(28px,4vw,52px);font-weight:700;letter-spacing:-1.5px;margin-bottom:16px;">${post.title}</h1>
    <p style="font-size:14px;color:var(--text-muted);margin-bottom:48px;">By ${post.author}</p>
    <p style="font-size:18px;font-weight:500;color:var(--text-primary);margin-bottom:24px;">${post.excerpt}</p>
    <p style="color:var(--text-muted);line-height:1.8;">${post.content}</p>
    <div class="card card-lg" style="margin-top:48px;">
      <h3 style="font-family:'sohne-var',sans-serif;margin-bottom:16px;">Key Takeaways</h3>
      <ul class="check-list">
        <li>Understanding the evolving landscape of technology.</li>
        <li>Adapting to new methodologies and frameworks.</li>
        <li>Continuous learning and improvement.</li>
      </ul>
    </div>
  `;

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.text = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author },
    description: post.excerpt,
  });
  document.head.appendChild(script);
}

async function renderContactPage(rootPath) {
  const data = await fetchData(rootPath);
  if (!data?.company) return;
  const co = data.company;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('contact-email',   co.email);
  set('contact-phone',   co.phone);
  set('contact-address', co.address);
}

/* ── Helper: map icon name → emoji / svg ──────────────────────── */
function serviceIcon(name) {
  const map = {
    code:          '💻',
    erp:           '⚙️',
    settings:      '⚙️',
    design:        '🎨',
    layout:        '🎨',
    mobile:        '📱',
    smartphone:    '📱',
    cloud:         '☁️',
    marketing:     '📈',
    'trending-up': '📈',
    default:       '🔧',
  };
  return map[name] || map.default;
}
