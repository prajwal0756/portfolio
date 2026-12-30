/* ============================================================
   Prajwal Subedi portfolio interactions
   Content lives in /js/config/portfolioData.js
   ============================================================ */
(() => {
  'use strict';

  const D = window.PORTFOLIO;
  if (!D) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const arrow = (dir = '↗') => `<span aria-hidden="true">${dir}</span>`;
  const isUrl = value => typeof value === 'string' && /^(https?:\/\/|mailto:)/i.test(value);
  const splitList = value => (Array.isArray(value) ? value : String(value || '').split(','))
    .map(item => String(item).trim()).filter(Boolean);
  const external = (url, label, cls = 'btn') => (isUrl(url) && /^https?:/i.test(url))
    ? `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ${arrow()}</a>`
    : '';
  const prefersReducedMotion = Boolean(window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- Icons & cover art (decorative) ---------- */

  /* Line glyphs for skills that do not have a brand logo. */
  const SKILL_GLYPHS = {
    database: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><ellipse cx="12" cy="5.5" rx="7" ry="3"/><path d="M5 5.5v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/><path d="M5 11.5v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>',
    eda: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 19V5M3 19h8"/><path d="M6 15l3-4 3 2 3-5"/><circle cx="17" cy="16" r="3.2"/><path d="M19.4 18.4L22 21"/></svg>',
    statistics: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 19h18"/><path d="M5 19c2.4 0 3.4-12 7-12s4.6 12 7 12"/><path d="M12 5v14" stroke-dasharray="2 3"/></svg>',
    regression: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 4v16h16"/><circle cx="8" cy="15" r="1.3"/><circle cx="11" cy="12" r="1.3"/><circle cx="14" cy="13" r="1.3"/><circle cx="17" cy="8" r="1.3"/><path d="M5.5 17l13-10"/></svg>',
    classification: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="8" cy="7" r="1.8"/><circle cx="11.6" cy="5.6" r="1.8"/><circle cx="6.6" cy="11.2" r="1.8"/><circle cx="16.4" cy="15" r="1.8"/><circle cx="19.4" cy="12" r="1.8"/><circle cx="14.6" cy="18.6" r="1.8"/></svg>',
    features: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h10M18 7h2M4 12h3M11 12h9M4 17h7M15 17h5"/><circle cx="16" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="13" cy="17" r="2"/></svg>',
    pca: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 4v16h16"/><path d="M7 17l10-11"/><circle cx="9" cy="12" r="1.1"/><circle cx="12" cy="15" r="1.1"/><circle cx="15" cy="8.5" r="1.1"/><circle cx="17" cy="6.5" r="1.1"/><path d="M8 8l3.5 3.6" stroke-dasharray="2 3"/></svg>',
    evaluation: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 16a8 8 0 1 1 14 0"/><path d="M12 14l4-4"/><circle cx="12" cy="15" r="1.4"/><path d="M5 19h14"/></svg>',
    network: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="4.5" cy="5.5" r="1.4"/><circle cx="4.5" cy="12" r="1.4"/><circle cx="4.5" cy="18.5" r="1.4"/><circle cx="12" cy="8.5" r="1.4"/><circle cx="12" cy="15.5" r="1.4"/><circle cx="19.5" cy="12" r="1.4"/><path d="M5.9 6.2l4.7 1.7M5.9 12h4.7M5.9 17.8l4.7-1.7M13.4 9.3l4.7 2M13.4 14.7l4.7-2"/></svg>',
    writing: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 3h8l4 4v5"/><path d="M6 3v18h8"/><path d="M14 3v4h4"/><path d="M9 10h5M9 14h4"/><path d="M20.5 13.5l-5 5-.3 2 2-.3 5-5-1.7-1.7z"/></svg>',
    video: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="7" width="12" height="10" rx="2.5"/><path d="M15 11l6-3v8l-6-3z"/><path d="M8 4.5l2 2.5"/></svg>',
    story: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5.5h16v10.5H11l-4.5 3.5v-3.5H4z"/><path d="M8 9.5h8M8 12.5h5"/></svg>'
  };

  const ART = [
    // 0: charts & trend (Telco churn)
    '<path d="M52 34V160H314"/><rect x="84" y="112" width="32" height="48" rx="6"/><rect x="140" y="90" width="32" height="70" rx="6"/><rect x="196" y="100" width="32" height="60" rx="6"/><rect x="252" y="62" width="32" height="98" rx="6"/><path d="M82 88c52-4 104-28 168-48" stroke-dasharray="2 12"/><path d="M282 34l18 4-8 16"/>',
    // 1: pipeline & database (Retail analytics)
    '<circle cx="62" cy="100" r="24"/><circle cx="62" cy="100" r="7" class="fill"/><path d="M100 100h40M128 88l12 12-12 12"/><rect x="148" y="68" width="66" height="64" rx="14"/><path d="M166 90h30M166 106h20M166 120h26"/><path d="M228 100h34M250 88l12 12-12 12"/><ellipse cx="304" cy="76" rx="28" ry="11"/><path d="M276 76v50c0 6 12 11 28 11s28-5 28-11V76"/><path d="M276 102c0 6 12 11 28 11s28-5 28-11"/>',
    // 2: house & location (House price)
    '<path d="M74 108l92-64 92 64"/><path d="M98 96v66h136V96"/><path d="M156 162v-38h30v38"/><path d="M84 46c0-13 10-23 23-23s23 10 23 23c0 16-23 36-23 36S84 62 84 46z"/><circle cx="107" cy="46" r="7"/><path d="M258 62l26-20M270 40h16v16"/>',
    // 3: document & intelligence (DocuMind)
    '<path d="M110 30h102l42 42v98H110z"/><path d="M212 30v42h42"/><path d="M136 100h90M136 122h70M136 144h52"/><path class="fill" d="M284 42l6 16 16 6-16 6-6 16-6-16-16-6 16-6 6-16z"/><path d="M62 66l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10z"/>',
    // 4: film & play (Movie recommender)
    '<rect x="52" y="54" width="216" height="108" rx="16"/><path d="M96 54v108M224 54v108M52 88h44M52 128h44M224 88h44M224 128h44"/><path class="fill" d="M144 82l46 26-46 26z"/><path d="M296 46l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10z"/>',
    // 5: mountains & route (Ghumantey)
    '<path d="M28 164l86-108 82 108"/><path d="M140 164l72-84 72 84"/><path d="M84 100l30 16 24-22"/><path d="M52 180c32-4 44-26 70-28s34-16 62-20" stroke-dasharray="3 12"/><path d="M222 34c11 0 20 9 20 20 0 15-20 32-20 32s-20-17-20-32c0-11 9-20 20-20z"/><circle cx="222" cy="54" r="6"/><circle cx="300" cy="52" r="16"/>'
  ];
  const artFor = index => {
    const n = Number.isInteger(index) ? Math.min(Math.max(index, 0), ART.length - 1) : 0;
    return { n, svg: `<svg viewBox="0 0 360 200" focusable="false">${ART[n]}</svg>` };
  };
  const artBlock = (index, extra = '') => {
    const art = artFor(index);
    return `<div class="art${extra ? ' ' + extra : ''}" data-art="${art.n}" aria-hidden="true">${art.svg}</div>`;
  };

  /* ---------- Hero typewriter ---------- */
  const typedRole = $('#typedRole');
  if (typedRole && !prefersReducedMotion) {
    const roles = ['Data Science', 'Machine Learning', 'AI Applications', 'Content Creation'];
    const TYPE_MS = 70;
    const DELETE_MS = 38;
    const HOLD_MS = 1700;
    const GAP_MS = 380;
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = false;

    const tick = () => {
      const word = roles[roleIndex];
      if (!deleting) {
        charIndex += 1;
        typedRole.textContent = word.slice(0, charIndex);
        if (charIndex >= word.length) {
          deleting = true;
          window.setTimeout(tick, HOLD_MS);
        } else {
          window.setTimeout(tick, TYPE_MS);
        }
        return;
      }
      charIndex -= 1;
      typedRole.textContent = word.slice(0, Math.max(charIndex, 0));
      if (charIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(tick, GAP_MS);
      } else {
        window.setTimeout(tick, DELETE_MS);
      }
    };
    typedRole.textContent = roles[0];
    window.setTimeout(() => { deleting = true; tick(); }, 1900);
  }

  /* ---------- Skills ---------- */
  const skillList = $('#skillList');
  if (skillList && Array.isArray(D.skillTiles) && D.skillTiles.length) {
    const tones = ['data', 'ml', 'creative'];
    skillList.innerHTML = D.skillTiles.map(skill => {
      const glyph = skill.glyph && SKILL_GLYPHS[skill.glyph];
      const chipClass = glyph ? `skill-chip is-glyph tone-${tones.includes(skill.tone) ? skill.tone : 'data'}` : 'skill-chip';
      const media = glyph
        ? glyph
        : `<img src="${esc(skill.icon)}" alt="" width="36" height="36" loading="lazy" decoding="async">`;
      return `
      <li class="skill-tile">
        <span class="${chipClass}" aria-hidden="true">${media}</span>
        <span class="skill-name">${esc(skill.name)}</span>
      </li>`;
    }).join('');
  }

  /* ---------- Projects ---------- */
  const projectList = $('#projectList');
  const projects = Array.isArray(D.projects) ? D.projects : [];
  if (projectList && projects.length) {
    projectList.innerHTML = projects.map((p, i) => {
      const stack = splitList(p.stack);
      const art = artFor(p.art);
      const href = `/project.html?id=${i + 1}`;
      const actions = [
        `<a class="project-action" href="${href}">Case study ${arrow('→')}</a>`,
        external(p.demo, 'Live demo', 'project-action'),
        external(p.github, 'GitHub', 'project-action')
      ].filter(Boolean).join('');
      return `
      <article class="project" data-art="${art.n}">
        <span class="project-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <div class="project-head">
          <span class="project-icon" aria-hidden="true">${art.svg}</span>
          <h3 class="project-title"><a href="${href}">${esc(p.title)}<span class="project-go" aria-hidden="true">→</span></a></h3>
        </div>
        <div class="project-detail">
          ${p.category ? `<p class="cat">${esc(p.category)}</p>` : ''}
          ${p.subtitle ? `<p class="subtitle">${esc(p.subtitle)}</p>` : ''}
          ${p.description ? `<p class="desc">${esc(p.description)}</p>` : ''}
          ${stack.length ? `<ul class="tags">${stack.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
          ${actions ? `<p class="project-actions">${actions}</p>` : ''}
        </div>
      </article>`;
    }).join('');
  }

  /* ---------- Currently exploring ---------- */
  const exploringItems = (Array.isArray(D.exploring) ? D.exploring : []).filter(Boolean);
  const exploringRoot = $('#exploringList');
  if (exploringRoot && exploringItems.length) {
    exploringRoot.innerHTML = exploringItems.map((item, i) => {
      const isExternal = typeof item.link === 'string' && /^https?:\/\//i.test(item.link);
      const isLink = isExternal || (typeof item.link === 'string' && item.link.startsWith('/'));
      const link = isLink
        ? `<a class="text-link" href="${esc(item.link)}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(item.linkText || 'Learn more')} ${arrow(isExternal ? '↗' : '→')}</a>`
        : '';
      return `
      <article class="explore-card">
        <div class="explore-top">
          <span class="pill">${esc(item.status || 'In progress')}</span>
          <span class="explore-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        </div>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.text)}</p>
        ${link}
      </article>`;
    }).join('');
  }

  /* ---------- Writing ---------- */
  const articles = (Array.isArray(D.articles) ? D.articles : []).filter(Boolean);
  const articlesRoot = $('#articles');
  if (articlesRoot) {
    if (articles.length) {
      articlesRoot.innerHTML = articles.map(a => {
        const meta = [a.date, a.readingTime, a.platform].filter(Boolean);
        const title = a.url
          ? `<a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.title)}</a>`
          : esc(a.title);
        return `
        <article class="article-card">
          <div class="article-main">
            ${a.category ? `<p class="cat">${esc(a.category)}</p>` : ''}
            <h3>${title}</h3>
            ${a.description ? `<p class="desc">${esc(a.description)}</p>` : ''}
          </div>
          <div class="article-side">
            ${meta.length ? `<p class="meta">${meta.map(m => `<span>${esc(m)}</span>`).join('')}</p>` : ''}
            ${external(a.url, 'Read article')}
          </div>
        </article>`;
      }).join('');
    } else {
      articlesRoot.remove();
      $('.articles-more')?.remove();
    }
  }

  /* ---------- Journey ---------- */
  const timeline = $('#timeline');
  const steps = (Array.isArray(D.journey) ? D.journey : []).filter(Boolean);
  if (timeline) {
    if (steps.length) {
      timeline.innerHTML = steps.map((raw, i) => {
        const step = Array.isArray(raw) ? { date: raw[0], title: raw[1], text: raw[2] } : raw;
        const isLast = i === steps.length - 1;
        return `
        <li class="j-step${isLast ? ' is-now' : ''}">
          <span class="j-node" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <div class="j-card">
            ${step.date ? `<p class="j-year">${esc(step.date)}</p>` : ''}
            <h3>${esc(step.title)}</h3>
            ${step.text ? `<p>${esc(step.text)}</p>` : ''}
          </div>
          ${isLast ? '' : '<span class="j-arrow" aria-hidden="true"></span>'}
        </li>`;
      }).join('');

      if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        timeline.classList.add('journey-anim');
        const stepEls = $$('.j-step', timeline);
        const stepObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              stepObserver.unobserve(entry.target);
            }
          });
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
        stepEls.forEach(el => stepObserver.observe(el));

        const updateRail = () => {
          const rect = timeline.getBoundingClientRect();
          const railHeight = Math.max(rect.height - 20, 1);
          const passed = window.innerHeight * 0.6 - rect.top - 10;
          const progress = Math.min(Math.max(passed / railHeight, 0), 1);
          timeline.style.setProperty('--journey-progress', progress.toFixed(4));
        };
        let railFrame = 0;
        const queueRail = () => {
          if (railFrame) return;
          railFrame = window.requestAnimationFrame(() => {
            railFrame = 0;
            updateRail();
          });
        };
        window.addEventListener('scroll', queueRail, { passive: true });
        window.addEventListener('resize', queueRail);
        updateRail();
      }
    } else {
      timeline.remove();
      $('#journey')?.remove();
    }
  }

  /* ---------- Shared links, year, menu ---------- */
  const linkMap = {
    ...(D.social || {}),
    resume: D.profile?.resume,
    email: D.profile?.email ? `mailto:${D.profile.email}` : null
  };
  $$('[data-link]').forEach(anchor => {
    const url = linkMap[anchor.dataset.link];
    if (!url) { anchor.hidden = true; return; }
    anchor.href = url;
    if (/^https?:\/\//i.test(url)) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
  });

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const menuBtn = $('#menu');
  const nav = $('#nav');
  if (menuBtn && nav) {
    const setMenu = open => {
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? 'Close' : 'Menu';
    };
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        menuBtn.focus();
      }
    });
    document.addEventListener('click', event => {
      if (nav.classList.contains('open') && !event.target.closest('#nav') && !event.target.closest('#menu')) {
        setMenu(false);
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1000 && nav.classList.contains('open')) setMenu(false);
    });
  }

  /* ---------- Scroll reveal & section spy (home) ---------- */
  const isHome = Boolean($('#hero'));
  const homeSections = $$('main > section[id]');
  if (isHome && homeSections.length && 'IntersectionObserver' in window) {
    const sectionLinks = $$('#nav a[href^="/#"]');
    const setActive = id => {
      sectionLinks.forEach(link => {
        const on = link.hash === `#${id}`;
        link.classList.toggle('on', on);
        if (on) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    if (!prefersReducedMotion) {
      const reveal = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('seen');
            reveal.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
      homeSections.forEach(section => {
        if (section.id === 'hero') return;
        section.classList.add('reveal');
        reveal.observe(section);
      });
    }

    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    homeSections.forEach(section => spy.observe(section));

    nav?.addEventListener('click', event => {
      const link = event.target.closest('a[href^="/#"]');
      if (link) setActive(link.hash.slice(1));
    });
  }

  /* ---------- Contact form ---------- */
  const form = $('#form');
  if (form) {
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const status = $('#formStatus');
      const button = form.querySelector('button[type="submit"]');
      if (!form.reportValidity()) return;

      const payload = Object.fromEntries(new FormData(form).entries());
      const originalLabel = button.textContent;
      button.disabled = true;
      button.textContent = 'Sending…';
      if (status) {
        status.textContent = 'Sending your message…';
        status.className = '';
      }

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        let body = {};
        try { body = await response.json(); } catch { /* non-JSON response */ }
        if (!response.ok) {
          throw new Error(body.error || 'Something went wrong. Please try again or email me directly.');
        }
        form.reset();
        if (status) {
          status.textContent = 'Thanks! Your message has been sent. I’ll get back to you soon.';
          status.className = 'ok';
        }
      } catch (error) {
        if (status) {
          status.textContent = `Message not sent. ${error.message || 'Please try again or email me directly.'}`;
          status.className = 'error';
        }
      } finally {
        button.disabled = false;
        button.textContent = originalLabel;
      }
    });
  }

  /* ---------- Project case study page ---------- */
  const caseRoot = $('#case');
  if (caseRoot) {
    const SITE = 'https://prajwalsubedi07.com.np';
    const isHttp = value => typeof value === 'string' && /^https?:\/\//i.test(value);
    const setMeta = (id, attr, value) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute(attr, value);
    };
    const slugify = text => String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const hasText = value => typeof value === 'string' && value.trim().length > 0;

    const renderText = text => String(text || '').replace(/\r\n/g, '\n')
      .split(/\n\s*\n/)
      .map(block => block.trim()).filter(Boolean)
      .map(block => {
        let html = '';
        const bullets = [];
        const flush = () => {
          if (!bullets.length) return;
          html += `<ul>${bullets.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
          bullets.length = 0;
        };
        block.split('\n').map(line => line.trim()).filter(Boolean).forEach(line => {
          if (line.startsWith('- ')) {
            bullets.push(line.slice(2).trim());
          } else {
            flush();
            html += `<p>${esc(line)}</p>`;
          }
        });
        flush();
        return html;
      }).join('');

    const renderFigure = figure => `
      <figure class="case-figure">
        <img src="${esc(figure.src)}" alt="${esc(figure.alt || figure.caption || '')}" loading="lazy" decoding="async">
        ${figure.caption ? `<figcaption>${esc(figure.caption)}</figcaption>` : ''}
      </figure>`;

    const params = new URLSearchParams(window.location.search);
    const rawId = params.get('id') || '';
    const index = /^[1-9]\d*$/.test(rawId) ? Number(rawId) - 1 : -1;
    const project = index >= 0 && index < projects.length ? projects[index] : null;

    if (!project) {
      document.title = 'Project not found | Prajwal Subedi';
      setMeta('meta-robots', 'content', 'noindex, follow');
      setMeta('meta-desc', 'content', 'The project case study you are looking for could not be found.');
      setMeta('og-title', 'content', 'Project not found | Prajwal Subedi');
      setMeta('og-desc', 'content', 'The project case study you are looking for could not be found.');
      setMeta('tw-title', 'content', 'Project not found | Prajwal Subedi');
      setMeta('tw-desc', 'content', 'The project case study you are looking for could not be found.');
      const list = projects.map((item, i) => `
        <a href="/project.html?id=${i + 1}">${esc(item.title)} ${arrow('→')}</a>`).join('');
      caseRoot.innerHTML = `
        <div class="notfound">
          <p class="note">404: not found</p>
          <h1>That project couldn’t be found.</h1>
          <p>The case study you’re looking for doesn’t exist, but there are ${projects.length} projects waiting on the home page.</p>
          <p class="row">
            <a class="btn solid" href="/#projects">Back to projects</a>
            <a class="btn" href="/">Go home</a>
          </p>
          <nav class="notfound-list" aria-label="All projects">${list}</nav>
        </div>`;
    } else {
      const title = project.title || 'Project';
      const pageUrl = `${SITE}/project.html?id=${index + 1}`;
      const description = String(project.description || project.subtitle || `Case study: ${title}`).slice(0, 158);
      const pageTitle = `${title}: Case study | Prajwal Subedi`;

      document.title = pageTitle;
      setMeta('meta-desc', 'content', description);
      setMeta('meta-robots', 'content', 'index, follow');
      setMeta('meta-canonical', 'href', pageUrl);
      setMeta('og-type', 'content', 'article');
      setMeta('og-title', 'content', pageTitle);
      setMeta('og-desc', 'content', description);
      setMeta('og-url', 'content', pageUrl);
      setMeta('og-image', 'content', `${SITE}/img/og-cover.jpg`);
      setMeta('tw-title', 'content', pageTitle);
      setMeta('tw-desc', 'content', description);
      setMeta('tw-image', 'content', `${SITE}/img/og-cover.jpg`);

      const jsonLd = document.createElement('script');
      jsonLd.type = 'application/ld+json';
      jsonLd.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: title,
        headline: `${title}: case study`,
        description,
        url: pageUrl,
        inLanguage: 'en',
        author: { '@type': 'Person', name: D.profile?.name || 'Prajwal Subedi', url: `${SITE}/` },
        keywords: splitList(project.stack).join(', '),
        ...(isHttp(project.github) ? { codeRepository: project.github } : {}),
        ...(isHttp(project.demo) ? { sameAs: [project.demo] } : {})
      });
      document.head.appendChild(jsonLd);

      const stack = splitList(project.stack);
      const hasDemo = isHttp(project.demo);
      const hasGithub = isHttp(project.github);
      const hasArticle = isHttp(project.article);

      const actions = [
        hasDemo ? `<a class="btn solid" href="${esc(project.demo)}" target="_blank" rel="noopener noreferrer">Try the live demo ${arrow()}</a>` : '',
        hasGithub ? `<a class="btn${hasDemo ? '' : ' solid'}" href="${esc(project.github)}" target="_blank" rel="noopener noreferrer">GitHub repository ${arrow()}</a>` : '',
        hasArticle ? `<a class="btn" href="${esc(project.article)}" target="_blank" rel="noopener noreferrer">Read the walkthrough ${arrow()}</a>` : ''
      ].filter(Boolean).join('');

      const metrics = Array.isArray(project.metrics) && project.metrics.length
        ? `<dl class="metrics case-metrics">${project.metrics.map(([value, label]) =>
            `<div><dt>${esc(value)}</dt><dd>${esc(label)}</dd></div>`).join('')}</dl>`
        : '';

      const crumbs = `
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          <a href="/#projects">Projects</a><span aria-hidden="true">/</span>
          <span aria-current="page">${esc(title)}</span>
        </nav>`;

      const hero = `
        <header class="case-hero">
          <div class="case-copy">
            ${project.category ? `<p class="cat">${esc(project.category)}</p>` : ''}
            <h1>${esc(title)}</h1>
            ${project.subtitle ? `<p class="case-sub">${esc(project.subtitle)}</p>` : ''}
            ${project.description ? `<p class="case-lead">${esc(project.description)}</p>` : ''}
            ${stack.length ? `<ul class="tags case-tags">${stack.map(item => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
            ${actions ? `<p class="row case-actions">${actions}</p>` : ''}
          </div>
          ${artBlock(project.art, 'case-art')}
        </header>`;

      const PARTS = [
        'Project overview', 'Problem statement', 'Motivation', 'Dataset and data sources', 'Methodology',
        'Technical architecture', 'Implementation', 'Results and evaluation', 'Challenges and learnings',
        'Future improvements'
      ];
      const study = project.study || {};
      const keys = [...PARTS, ...Object.keys(study).filter(key => !PARTS.includes(key))]
        .filter(key => hasText(study[key]));
      const figures = (Array.isArray(project.figures) ? project.figures : []).filter(fig => fig && fig.src);
      const placed = new Set();

      const sectionsHtml = keys.map(key => {
        const id = `s-${slugify(key)}`;
        const figs = figures.filter(fig => fig.after === key).map(fig => {
          placed.add(fig);
          return renderFigure(fig);
        }).join('');
        return `
        <section class="case-section" id="${id}" aria-labelledby="${id}-title">
          <h2 id="${id}-title">${esc(key)}</h2>
          ${renderText(study[key])}
          ${figs}
        </section>`;
      }).join('');
      const orphanFigures = figures.filter(fig => !placed.has(fig)).map(renderFigure).join('');

      const tocItems = [
        ...keys.map(key => ({ id: `s-${slugify(key)}`, label: key })),
        { id: 'links', label: 'Repository & links' }
      ];
      const toc = `
        <aside class="case-toc">
          <nav aria-label="On this page">
            <h2 class="toc-title">On this page</h2>
            <ol>${tocItems.map(item => `<li><a href="#${item.id}">${esc(item.label)}</a></li>`).join('')}</ol>
          </nav>
        </aside>`;

      const linkButtons = [
        hasDemo ? `<a class="btn solid" href="${esc(project.demo)}" target="_blank" rel="noopener noreferrer">Live demo ${arrow()}</a>` : '',
        hasGithub ? `<a class="btn" href="${esc(project.github)}" target="_blank" rel="noopener noreferrer">Source on GitHub ${arrow()}</a>` : '',
        hasArticle ? `<a class="btn" href="${esc(project.article)}" target="_blank" rel="noopener noreferrer">Medium walkthrough ${arrow()}</a>` : '',
        `<a class="btn ghost" href="/#projects">All projects ${arrow('→')}</a>`
      ].filter(Boolean).join('');

      const linksHtml = `
        <section class="case-section case-links" id="links" aria-labelledby="links-title">
          <h2 id="links-title">Repository &amp; links</h2>
          <p>${hasDemo
            ? 'Try it live, read the code or go deeper into the write-up.'
            : 'The full code lives on GitHub. Happy to talk through any part of the project.'}</p>
          <p class="row">${linkButtons}</p>
        </section>`;

      const prev = index > 0 ? projects[index - 1] : null;
      const next = index < projects.length - 1 ? projects[index + 1] : null;
      const pager = (prev || next) ? `
        <nav class="case-pager" aria-label="More projects">
          ${prev ? `<a class="pager-link prev" href="/project.html?id=${index}"><small>${arrow('←')} Previous project</small><span>${esc(prev.title)}</span></a>` : ''}
          ${next ? `<a class="pager-link next" href="/project.html?id=${index + 2}"><small>Next project ${arrow('→')}</small><span>${esc(next.title)}</span></a>` : ''}
        </nav>` : '';

      caseRoot.innerHTML = `
        ${crumbs}
        ${hero}
        ${metrics}
        <div class="case-layout">
          ${toc}
          <div class="case-body">
            ${sectionsHtml}
            ${orphanFigures}
            ${linksHtml}
            ${pager}
          </div>
        </div>`;

      /* Table of contents scroll-spy */
      if ('IntersectionObserver' in window) {
        const tocLinks = $$('.case-toc a[href^="#"]', caseRoot);
        const targets = tocLinks.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
        const mark = id => tocLinks.forEach(link => {
          if (link.hash === `#${id}`) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
        if (targets.length) {
          mark(targets[0].id);
          const tocSpy = new IntersectionObserver(entries => {
            entries.forEach(entry => {
              if (entry.isIntersecting) mark(entry.target.id);
            });
          }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
          targets.forEach(target => tocSpy.observe(target));
          tocLinks.forEach(link => {
            link.addEventListener('click', () => mark(link.hash.slice(1)));
          });
        }
      }
    }
  }
})();
