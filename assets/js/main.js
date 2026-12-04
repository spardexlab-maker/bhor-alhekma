/* Buhoor Al-Hikma — interactions */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Language ---------- */
  const titles = {
    ar: 'بحور الحكمة | Buhoor Al-Hikma — للتجارة والمقاولات العامة وخدمات التنظيف',
    en: 'Buhoor Al-Hikma | General Trading, Contracting & Cleaning Services — Baghdad'
  };
  function setLang(lang) {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = titles[lang];
    $$('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
    try { localStorage.setItem('bh-lang', lang); } catch (e) {}
    const url = new URL(location.href);
    if (lang === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  const param = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem('bh-lang'); } catch (e) {}
  setLang(param === 'en' || param === 'ar' ? param : (saved || 'ar'));
  $$('[data-set-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.setLang)));
  const t = (ar, en) => (root.lang === 'en' ? en : ar);

  /* ---------- Preloader ---------- */
  const done = () => { $('#preloader')?.classList.add('is-done'); document.body.classList.add('is-loaded'); };
  if (document.readyState === 'complete') setTimeout(done, 300);
  else addEventListener('load', () => setTimeout(done, 400));
  setTimeout(done, 2500); // safety

  /* ---------- Nav ---------- */
  const nav = $('#nav'), burger = $('#burger'), toTop = $('#toTop');
  const ring = $('#toTop circle');
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    toTop.classList.toggle('is-visible', y > 700);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (ring) ring.style.strokeDashoffset = String(157 - (157 * y) / Math.max(max, 1));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
  }));

  // Active link
  const links = $$('#navLinks a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* ---------- Counters ---------- */
  const years = new Date().getFullYear() - 2013;
  const yc = $('#yearsCount'); if (yc) yc.dataset.count = String(years);
  const yEl = $('#year'); if (yEl) yEl.textContent = new Date().getFullYear();
  const fmt = (n, d, g = true) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: g });
  function count(el) {
    const to = parseFloat(el.dataset.count), d = parseInt(el.dataset.decimals || '0', 10), g = !('nogroup' in el.dataset);
    if (reduced) { el.textContent = fmt(to, d, g); return; }
    const dur = 2200, t0 = performance.now();
    const step = now => {
      const p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(to * e, d, g);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('is-in');
    $$('[data-count]', el).forEach(c => { if (!c.dataset.done) { c.dataset.done = 1; count(c); } });
    if (el.id === 'bars' || el.classList.contains('portfolio')) $$('.bar__fill', el).forEach(b => b.style.width = Math.max(parseFloat(b.dataset.w), 1.2) + '%');
    if (el.id === 'timeline') { const p = $('.timeline__progress', el); if (p) p.style.width = '100%'; }
    io.unobserve(el);
  }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal, .stat, .hero__panel').forEach(el => io.observe(el));

  /* ---------- Hero waves (seas of wisdom) ---------- */
  const cv = $('#waves');
  if (cv && cv.getContext) {
    const ctx = cv.getContext('2d');
    let w, h, dpr, t = 0, mx = 0.5, my = 0.5, visible = true;
    const stars = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random() * 0.55, r: Math.random() * 1.3 + 0.2, p: Math.random() * 6 }));
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize(); addEventListener('resize', resize);
    addEventListener('pointermove', e => { mx = e.clientX / innerWidth; my = e.clientY / innerHeight; }, { passive: true });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(cv);
    const layers = 14;
    const draw = () => {
      if (visible) {
        ctx.clearRect(0, 0, w, h);
        stars.forEach(s => {
          ctx.globalAlpha = 0.25 + 0.35 * Math.sin(t * 0.8 + s.p) ** 2;
          ctx.fillStyle = '#f3dca0';
          ctx.beginPath(); ctx.arc(s.x * w + (mx - 0.5) * 14, s.y * h + (my - 0.5) * 10, s.r, 0, 7); ctx.fill();
        });
        for (let i = 0; i < layers; i++) {
          const k = i / (layers - 1);
          const base = h * (0.58 + k * 0.36);
          const amp = 14 + k * 34 + (my - 0.5) * 10;
          const freq = 0.0016 + k * 0.0009;
          const speed = 0.35 + k * 0.4;
          const g = ctx.createLinearGradient(0, 0, w, 0);
          const a = 0.1 + (1 - k) * 0.42;
          g.addColorStop(0, `rgba(42,163,168,${a * 0.6})`);
          g.addColorStop(0.5 + (mx - 0.5) * 0.4, `rgba(230,200,134,${a})`);
          g.addColorStop(1, `rgba(42,163,168,${a * 0.5})`);
          ctx.strokeStyle = g; ctx.lineWidth = 1 + (1 - k) * 0.6; ctx.globalAlpha = 1;
          ctx.beginPath();
          for (let x = -10; x <= w + 10; x += 8) {
            const y = base + Math.sin(x * freq + t * speed + i) * amp + Math.sin(x * freq * 2.3 - t * speed * 0.7) * amp * 0.35;
            x === -10 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        t += reduced ? 0 : 0.012;
      }
      if (!reduced) requestAnimationFrame(draw);
    };
    draw();
  }

  /* ---------- Pointer effects ---------- */
  const glow = $('#cursorGlow');
  if (glow && matchMedia('(hover:hover)').matches) {
    addEventListener('pointermove', e => { glow.style.transform = `translate(${e.clientX - 210}px, ${e.clientY - 210}px)`; }, { passive: true });
  }
  $$('.sector').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
    c.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
  }));

  /* ---------- Project filter ---------- */
  $$('[data-filter]').forEach(b => b.addEventListener('click', () => {
    $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const f = b.dataset.filter;
    $$('.project').forEach(p => p.classList.toggle('is-hidden', f !== 'all' && p.dataset.cat !== f));
  }));

  /* ---------- Project details ---------- */
  const P = {
    p1: {
      ref: 'Tender 11 / 2023',
      ar: { title: 'تجهيز 12 آلية تخصصية (صاروخيات) لفتح انسدادات المجاري — قاطع المدائن', intro: 'تجهيز آليات تخصصية حديثة لصالح مديرية مجاري محافظة بغداد لمعالجة انسدادات شبكات الصرف الصحي في قاطع المدائن، ضمن مشاريع قانون الدعم الطارئ للأمن الغذائي والتنمية.',
        facts: [['الجهة المتعاقدة', 'محافظة بغداد — مديرية المجاري'], ['صيغة التنفيذ', 'ائتلاف مع شركة الحامد للمقاولات والتجارة العامة'], ['قيمة العقد', '3,556,080,000 د.ع (≈ 2.71 مليون دولار)'], ['مدة التنفيذ', '180 يوماً'], ['إعلان المناقصة', '27 شباط 2023'], ['إشعار الإحالة', '4 حزيران 2023']],
        scope: ['12 آلية تخصصية موديل 2022', 'منشأ أوروبي غربي', 'لفتح انسدادات مياه الصرف الصحي', 'تمويل تنمية الأقاليم'] },
      en: { title: 'Supply of 12 specialised sewer-jetting vehicles — Al-Mada\'in sector', intro: 'Supply of modern specialised vehicles to the Baghdad Sewerage Directorate to clear blockages in the Al-Mada\'in wastewater network, under the Emergency Support for Food Security & Development Law.',
        facts: [['Client', 'Baghdad Governorate — Sewerage Directorate'], ['Delivery model', 'Consortium with Al-Hamid Contracting & General Trading'], ['Contract value', 'IQD 3,556,080,000 (≈ USD 2.71M)'], ['Duration', '180 days'], ['Tender announced', '27 Feb 2023'], ['Award notice', '4 Jun 2023']],
        scope: ['12 specialised vehicles, 2022 model', 'Western-European origin', 'For clearing wastewater blockages', 'Regional development funding'] },
      src: ['https://baghdad.gov.iq/tenders/5840.html', 'https://baghdad.gov.iq/tenders/5889.html']
    },
    p2: {
      ref: 'Invitation 3 / 2023',
      ar: { title: 'مشروع بنى تحتية استراتيجي — دعوة مباشرة', intro: 'أكبر مشاريع الشركة وأطولها مدة، أُحيل بدعوة مباشرة إلى ائتلاف يضم شركة العزة للمقاولات العامة وشركة بحور الحكمة، ويمتد تنفيذه قرابة ثلاث سنوات ونصف.',
        facts: [['الجهة المتعاقدة', 'ديوان محافظة بغداد'], ['صيغة التنفيذ', 'ائتلاف مع شركة العزة للمقاولات العامة'], ['قيمة العقد', '154,549,240,508 د.ع (≈ 118 مليون دولار)'], ['مدة التنفيذ', '1,270 يوماً'], ['إشعار الإحالة', '12 كانون الأول 2023'], ['الحصة من المحفظة', '95.8%']],
        scope: ['مشروع بنى تحتية استراتيجي طويل الأمد', 'إحالة بدعوة مباشرة', 'ائتلاف مع شركة تأسست عام 2003 برأس مال 7 مليارات دينار'] },
      en: { title: 'Strategic infrastructure project — direct invitation', intro: 'The company\'s largest and longest project, awarded by direct invitation to a consortium of Al-Ezza General Contracting and Buhoor Al-Hikma, running for roughly three and a half years.',
        facts: [['Client', 'Baghdad Governorate'], ['Delivery model', 'Consortium with Al-Ezza General Contracting'], ['Contract value', 'IQD 154,549,240,508 (≈ USD 118M)'], ['Duration', '1,270 days'], ['Award notice', '12 Dec 2023'], ['Share of portfolio', '95.8%']],
        scope: ['Long-term strategic infrastructure project', 'Awarded by direct invitation', 'Partner founded 2003, IQD 7B capital'] },
      src: ['https://baghdad.gov.iq/tenders/5990.html']
    },
    p3: {
      ref: 'Tender 44 / 2023',
      ar: { title: 'شبكات ماء وتأهيل مجمّعات ماء — التاجي وسبع البور', intro: 'مشروع نُفّذ بشكل منفرد يشمل مدّ شبكات ماء جديدة لقرى التاجي، وتأهيل مجمّعين للماء بسعة 200 م³/ساعة لكل منهما.',
        facts: [['الجهة المتعاقدة', 'محافظة بغداد — قطاع الماء'], ['صيغة التنفيذ', 'منفرد'], ['قيمة العقد', '2,172,156,200 د.ع (≈ 1.66 مليون دولار)'], ['مدة التنفيذ', '180 يوماً'], ['إعلان المناقصة', '5 تشرين الثاني 2023'], ['إشعار الإحالة', '17 كانون الأول 2023']],
        scope: ['مدّ شبكة ماء إسماعيل خليل شهاب — قرى التاجي', 'تنفيذ شبكة ماء أم نجم الثانية ومنطقة هور الباشا', 'تأهيل مجمّع ماء سبع البور القديم + الهيئة الطبية (200 م³/سا)', 'تأهيل مجمّع ماء عودة الشكر (200 م³/سا) — التاجي'] },
      en: { title: 'Water networks & compact-unit rehabilitation — Al-Taji and Sab\' Al-Bour', intro: 'A sole-contractor project covering new water networks for Al-Taji villages and the rehabilitation of two 200 m³/h water compact units.',
        facts: [['Client', 'Baghdad Governorate — Water sector'], ['Delivery model', 'Sole contractor'], ['Contract value', 'IQD 2,172,156,200 (≈ USD 1.66M)'], ['Duration', '180 days'], ['Tender announced', '5 Nov 2023'], ['Award notice', '17 Dec 2023']],
        scope: ['Ismail Khalil Shihab water network — Al-Taji villages', 'Umm Najm II network and Hor Al-Basha area', 'Rehabilitation of old Sab\' Al-Bour unit + medical authority (200 m³/h)', 'Rehabilitation of Awdat Al-Shukr unit (200 m³/h) — Al-Taji'] },
      src: ['https://baghdad.gov.iq/tenders/5977.html', 'https://baghdad.gov.iq/tenders/5997.html']
    },
    p4: {
      ref: 'Tender 43 / 2023',
      ar: { title: 'تجهيز ونصب وتشغيل مجمّع ماء زور الشواطئ — المدائن', intro: 'تجهيز ونصب وتشغيل مجمّع لتصفية الماء بسعة 200 م³/ساعة لخدمة أهالي منطقة زور الشواطئ في المدائن.',
        facts: [['الجهة المتعاقدة', 'محافظة بغداد — قطاع الماء'], ['صيغة التنفيذ', 'ائتلاف مع شركة شمس الهمام'], ['قيمة العقد', '1,048,823,200 د.ع (≈ 0.80 مليون دولار)'], ['مدة التنفيذ', '180 يوماً'], ['إعلان المناقصة', '1 تشرين الثاني 2023'], ['إشعار الإحالة', '17 كانون الثاني 2024']],
        scope: ['مجمّع ماء بسعة 200 م³/ساعة', 'تجهيز ونصب وتشغيل كامل', 'أعمال إنشائية وكهربائية', 'قانون الدعم الطارئ للأمن الغذائي والتنمية'] },
      en: { title: 'Zor Al-Shawati water compact unit — Al-Mada\'in', intro: 'Supply, installation and operation of a 200 m³/h water treatment compact unit serving the Zor Al-Shawati community in Al-Mada\'in.',
        facts: [['Client', 'Baghdad Governorate — Water sector'], ['Delivery model', 'Consortium with Shams Al-Hamam'], ['Contract value', 'IQD 1,048,823,200 (≈ USD 0.80M)'], ['Duration', '180 days'], ['Tender announced', '1 Nov 2023'], ['Award notice', '17 Jan 2024']],
        scope: ['200 m³/h water compact unit', 'Full supply, installation & operation', 'Civil and electrical works', 'Emergency Support for Food Security & Development Law'] },
      src: ['https://baghdad.gov.iq/tenders/5972.html', 'https://baghdad.gov.iq/tenders/6013.html']
    }
  };
  const modal = $('#projectModal');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function openProject(id) {
    const p = P[id]; if (!p || !modal) return;
    const d = p[root.lang === 'en' ? 'en' : 'ar'];
    $('#modalRef').textContent = p.ref;
    $('#modalTitle').textContent = d.title;
    $('#modalBody').innerHTML =
      `<p>${esc(d.intro)}</p>` +
      `<dl class="modal__facts">${d.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` +
      `<h4 style="margin:0 0 12px">${t('نطاق العمل', 'Scope of work')}</h4>` +
      `<ul class="modal__scope">${d.scope.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` +
      `<p style="margin-top:24px;font-size:.85rem">${t('المصدر الرسمي:', 'Official source:')} ${p.src.map(u => `<a href="${u}" target="_blank" rel="noopener" style="color:var(--gold-300);text-decoration:underline">${u.replace('https://', '')}</a>`).join(' · ')}</p>`;
    modal.showModal ? modal.showModal() : modal.setAttribute('open', '');
  }
  $$('.project').forEach(p => p.addEventListener('click', () => openProject(p.dataset.project)));
  modal?.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) modal.close(); });

  /* ---------- Contact form (mailto) ---------- */
  const form = $('#contactForm');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const bad = ['name', 'email', 'message'].find(k => !String(f.get(k) || '').trim());
    if (bad) { form.querySelector(`[name="${bad}"]`).focus(); return; }
    const type = form.querySelector('#f-type').selectedOptions[0].textContent;
    const subject = `[${type}] ${f.get('name')}${f.get('organisation') ? ' — ' + f.get('organisation') : ''}`;
    const body = `${t('الاسم', 'Name')}: ${f.get('name')}\n${t('الجهة', 'Organisation')}: ${f.get('organisation') || '-'}\n${t('البريد', 'Email')}: ${f.get('email')}\n${t('الهاتف', 'Phone')}: ${f.get('phone') || '-'}\n\n${f.get('message')}`;
    location.href = `mailto:projects@buhooralhikma.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.classList.add('is-sent');
  });

  /* Duplicate marquee content for seamless loop */
  const mq = $('#marquee'); if (mq) mq.append(mq.firstElementChild.cloneNode(true));
})();
