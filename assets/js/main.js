/* ============================================================
   PORTFOLIO v2 — contenu réel issu de RESUMEanglais.pdf
   Vanilla JS, aucune dépendance.
   ============================================================ */
(() => {
  'use strict';

  const SITE = window.SITE || {};
  const root = document.documentElement;
  root.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer:fine)').matches;
  const VIEW_ICONS = {
    pano: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'
  };

  /* ---------------------------------------------------------
     1. Textes FR / EN (faits réels du CV uniquement)
     --------------------------------------------------------- */
  const I18N = {
    fr: {
      'nav.index':'Six Crafts','nav.work':'Travaux','nav.real':'Réalisations','nav.portfolio':'Portfolio','nav.about':'À propos','nav.contact':'Contact','nav.cv':'CV',
      'hero.sub':'Développement · IA · Growth · Filmmaking & Editing',
      'hero.scroll':'Découvrir',
      'hero.badge':'CEO & Founder · iVISION Agency','hero.avail':'Disponible pour nouveaux projets','hero.cta1':'Voir mes réalisations',
      'index.label':'SIX MÉTIERS','index.note':"Survole un pôle pour l'aperçu · clique pour arriver au détail du métier",'index.noteTouch':'Touche un pôle pour arriver au détail du métier',
      'next.tag':'LA SUITE','next.title':'Le travail, en vrai.','next.text':'Les détails sont sur leurs propres pages : projets réels, réalisations par métier, parcours et contact.','next.ctaProjects':'Voir les projets réels','next.ctaReal':'Voir les réalisations',
      'craft.projects':'projets','craft.scroll':'Voir les projets','craft.back':'Tous les métiers','craft.prev':'← Précédent','craft.next':'Suivant →','hub.tag':'LES MÉTIERS','hub.title':'Six métiers, six pages.','hub.text':'Choisis un métier : chaque craft a sa propre page, avec ses projets en détail.',
      'proj.eyebrow':'PROJETS RÉELS · iVISION AGENCY','proj.title':'Projets réels.','proj.intro':'Les 142 projets et livrables du studio iVISION, en captures réelles : sites vitrines, produits IA, vidéos, designs et campagnes — tous métiers confondus.','proj.count':'projets au total','proj.scroll':'Voir les projets','proj.flagship':'SÉLECTION PHARE',
      'all.tag':'TOUS LES PROJETS','all.title':'Tout le travail, au même endroit.','all.intro':'Dans l\'ordre, sans tout mélanger : d\'abord les grands projets, puis les vidéos, les designs, et le reste. Clique une carte pour ouvrir le projet.','all.filterAll':'Tous','all.empty':'Aucun projet ici pour le moment.',
      'grp.grands':'Grands projets','grp.videos':'Vidéos','grp.designs':'Designs','grp.reste':'Le reste',
      'p0':'Leadership & CEO','p1':'Développement Web & Logiciel','p2':'IA & Automatisation','p3':'Marketing Digital, Growth & E-commerce','p4':'Design & Direction Artistique','p5':'Filmmaking & Editing',
      'real.label':'RÉALISATIONS DÉTAILLÉES','real.meta':'PAR MÉTIER',
      'real.t1':'Le travail,','real.t2':'en détail.',
      'real.intro':'Sites déjà développés, automations déjà créées, vidéos déjà éditées et designs déjà créés — le détail de chaque métier, avec des projets réels du studio iVISION.',
      'real.view':'Voir ↗','real.watch':'Regarder ↗','real.pano':'Panorama','real.grid':'Grille','real.watchOnDrive':'Regarder sur Drive','real.hide':'Cacher','real.show':'Afficher','ai.more':'Voir toutes les automatisations',
      'real.allSites':'Tout le portfolio sites web','real.allVideos':'Toutes les vidéos & designs',
      'stat.sites':'sites développés','stat.videos':'vidéos éditées','stat.designs':'designs créés','stat.clients':'comptes clients',
      'cat.lead.title':'Leadership & CEO',
      'cat.lead.intro':'Les projets dirigés en tant que CEO & Founder : l\'agence iVISION et les produits lancés sous ma direction, de la stratégie à la livraison.',
      'cat.dev.title':'Développement',
      'cat.dev.intro':'Les sites et produits digitaux déjà développés : vitrines, boutiques et applications SaaS, de Dubaï à Alger.',
      'cat.ai.title':'AI Automation',
      'cat.ai.intro':'Les automations et produits IA déjà créés : assistants de discussion, voix IA, notifications temps réel et agents sur mesure.',
      'cat.video.title':'Filmmaking & Editing',
      'cat.video.intro':'Les vidéos déjà éditées : Reels 9:16, spots publicitaires, lookbooks et créatives e-commerce tournés et montés pour Instagram, TikTok et Meta Ads.',
      'cat.design.title':'Design',
      'cat.design.intro':'Les designs déjà créés : identités social media, affiches sportives, visuels produits et campagnes publicitaires.',
      'cat.growth.title':'Growth & Marketing',
      'cat.growth.intro':'Le reste : gestion de comptes clients, campagnes Meta Ads, e-commerce et stratégie de croissance.',
      'work.label':'PROJETS RÉELS · iVISION AGENCY','work.more':'Voir le projet',
      'cat1':'DÉVELOPPEMENT & SAAS','cat2':'IA & AUTOMATISATION','cat3':'GROWTH & E-COMMERCE','cat4':'SOCIAL MEDIA MARKETING',
      'c1':'Site vitrine immobilier pour Dubaï : présentation immersive, opportunités, journal et prise de contact.',
      'c2':'Assistant de discussion pour entreprises : réponses en français et darija, démo et espace personnel.',
      'c3':'Programme de fidélité digital : QR code intelligent, validation sécurisée et notifications en temps réel.',
      'c4':'Gestion social media du club : affiches match day, compositing, lumière et typographie.',
      'about.tag':'À PROPOS','about.l1':'Un profil,','about.l2':'six métiers.','about.role':'Fondateur & CEO · iVISION Agency',
      'about.text':"CEO & Founder d'iVISION Agency — également CEO de Sawtify et eFOLIO. Développement SaaS, automatisation IA et croissance de plus de 40 comptes clients. Direction artistique et production visuelle depuis 2018.",
      'cv.toggle':'Parcours & compétences','cv.hide':'Masquer le parcours','cv.exp':'EXPÉRIENCE',
      'cv.e1':'Fondateur & Marketing Manager · iVISION Agency (40+ comptes clients)',
      'cv.e2':'Développeur freelance & builder SaaS · applications web sur mesure',
      'cv.e3date':'Juin 2024 —','cv.e3':'Art Director · MS Cherchell (club de football)',
      'cv.e4':'Graphiste · JIL-FM (radio nationale)',
      'cv.e5':'Media Manager · Club MSC',
      'cv.e6':'Graphiste, vidéaste & monteur freelance',
      'cv.projectsLabel':'PROJETS','cv.projects':'RAWDHA+ · Fidali · MOVESMART (Dubaï) · Influnzy',
      'cv.skills':'COMPÉTENCES',
      'cv.s1t':'Dev','cv.s1':'React · TypeScript · Next.js · Vite · Tailwind · Python · Supabase · PostgreSQL · REST APIs · GitHub · Vercel',
      'cv.s2t':'IA','cv.s2':'AI agents · prompt engineering · fine-tuning · RAG · Claude Code · LLM APIs · Edge Functions · pg_cron · webhooks',
      'cv.s3t':'Growth','cv.s3':'Meta Ads · GA4 · tunnels de conversion · Shopify · cash on delivery · Fidali',
      'cv.s4t':'Création','cv.s4':'Direction artistique · identité visuelle · UI/UX · photo · vidéo · Photoshop · Illustrator · InDesign · Premiere Pro · After Effects · CapCut · Sony Vegas',
      'cv.edu':'FORMATION & LANGUES',
      'cv.edu1':'Diplôme de technicien supérieur en informatique, gestion de bases de données — INSFP Bousmail, 2021',
      'cv.edu2':"Certificat de stage en design graphique & montage vidéo — Ministère de l'Enseignement supérieur, 2022",
      'cv.edu3':'Claude 101 & Claude Code in Action — Anthropic Education',
      'cv.lang':'Arabe : natif · Français : courant · Anglais : professionnel',
      'cv.linksLabel':'PORTFOLIOS','cv.link1':'Sites web ↗','cv.link2':'Social & vidéo ↗',
      'folio.label':'PORTFOLIO — iVISION AGENCY','folio.meta':'CAPTURES RÉELLES','show.title':'Réalisations.','show.count':'captures du studio','show.cta':'Voir les captures',
      'folio.t1':'Des projets,','folio.t2':'en vrai.',
      'folio.intro':'Une sélection de sites et de créations sortis du studio iVISION. Clique sur une capture pour ouvrir le projet.',
      'folio.btn1':'Tout le portfolio sites web','folio.btn2':'Portfolio social & vidéo','folio.visit':'Voir le projet ↗',
      'cv.download':'Télécharger le CV (PDF, anglais)',
      'contact.tag':'CONTACT','contact.title':'Parlons.','contact.phone':'Ou au','contact.intro':'Un projet, une idée, une collaboration ? Écris-moi — je réponds vite.','contact.ctaMail':'Écrire un e-mail','contact.ctaBook':'Réserver un appel','contact.bookTitle':'Réserver un appel','contact.bookIntro':'Choisis un créneau ci-dessous — je te confirme dans la foulée.','contact.bookOpen':'Ouvrir le calendrier en plein écran','contact.locationLabel':'Basé à','contact.telLabel':'Téléphone','contact.ctaCall':'Appeler','contact.formTitle':'Écris-moi directement','contact.formIntro':'Un projet en tête ? Laisse-moi un message ici — je réponds sous 24 h.','contact.formName':'Nom','contact.formEmail':'E-mail','contact.formMessage':'Message','contact.formPhName':'Ton nom','contact.formPhEmail':'ton@email.com','contact.formPhMsg':'Bonjour Abdelmalek, j’ai un projet…','contact.formSend':'Envoyer le message','contact.formSending':'Envoi en cours…','contact.formOk':'Merci ! Ton message est bien envoyé — je te réponds très vite.','contact.formErr':'Oups, l’envoi a échoué. Écris-moi directement à abdelmaleklabbaci01@gmail.com','contact.waOff':'Indisponible pour le moment','contact.waOffNote':'Privilégiez l’e-mail ou le formulaire ci-dessous',
      'footer.top':'Retour en haut','footer.note':'Fondateur & CEO · iVISION · Sawtify · eFOLIO','footer.tagline':'Code · IA · Growth · Image',
      'ui.localtime':'HEURE LOCALE','wa.label':'Discute avec moi'
    },
    en: {
      'nav.index':'Six Crafts','nav.work':'Work','nav.real':'Showcase','nav.portfolio':'Portfolio','nav.about':'About','nav.contact':'Contact','nav.cv':'CV',
      'hero.sub':'Development · AI · Growth · Filmmaking & Editing',
      'hero.scroll':'Discover',
      'hero.badge':'CEO & Founder · iVISION Agency','hero.avail':'Available for new projects','hero.cta1':'View my work',
      'index.label':'SIX CRAFTS','index.note':'Hover a discipline for a preview · click to jump to the craft details','index.noteTouch':'Tap a discipline to jump to the craft details',
      'next.tag':"WHAT'S NEXT",'next.title':'The work, for real.','next.text':'The details live on their own pages: real projects, showcase by craft, background and contact.','next.ctaProjects':'See real projects','next.ctaReal':'See the showcase',
      'craft.projects':'projects','craft.scroll':'See the projects','craft.back':'All crafts','craft.prev':'← Previous','craft.next':'Next →','hub.tag':'THE CRAFTS','hub.title':'Six crafts, six pages.','hub.text':'Pick a craft: each one has its own page with its projects in detail.',
      'proj.eyebrow':'REAL PROJECTS · iVISION AGENCY','proj.title':'Real projects.','proj.intro':'All 142 projects and deliverables from the iVISION studio, in real captures: showcase sites, AI products, videos, designs and campaigns — across every craft.','proj.count':'projects in total','proj.scroll':'See the projects','proj.flagship':'FLAGSHIP PICKS',
      'all.tag':'ALL PROJECTS','all.title':'All the work, in one place.','all.intro':'In order, never mixed together: big projects first, then videos, designs, and the rest. Click a card to open the project.','all.filterAll':'All','all.empty':'Nothing here yet.',
      'grp.grands':'Big projects','grp.videos':'Videos','grp.designs':'Designs','grp.reste':'The rest',
      'p0':'Leadership & CEO','p1':'Web & Software Development','p2':'AI & Automation','p3':'Digital Marketing, Growth & E-commerce','p4':'Design & Art Direction','p5':'Filmmaking & Editing',
      'real.label':'DETAILED WORK','real.meta':'BY CRAFT',
      'real.t1':'The work,','real.t2':'in detail.',
      'real.intro':'Websites already built, automations already created, videos already edited and designs already made — every craft in detail, with real projects from the iVISION studio.',
      'real.view':'View ↗','real.watch':'Watch ↗','real.pano':'Panorama','real.grid':'Grid','real.watchOnDrive':'Watch on Drive','real.hide':'Hide','real.show':'Show','ai.more':'See all automations',
      'real.allSites':'Full web portfolio','real.allVideos':'All videos & designs',
      'stat.sites':'sites built','stat.videos':'videos edited','stat.designs':'designs created','stat.clients':'client accounts',
      'cat.lead.title':'Leadership & CEO',
      'cat.lead.intro':'Projects led as CEO & Founder: the iVISION agency and the products launched under my direction, from strategy to delivery.',
      'cat.dev.title':'Development',
      'cat.dev.intro':'Websites and digital products already built: showcase sites, shops and SaaS apps, from Dubai to Algiers.',
      'cat.ai.title':'AI Automation',
      'cat.ai.intro':'Automations and AI products already created: chat assistants, AI voice, real-time notifications and custom agents.',
      'cat.video.title':'Filmmaking & Editing',
      'cat.video.intro':'Videos already edited: 9:16 Reels, ad spots, lookbooks and e-commerce creatives shot and edited for Instagram, TikTok and Meta Ads.',
      'cat.design.title':'Design',
      'cat.design.intro':'Designs already created: social media identities, sports posters, product visuals and ad campaigns.',
      'cat.growth.title':'Growth & Marketing',
      'cat.growth.intro':'And the rest: client account management, Meta Ads campaigns, e-commerce and growth strategy.',
      'work.label':'REAL PROJECTS · iVISION AGENCY','work.more':'View project',
      'cat1':'DEVELOPMENT & SAAS','cat2':'AI & AUTOMATION','cat3':'GROWTH & E-COMMERCE','cat4':'SOCIAL MEDIA MARKETING',
      'c1':'Dubai real-estate website: immersive hero, opportunities, journal and contact.',
      'c2':'AI chat assistant for businesses: replies in French and Darja, demo and client area.',
      'c3':'Digital loyalty product: smart QR codes, secure validation and real-time notifications.',
      'c4':'Social media management for the club: match-day posters, compositing, light and typography.',
      'about.tag':'ABOUT','about.l1':'One profile,','about.l2':'six crafts.','about.role':'Founder & CEO · iVISION Agency',
      'about.text':'CEO & Founder of iVISION Agency — also CEO of Sawtify and eFOLIO. SaaS development, AI automation and growth for 40+ client accounts. Art direction and visual production since 2018.',
      'cv.toggle':'Background & skills','cv.hide':'Hide background','cv.exp':'EXPERIENCE',
      'cv.e1':'Founder & Marketing Manager · iVISION Agency (40+ client accounts)',
      'cv.e2':'Freelance Developer & SaaS Builder · custom web applications',
      'cv.e3date':'June 2024 —','cv.e3':'Art Director · MS Cherchell (football club)',
      'cv.e4':'Graphic Designer · JIL-FM (national radio)',
      'cv.e5':'Media Manager · Club MSC',
      'cv.e6':'Freelance Graphic Designer, Video Editor & Videographer',
      'cv.projectsLabel':'PROJECTS','cv.projects':'RAWDHA+ · Fidali · MOVESMART (Dubai) · Influnzy',
      'cv.skills':'SKILLS',
      'cv.s1t':'Dev','cv.s1':'React · TypeScript · Next.js · Vite · Tailwind · Python · Supabase · PostgreSQL · REST APIs · GitHub · Vercel',
      'cv.s2t':'AI','cv.s2':'AI agents · prompt engineering · fine-tuning · RAG · Claude Code · LLM APIs · Edge Functions · pg_cron · webhooks',
      'cv.s3t':'Growth','cv.s3':'Meta Ads · GA4 · conversion funnels · Shopify · cash on delivery · Fidali',
      'cv.s4t':'Creative','cv.s4':'Art direction · visual identity · UI/UX · photography · video · Photoshop · Illustrator · InDesign · Premiere Pro · After Effects · CapCut · Sony Vegas',
      'cv.edu':'EDUCATION & LANGUAGES',
      'cv.edu1':'Higher Technician Diploma in Computer Science, Database Management — INSFP Bousmail, 2021',
      'cv.edu2':'Internship certificate in graphic design & video editing — Ministry of Higher Education, Algeria, 2022',
      'cv.edu3':'Claude 101 & Claude Code in Action — Anthropic Education',
      'cv.lang':'Arabic: native · French: fluent · English: professional',
      'cv.linksLabel':'PORTFOLIOS','cv.link1':'Websites ↗','cv.link2':'Social & video ↗',
      'folio.label':'PORTFOLIO — iVISION AGENCY','folio.meta':'REAL SCREENSHOTS','show.title':'Showcase.','show.count':'studio captures','show.cta':'See the captures',
      'folio.t1':'Real projects,','folio.t2':'in the wild.',
      'folio.intro':'A selection of sites and creative work from the iVISION studio. Click a screenshot to open the project.',
      'folio.btn1':'Full web portfolio','folio.btn2':'Social & video portfolio','folio.visit':'View project ↗',
      'cv.download':'Download résumé (PDF)',
      'contact.tag':'CONTACT','contact.title':'Let’s talk.','contact.phone':'Or call','contact.intro':'A project, an idea, a collaboration? Drop me a line — I reply fast.','contact.ctaMail':'Write an email','contact.ctaBook':'Book a call','contact.bookTitle':'Book a call','contact.bookIntro':'Pick a slot below — I’ll confirm right away.','contact.bookOpen':'Open the calendar full screen','contact.locationLabel':'Based in','contact.telLabel':'Phone','contact.ctaCall':'Call','contact.formTitle':'Write to me directly','contact.formIntro':'Got a project in mind? Drop me a message here — I reply within 24h.','contact.formName':'Name','contact.formEmail':'Email','contact.formMessage':'Message','contact.formPhName':'Your name','contact.formPhEmail':'you@email.com','contact.formPhMsg':'Hi Abdelmalek, I have a project…','contact.formSend':'Send message','contact.formSending':'Sending…','contact.formOk':'Thank you! Your message is on its way — I’ll get back to you fast.','contact.formErr':'Oops, sending failed. Email me directly at abdelmaleklabbaci01@gmail.com','contact.waOff':'Unavailable for now','contact.waOffNote':'Please use email or the form below',
      'footer.top':'Back to top','footer.note':'Founder & CEO · iVISION · Sawtify · eFOLIO','footer.tagline':'Code · AI · Growth · Image',
      'ui.localtime':'LOCAL TIME','wa.label':'Chat with me'
    }
  };

  let lang = 'fr';
  try { lang = localStorage.getItem('pf2-lang') === 'en' ? 'en' : 'fr'; } catch (e) {}

  function applyLang(next) {
    lang = next;
    root.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key in dict) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (key in dict) el.placeholder = dict[key];
    });
    const panel = document.getElementById('cvPanel');
    if (panel && panel.classList.contains('is-open')) {
      const lbl = document.querySelector('.cv-toggle__label');
      if (lbl) lbl.textContent = dict['cv.hide'];
    }
    const btn = document.getElementById('langToggle');
    if (btn) {
      btn.textContent = lang === 'fr' ? 'EN' : 'FR';
      const label = lang === 'fr' ? 'Switch to English' : 'Passer en français';
      btn.title = label; btn.setAttribute('aria-label', label);
    }
    document.querySelectorAll('[data-set-lang]').forEach(b => {
      const active = b.dataset.setLang === lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    updateClock();
    try { localStorage.setItem('pf2-lang', lang); } catch (e) {}
  }

  /* ---------------------------------------------------------
     1b. Formulaire de contact (FormSubmit AJAX -> e-mail direct)
     --------------------------------------------------------- */
  function setupBookingFab() {
    const fab = document.getElementById('bookFab');
    const modal = document.getElementById('bookModal');
    const frame = document.getElementById('bookFrame');
    if (!fab || !modal) return;
    let lastFocus = null;
    function open() {
      if (frame && !frame.getAttribute('src')) frame.setAttribute('src', frame.dataset.src);
      lastFocus = document.activeElement;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      const c = modal.querySelector('.book-modal__close');
      if (c) c.focus({ preventScroll: true });
    }
    function close() {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    fab.addEventListener('click', open);
    modal.querySelectorAll('[data-book-close]').forEach(el => el.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });
    const booking = document.getElementById('booking');
    if (booking && 'IntersectionObserver' in window) {
      new IntersectionObserver((es) => es.forEach(en => fab.classList.toggle('is-hidden', en.isIntersecting)), { threshold: 0.12 }).observe(booking);
    }
  }
  function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    const status = document.getElementById('cfStatus');
    const btn = form.querySelector('button[type="submit"]');
    const btnLabel = btn ? btn.querySelector('[data-i18n="contact.formSend"]') : null;
    const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.fr[k] || k;
    const fld = (n) => form.querySelector('[name="' + n + '"]');
    function submitClassic(d) {
      let iframe = document.querySelector('iframe[name="cfFallbackFrame"]');
      if (!iframe) {
        iframe = document.createElement('iframe');
        iframe.name = 'cfFallbackFrame';
        iframe.style.display = 'none';
        iframe.setAttribute('aria-hidden', 'true');
        iframe.setAttribute('tabindex', '-1');
        document.body.appendChild(iframe);
      }
      const f = document.createElement('form');
      f.method = 'POST';
      f.action = 'https://formsubmit.co/abdelmaleklabbaci01@gmail.com';
      f.target = 'cfFallbackFrame';
      f.style.display = 'none';
      const add = (n, v) => { const i = document.createElement('input'); i.type = 'hidden'; i.name = n; i.value = v; f.appendChild(i); };
      add('name', d.name); add('email', d.email); add('message', d.message);
      add('_subject', d._subject); add('_captcha', 'false');
      add('_url', (location.origin && location.origin !== 'null' ? location.origin + location.pathname : location.href));
      document.body.appendChild(f);
      f.submit();
      f.remove();
    }
    function setStatus(msg, kind) {
      if (!status) return;
      status.textContent = msg;
      status.classList.toggle('is-ok', kind === 'ok');
      status.classList.toggle('is-err', kind === 'err');
    }
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const honey = fld('_honey');
      if (honey && honey.value) { setStatus(t('contact.formOk'), 'ok'); form.reset(); return; }
      const data = {
        name: fld('name').value.trim(),
        email: fld('email').value.trim(),
        message: fld('message').value.trim(),
        _subject: 'Portfolio MLK — Nouveau message',
        _captcha: 'false'
      };
      if (btn) btn.disabled = true;
      if (btnLabel) btnLabel.textContent = t('contact.formSending');
      setStatus('', '');
      try {
        const res = await fetch('https://formsubmit.co/ajax/abdelmaleklabbaci01@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data)
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !(json.success === true || json.success === 'true')) throw new Error('send failed');
        setStatus(t('contact.formOk'), 'ok');
        form.reset();
      } catch (err) {
        try {
          submitClassic(data);
          setStatus(t('contact.formOk'), 'ok');
          form.reset();
        } catch (e2) {
          setStatus(t('contact.formErr'), 'err');
        }
      } finally {
        if (btn) btn.disabled = false;
        if (btnLabel) btnLabel.textContent = t('contact.formSend');
      }
    });
    const bookBtn = document.querySelector('.contact-hero__ghost');
    const booking = document.getElementById('booking');
    if (bookBtn && booking) {
      bookBtn.addEventListener('click', (e) => {
        e.preventDefault();
        booking.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  /* ---------------------------------------------------------
     2. Identité & liens (config.js)
     --------------------------------------------------------- */
  function bindConfig() {
    const parts = (SITE.name || '').trim().split(/\s+/).filter(Boolean);
    const firstName = parts[0] || '';
    const lastName = parts.length > 1 ? parts.slice(1).join(' ') + '.' : '';
    const map = {
      name:SITE.name, role:SITE.role, email:SITE.email, location:SITE.location,
      year:SITE.year, phone:SITE.phone, firstName, lastName
    };
    document.querySelectorAll('[data-bind]').forEach(el => {
      const k = el.getAttribute('data-bind');
      if (map[k] !== undefined) el.textContent = map[k];
    });
    document.querySelectorAll('[data-bind-href]').forEach(el => {
      const k = el.getAttribute('data-bind-href');
      if (k === 'email') el.setAttribute('href', 'mailto:' + (SITE.email || '#'));
      else if (k === 'phoneHref') el.setAttribute('href', 'tel:' + (SITE.phoneHref || SITE.phone || ''));
      else if (k === 'cv') el.setAttribute('href', SITE.cv || 'assets/RESUMEanglais.pdf');
      else if (k === 'portfolioSites') el.setAttribute('href', SITE.portfolioSites || 'https://ivision.agency/');
      else if (k === 'portfolioSocial') el.setAttribute('href', SITE.portfolioSocial || 'https://ivision.agency/');
      else if (k === 'agency') el.setAttribute('href', SITE.agency || 'https://ivision.agency/');
    });
    if (SITE.seoTitle) document.title = SITE.seoTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && SITE.seoDescription) meta.setAttribute('content', SITE.seoDescription);

    const box = document.getElementById('socials');
    if (box && Array.isArray(SITE.socials)) {
      box.innerHTML = '';
      SITE.socials.forEach(s => {
        const a = document.createElement('a');
        a.href = s.url || '#';
        a.textContent = s.label;
        if (s.download) a.setAttribute('download', '');
        else if (s.url && /^https?:/.test(s.url)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        box.appendChild(a);
      });
    }

    const grid = document.getElementById('captureGrid');
    if (grid && Array.isArray(SITE.captures)) {
      grid.innerHTML = '';
      SITE.captures.forEach(c => {
        const a = document.createElement('a');
        a.className = 'cap-card line';
        a.setAttribute('data-anim', '');
        a.href = c.url || '#';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        const frame = document.createElement('div');
        frame.className = 'cap-card__img';
        if (Array.isArray(c.thumbs) && c.thumbs.length) {
          const col = document.createElement('div');
          col.className = 'cap-collage cap-collage--' + Math.min(c.thumbs.length, 8);
          c.thumbs.slice(0, 8).forEach(id => {
            const im = document.createElement('img');
            im.src = 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(id) + '&sz=w500';
            im.alt = 'Visuel ' + c.label;
            im.loading = 'lazy';
            col.appendChild(im);
          });
          frame.appendChild(col);
        } else {
          const im = document.createElement('img');
          im.src = 'assets/img/' + c.img;
          im.alt = 'Capture réelle du projet ' + c.label;
          im.loading = 'lazy';
          frame.appendChild(im);
        }
        const tag = document.createElement('span');
        tag.className = 'shot__tag';
        tag.textContent = c.tag || c.label;
        frame.appendChild(tag);
        const meta = document.createElement('div');
        meta.className = 'cap-card__meta';
        const strong = document.createElement('strong');
        strong.textContent = c.label;
        const span = document.createElement('span');
        span.setAttribute('data-i18n', 'folio.visit');
        span.textContent = I18N[lang]['folio.visit'];
        meta.append(strong, span);
        a.append(frame, meta);
        grid.appendChild(a);
      });
    }

    /* --- Réalisations détaillées par métier (config.showcase) --- */
    const realBody = document.getElementById('realBody');
    if (realBody && SITE.showcase) {
      const esc = s => String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
      const resolveUrl = u => {
        if (!u) return '';
        if (u === 'portfolioSites') return SITE.portfolioSites || 'https://ivision.agency/portfolio-sites-web-algerie.html';
        if (u === 'portfolioSocial') return SITE.portfolioSocial || 'https://ivision.agency/portfolio-social-media-algerie.html';
        return u;
      };
      const initials = name => (String(name || '?').trim().split(/[\s—×-]+/).filter(Boolean)
        .slice(0, 2).map(w => w.charAt(0)).join('') || '?').toUpperCase();
      const cats = [
        { key: 'lead',   num: '01' },
        { key: 'dev',    num: '02' },
        { key: 'ai',     num: '03' },
        { key: 'video',  num: '04' },
        { key: 'design', num: '05' },
        { key: 'growth', num: '06' }
      ];
      let html = '';
      cats.forEach(cat => {
        const items = Array.isArray(SITE.showcase[cat.key]) ? SITE.showcase[cat.key] : [];
        if (!items.length) return;
        html += '<div class="real-cat" id="cat-' + cat.key + '">';
        html += '<div class="real-cat__head" data-anim>';
        html += '<span class="real-cat__num">' + cat.num + '</span>';
        html += '<div class="real-cat__titles">';
        html += '<h3 class="real-cat__title" data-i18n="cat.' + cat.key + '.title">' + esc(I18N[lang]['cat.' + cat.key + '.title'] || cat.key) + '</h3>';
        html += '<p class="real-cat__intro" data-i18n="cat.' + cat.key + '.intro">' + esc(I18N[lang]['cat.' + cat.key + '.intro'] || '') + '</p>';
        html += '</div>';
        html += '<span class="real-cat__count">' + items.length + '</span>';
        html += '</div>';
        if (cat.key === 'video' || cat.key === 'design') {
          html += '<div class="real-cat__bar"><button type="button" class="view-toggle" data-view-toggle="' + cat.key + '">'
            + '<span class="view-toggle__icon" aria-hidden="true"></span>'
            + '<span class="view-toggle__label" data-i18n="real.pano">' + esc(I18N[lang]['real.pano'] || 'Panorama') + '</span></button></div>';
        }
        html += '<div class="real-grid real-grid--' + cat.key + '">';
        items.forEach(it => {
          const url = resolveUrl(it.url);
          const tag = url ? 'a' : 'article';
          const ctaKey = cat.key === 'video' ? 'real.watch' : 'real.view';
          let media = '';
          if (it.thumb) {
            media = '<div class="real-card__media real-card__media--thumb">'
              + '<img src="https://drive.google.com/thumbnail?id=' + encodeURIComponent(it.thumb) + '&sz=w600" alt="' + esc(it.name) + '" loading="lazy" decoding="async">'
              + (cat.key === 'video' ? '<span class="real-play" aria-hidden="true">▶</span>' : '')
              + '</div>';
          } else if (it.img) {
            media = '<div class="real-card__media real-card__media--img">'
              + '<img src="assets/img/' + esc(it.img) + '" alt="Capture du projet ' + esc(it.name) + '" loading="lazy" decoding="async">'
              + (it.ceoBadge ? '<span class="real-ceo"><span class="real-ceo__avatar"><img src="assets/img/abdelmalek-portrait.webp?v=20261222b" alt=""></span><span class="real-ceo__label" data-i18n="about.role">' + esc(I18N[lang]['about.role'] || '') + '</span></span>' : '')
              + '</div>';
          } else if (cat.key === 'dev') {
            media = '<div class="real-card__media real-card__media--mono" aria-hidden="true"><span>' + esc(initials(it.name)) + '</span></div>';
          }
          const chips = Array.isArray(it.features) && it.features.length
            ? '<ul class="real-chips">' + it.features.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul>' : '';
          html += '<' + tag + ' class="real-card" data-anim'
            + (url ? ' href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"' : '') + '>'
            + media
            + '<div class="real-card__body">'
            + (it.type ? '<span class="real-card__type">' + esc(it.type) + '</span>' : '')
            + '<h4 class="real-card__name">' + esc(it.name) + '</h4>'
            + (it.desc ? '<p class="real-card__desc">' + esc(it.desc) + '</p>' : '')
            + chips
            + (url ? '<span class="real-card__cta" data-i18n="' + ctaKey + '">' + esc(I18N[lang][ctaKey] || '') + '</span>' : '')
            + '</div></' + tag + '>';
        });
        html += '</div></div>';
      });
      realBody.innerHTML = html;
      setupViewToggle();
      realBody.querySelectorAll('img').forEach(im => {
        im.addEventListener('error', () => {
          const m = im.closest('.real-card__media');
          if (m) m.classList.add('is-empty');
          im.remove();
        }, { once: true });
      });

      /* Tous les projets sur la page Projets Réels : mêmes cartes, tous métiers */
      const allGrid = document.getElementById('allProjectsGrid');
      if (allGrid) {
        const ALL_GROUPS = [
          { key:'grands', cats:['lead','dev','ai'] },
          { key:'videos', cats:['video'] },
          { key:'designs', cats:['design'] },
          { key:'reste', cats:['growth'] }
        ];
        let allHtml = '';
        ALL_GROUPS.forEach((group, gi) => {
          const groupCats = group.cats.map(k => cats.find(c => c.key === k)).filter(Boolean);
          const groupCount = groupCats.reduce((n, c) => n + (Array.isArray(SITE.showcase[c.key]) ? SITE.showcase[c.key].length : 0), 0);
          allHtml += '<div class="all-projects__group" data-group="' + group.key + '">';
          allHtml += '<div class="all-projects__group-head"><span class="all-projects__group-num">0' + (gi + 1) + '</span><h3 class="all-projects__group-title" data-i18n="grp.' + group.key + '">' + esc(I18N[lang]['grp.' + group.key] || group.key) + '</h3><span class="all-projects__group-count">' + groupCount + ' <span data-i18n="craft.projects">' + esc(I18N[lang]['craft.projects'] || '') + '</span></span></div>';
          allHtml += '<div class="all-projects__grid real-grid">';
          groupCats.forEach(cat => {
            const items = Array.isArray(SITE.showcase[cat.key]) ? SITE.showcase[cat.key] : [];
            items.forEach(it => {
              const url = resolveUrl(it.url);
              const tag = url ? 'a' : 'article';
              const ctaKey = cat.key === 'video' ? 'real.watch' : 'real.view';
              let media = '';
              if (it.thumb) {
                media = '<div class="real-card__media real-card__media--thumb">'
                  + '<img src="https://drive.google.com/thumbnail?id=' + encodeURIComponent(it.thumb) + '&sz=w600" alt="' + esc(it.name) + '" loading="lazy" decoding="async">'
                  + (cat.key === 'video' ? '<span class="real-play" aria-hidden="true">▶</span>' : '')
                  + '</div>';
              } else if (it.img) {
                media = '<div class="real-card__media real-card__media--img"><img src="assets/img/' + esc(it.img) + '" alt="Capture du projet ' + esc(it.name) + '" loading="lazy" decoding="async">' + (it.ceoBadge ? '<span class="real-ceo"><span class="real-ceo__avatar"><img src="assets/img/abdelmalek-portrait.webp?v=20261222b" alt=""></span><span class="real-ceo__label" data-i18n="about.role">' + esc(I18N[lang]['about.role'] || '') + '</span></span>' : '') + '</div>';
              } else {
                media = '<div class="real-card__media real-card__media--mono" aria-hidden="true"><span>' + esc(initials(it.name)) + '</span></div>';
              }
              const chips = Array.isArray(it.features) && it.features.length
                ? '<ul class="real-chips">' + it.features.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul>' : '';
              const typeHtml = it.type
                ? '<span class="real-card__type">' + esc(it.type) + '</span>'
                : '<span class="real-card__type" data-i18n="cat.' + cat.key + '.title">' + esc(I18N[lang]['cat.' + cat.key + '.title'] || cat.key) + '</span>';
              allHtml += '<' + tag + ' class="real-card all-projects__card" data-craft="' + cat.key + '" data-anim'
                + (url ? ' href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"' : '') + '>'
                + media
                + '<div class="real-card__body">'
                + typeHtml
                + '<h4 class="real-card__name">' + esc(it.name) + '</h4>'
                + (it.desc ? '<p class="real-card__desc">' + esc(it.desc) + '</p>' : '')
                + chips
                + (url ? '<span class="real-card__cta" data-i18n="' + ctaKey + '">' + esc(I18N[lang][ctaKey] || '') + '</span>' : '')
                + '</div></' + tag + '>';
            });
          });
          allHtml += '</div></div>';
        });
        allGrid.innerHTML = allHtml;
        allGrid.querySelectorAll('img').forEach(im => {
          im.addEventListener('error', () => {
            const m = im.closest('.real-card__media');
            if (m) m.classList.add('is-empty');
            im.remove();
          }, { once: true });
        });
      }
    }
  }
  bindConfig();

  /* ---------------------------------------------------------
     3. Header, progression, langue, menu
     --------------------------------------------------------- */
  /* Nom compact sur mobile (prénom seul) ou complet — piloté en inline pour rester robuste même si un vieux style.css est servi en cache */
  const brandFull = document.querySelector('.brand__full');
  const brandShort = document.querySelector('.brand__short');
  function syncBrandName() {
    if (!brandFull || !brandShort) return;
    const compact = window.matchMedia('(max-width:900px)').matches;
    brandFull.style.display = compact ? 'none' : '';
    brandShort.style.display = compact ? '' : 'none';
  }
  window.addEventListener('resize', syncBrandName, { passive:true });

  const header = document.getElementById('header');
  const bar = document.getElementById('progressBar');
  const menuBtn = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  const heroImg = document.querySelector('.hero__media img');
  let ticking = false;

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (heroImg && !reduceMotion && !window.matchMedia('(max-width:900px)').matches) {
      const hy = Math.min(y, window.innerHeight);
      heroImg.style.objectPosition = 'center ' + (28 + hy * 0.008).toFixed(2) + '%';
    }
    const menuOpen = menu.classList.contains('is-open');
    header.classList.toggle('is-solid', y > 40 || menuOpen);
    syncReveals();
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive:true });

  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? (lang === 'fr' ? 'Fermer le menu' : 'Close menu') : (lang === 'fr' ? 'Ouvrir le menu' : 'Open menu'));
    menu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
    header.classList.toggle('is-solid', open || window.scrollY > 40);
  }
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.getElementById('langToggle').addEventListener('click', () => { applyLang(lang === 'fr' ? 'en' : 'fr'); route(); });
  document.querySelectorAll('[data-set-lang]').forEach(b => b.addEventListener('click', () => { applyLang(b.dataset.setLang); route(); }));

  /* ---------------------------------------------------------
     4. Parcours dépliable
     --------------------------------------------------------- */
  const cvToggle = document.getElementById('cvToggle');
  const cvPanel = document.getElementById('cvPanel');
  function setCv(open) {
    cvToggle.classList.toggle('is-open', open);
    cvToggle.setAttribute('aria-expanded', String(open));
    cvPanel.classList.toggle('is-open', open);
    cvPanel.inert = !open;
    cvPanel.setAttribute('aria-hidden', String(!open));
    const lbl = cvToggle.querySelector('.cv-toggle__label');
    if (lbl) lbl.textContent = open ? I18N[lang]['cv.hide'] : I18N[lang]['cv.toggle'];
  }
  cvToggle.addEventListener('click', () => setCv(!cvPanel.classList.contains('is-open')));

  /* ---------------------------------------------------------
     5. Index : aperçu au survol + saut vers le projet
     --------------------------------------------------------- */
  const rows = [...document.querySelectorAll('.index-row')];
  const preview = document.getElementById('preview');
  const previewImg = document.getElementById('previewImg');
  const previewCollage = document.getElementById('previewCollage');
  /* Filmmaking : collage des 6 premières vraies vidéos (miniatures du portfolio) */
  const videoThumbs = ((SITE.showcase && SITE.showcase.video) || []).filter(it => it.thumb).slice(0, 6);
  if (previewCollage && videoThumbs.length) {
    previewCollage.innerHTML = videoThumbs.map(it =>
      '<span class="preview__cell"><img src="https://drive.google.com/thumbnail?id=' + encodeURIComponent(it.thumb) + '&sz=w500" alt="" loading="lazy" decoding="async"></span>'
    ).join('');
  }
  /* Ordre de l'index : lead, dev, ai, video, design, growth — les liens
     pointent vers #cat-* (scroll fluide natif + scroll-margin en CSS). */
  const images = ['lead-preview.webp','dev-preview.webp','ai-preview.webp','video-preview.webp','design-preview.webp','growth-preview.webp'];
  /* Préchargement : l'aperçu doit répondre instantanément au survol */
  images.forEach(src => { const im = new Image(); im.src = 'assets/img/' + src + '?v=6'; });

  rows.forEach(row => {
    const i = Number(row.dataset.index);
    if (finePointer && !reduceMotion) {
      row.addEventListener('mouseenter', () => {
        if (i === 3 && previewCollage && previewCollage.children.length) {
          previewImg.style.display = 'none';
          previewCollage.hidden = false;
        } else {
          if (!images[i]) return;
          previewCollage.hidden = true;
          previewImg.style.display = '';
          previewImg.src = 'assets/img/' + images[i] + '?v=6';
        }
        preview.classList.add('is-on');
      });
      row.addEventListener('mouseleave', () => preview.classList.remove('is-on'));
      row.addEventListener('mousemove', e => {
        preview.style.left = e.clientX + 'px';
        preview.style.top = e.clientY + 'px';
      });
    }
  });

  /* ---------------------------------------------------------
     7. Révélations + nav active
     --------------------------------------------------------- */
  const revealEls = [...document.querySelectorAll('[data-reveal], [data-anim], .index-row')];
  document.querySelectorAll('section, footer').forEach(sec => {
    [...sec.querySelectorAll('[data-anim]')].forEach((el, i) => {
      el.style.setProperty('--d', Math.min(i * 70, 350) + 'ms');
    });
  });
  function syncReveals() {
    revealEls.forEach(el => {
      if (el.classList.contains('is-visible') || el.offsetParent === null) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.15) el.classList.add('is-visible');
    });
  }
  function initSpotlight() {
    if (!finePointer || reduceMotion) return;
    document.querySelectorAll('.cap-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      }, { passive:true });
    });
  }
  if ('IntersectionObserver' in window && !reduceMotion) {
    const rev = new IntersectionObserver((entries, obs) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); } });
    }, { threshold:0.12, rootMargin:'0px 0px -6% 0px' });
    revealEls.forEach(el => rev.observe(el));
    window.addEventListener('resize', syncReveals, { passive:true });

  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------------------------------------------------------
     8. Heure locale
     --------------------------------------------------------- */
  function updateClock() {
    const el = document.getElementById('localTime');
    if (!el) return;
    try {
      const t = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', {
        hour:'2-digit', minute:'2-digit', hour12:false, timeZone:SITE.timezone || 'Africa/Algiers'
      }).format(new Date());
      el.textContent = `${I18N[lang]['ui.localtime']} ${t}`;
    } catch (e) { el.textContent = ''; }
  }
  setInterval(updateClock, 30000);

  /* Filtres de la grille "Tous les projets" (page Projets Réels) */
  const filterChips = [...document.querySelectorAll('.all-projects__chip')];
  filterChips.forEach(chip => chip.addEventListener('click', () => {
    filterChips.forEach(c => {
      const on = c === chip;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    const f = chip.dataset.filter;
    let visibleCount = 0;
    document.querySelectorAll('.all-projects__card').forEach(card => {
      const show = f === 'all' || card.dataset.craft === f;
      card.classList.toggle('is-filtered-out', !show);
      if (show) visibleCount++;
    });
    document.querySelectorAll('.all-projects__group').forEach(g => {
      const anyVisible = [...g.querySelectorAll('.all-projects__card')].some(c => !c.classList.contains('is-filtered-out'));
      g.classList.toggle('is-filtered-out', !anyVisible);
    });
    const empty = document.getElementById('allProjectsEmpty');
    if (empty) empty.hidden = visibleCount > 0;
    requestAnimationFrame(syncReveals);
  }));

  /* ---------------------------------------------------------
     Routeur multi-pages : Accueil (hero + Six Crafts) / Projets / Réalisations / À propos / Contact
     --------------------------------------------------------- */
  const pageSections = [...document.querySelectorAll('main [data-page]')];
  const pageBySectionId = { hero:'home', index:'home', work:'projets', workMobile:'projets', allProjects:'projets', portfolio:'realisations', craftHub:'realisations', about:'apropos', contact:'contact' }; // compatibilité anciens liens #section
  const routePage = { '':'home', '/':'home', '/projets':'projets', '/realisations':'realisations', '/apropos':'apropos', '/contact':'contact' };
  const pageTitles = {
    fr:{ home:'Abdelmalek Labbaci — Accueil', projets:'Projets Réels — Abdelmalek Labbaci', realisations:'Réalisations — Abdelmalek Labbaci', apropos:'À propos — Abdelmalek Labbaci', contact:'Contact — Abdelmalek Labbaci' },
    en:{ home:'Abdelmalek Labbaci — Home', projets:'Real Projects — Abdelmalek Labbaci', realisations:'Showcase — Abdelmalek Labbaci', apropos:'About — Abdelmalek Labbaci', contact:'Contact — Abdelmalek Labbaci' }
  };
  /* Une page par craft : #/craft/lead, #/craft/dev, #/craft/ai, #/craft/video, #/craft/design, #/craft/growth */
  const CRAFTS = [
    { key:'lead', num:'01', p:'p0' },
    { key:'dev', num:'02', p:'p1' },
    { key:'ai', num:'03', p:'p2' },
    { key:'video', num:'04', p:'p5' },
    { key:'design', num:'05', p:'p4' },
    { key:'growth', num:'06', p:'p3' }
  ];
  let currentPage = '';
  let currentCraft = '';
  function craftIndex(key) { return CRAFTS.findIndex(c => c.key === key); }
  /* Hero Filmmaking : collage des 6 premières vraies vidéos (miniatures Drive du portfolio) */
  const craftHeroCollage = document.getElementById('craftHeroCollage');
  if (craftHeroCollage && typeof videoThumbs !== 'undefined' && videoThumbs.length) {
    craftHeroCollage.innerHTML = videoThumbs.map(it =>
      '<span class="preview__cell"><img src="https://drive.google.com/thumbnail?id=' + encodeURIComponent(it.thumb) + '&sz=w500" alt="" loading="lazy" decoding="async"></span>'
    ).join('');
  }
  function fillCraftHero(key) {
    const i = craftIndex(key); if (i < 0) return;
    const c = CRAFTS[i];
    const items = (SITE.showcase && SITE.showcase[key]) || [];
    const dict = I18N[lang] || I18N.fr;
    const titleEl = document.getElementById('craftHeroTitle');
    const introEl = document.getElementById('craftHeroIntro');
    if (titleEl) { titleEl.dataset.i18n = c.p; titleEl.textContent = dict[c.p] || c.key; }
    if (introEl) { introEl.dataset.i18n = 'cat.' + key + '.intro'; introEl.textContent = dict['cat.' + key + '.intro'] || ''; }
    const eb = document.getElementById('craftHeroEyebrow'); if (eb) eb.textContent = 'CRAFT ' + c.num + ' / 06';
    const big = document.getElementById('craftHeroBig'); if (big) big.textContent = c.num;
    const cnt = document.getElementById('craftHeroCount'); if (cnt) cnt.textContent = items.length;
    const img = document.getElementById('craftHeroImg');
    const collage = document.getElementById('craftHeroCollage');
    if (key === 'video' && collage && collage.children.length) {
      collage.hidden = false;
      if (img) img.hidden = true;
    } else {
      if (collage) collage.hidden = true;
      if (img) { img.hidden = false; img.src = 'assets/img/' + images[i] + '?v=6'; img.alt = dict[c.p] || c.key; }
    }
    const cta = document.getElementById('craftHeroCta'); if (cta) cta.href = '#cat-' + key;
    const prev = CRAFTS[(i - 1 + CRAFTS.length) % CRAFTS.length];
    const next = CRAFTS[(i + 1) % CRAFTS.length];
    const pA = document.getElementById('craftPrev'), nA = document.getElementById('craftNext');
    const pT = document.getElementById('craftPrevTitle'), nT = document.getElementById('craftNextTitle');
    if (pA) pA.href = '#/craft/' + prev.key;
    if (nA) nA.href = '#/craft/' + next.key;
    if (pT) { pT.dataset.i18n = prev.p; pT.textContent = dict[prev.p] || prev.key; }
    if (nT) { nT.dataset.i18n = next.p; nT.textContent = dict[next.p] || next.key; }
    document.querySelectorAll('.real-cat').forEach(el => el.classList.toggle('is-selected', el.id === 'cat-' + key));
    const realSec = document.getElementById('craftDetail');
    if (realSec) realSec.classList.add('is-craft-view');
  }
  /* Fenêtre popup des détails d'une automation (mobile/tablette) */
  let aiModalEl = null;
  function openAiModal(card) {
    if (!aiModalEl) {
      aiModalEl = document.createElement('div');
      aiModalEl.className = 'ai-modal';
      aiModalEl.hidden = true;
      aiModalEl.innerHTML = '<div class="ai-modal__backdrop"></div>'
        + '<div class="ai-modal__box" role="dialog" aria-modal="true">'
        + '<button type="button" class="ai-modal__close" aria-label="Fermer">✕</button>'
        + '<span class="ai-modal__type"></span>'
        + '<h3 class="ai-modal__name"></h3>'
        + '<p class="ai-modal__desc"></p>'
        + '<ul class="ai-modal__chips"></ul>'
        + '<a class="ai-modal__cta" target="_blank" rel="noopener noreferrer" hidden></a>'
        + '</div>';
      document.body.appendChild(aiModalEl);
      const closeModal = () => { aiModalEl.hidden = true; document.body.style.overflow = ''; };
      aiModalEl.querySelector('.ai-modal__backdrop').addEventListener('click', closeModal);
      aiModalEl.querySelector('.ai-modal__close').addEventListener('click', closeModal);
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && aiModalEl && !aiModalEl.hidden) closeModal(); });
    }
    const q = s => aiModalEl.querySelector(s);
    q('.ai-modal__type').textContent = card.querySelector('.real-card__type')?.textContent || '';
    q('.ai-modal__name').textContent = card.querySelector('.real-card__name')?.textContent || '';
    q('.ai-modal__desc').textContent = card.querySelector('.real-card__desc')?.textContent || '';
    const chips = card.querySelector('.real-chips');
    q('.ai-modal__chips').innerHTML = chips ? chips.innerHTML : '';
    q('.ai-modal__chips').style.display = chips ? '' : 'none';
    const cta = q('.ai-modal__cta');
    if (card.tagName === 'A') {
      cta.href = card.href;
      cta.textContent = card.querySelector('.real-card__cta')?.textContent || 'Voir ↗';
      cta.hidden = false;
    } else {
      cta.hidden = true;
    }
    aiModalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  /* Vidéo & Design : visionneuse plein écran façon Reels — un projet à la fois, en grand */
  const reelEsc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const reelResolve = u => {
    if (!u) return '';
    if (u === 'portfolioSites') return SITE.portfolioSites || 'https://ivision.agency/portfolio-sites-web-algerie.html';
    if (u === 'portfolioSocial') return SITE.portfolioSocial || 'https://ivision.agency/portfolio-social-media-algerie.html';
    return u;
  };
  let reelCat = '';
  let reelInfoHidden = false;
  let reelLastFocus = null;
  function reelIndex() {
    const track = document.getElementById('reelTrack');
    if (!track || track.clientHeight === 0) return 0;
    return Math.round(track.scrollTop / track.clientHeight);
  }
  function resetInactivePlayers(activeIdx) {
    const track = document.getElementById('reelTrack');
    if (!track) return;
    const items = SITE.showcase[reelCat] || [];
    track.querySelectorAll('.reel-slide__media').forEach((m, i) => {
      if (i !== activeIdx && m.querySelector('.reel-embed') && items[i]) {
        m.innerHTML = reelMediaInner(reelCat, items[i]);
      }
    });
  }
  function updateReelCount() {
    const countEl = document.getElementById('reelCount');
    const prev = document.getElementById('reelPrev');
    const next = document.getElementById('reelNext');
    const items = SITE.showcase[reelCat] || [];
    const i = reelIndex();
    if (countEl) countEl.textContent = (i + 1) + ' / ' + items.length;
    if (prev) prev.disabled = i <= 0;
    if (next) next.disabled = i >= items.length - 1;
    resetInactivePlayers(i);
  }
  function reelGoTo(idx) {
    const track = document.getElementById('reelTrack');
    const items = SITE.showcase[reelCat] || [];
    if (!track || !items.length) return;
    const target = Math.max(0, Math.min(items.length - 1, idx));
    track.scrollTo({ top: target * track.clientHeight, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  function isReelOpen() {
    const v = document.getElementById('reelView');
    return !!v && !v.hidden;
  }
  function closeReelViewer() {
    const view = document.getElementById('reelView');
    if (!view) return;
    view.classList.remove('is-open');
    view.hidden = true;
    document.body.style.overflow = '';
    if (reelLastFocus && reelLastFocus.focus) reelLastFocus.focus({ preventScroll: true });
  }
  const REEL_PLAY = '<svg width="28" height="28" viewBox="0 0 24 24" fill="#0A0A0C" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  function reelMediaInner(key, it) {
    const src = it.thumb
      ? 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(it.thumb) + '&sz=w1000'
      : (it.img ? 'assets/img/' + it.img : '');
    if (!src) return '';
    let html = '<img src="' + reelEsc(src) + '" alt="' + reelEsc(it.name) + '" loading="lazy" decoding="async">';
    if (key === 'video' && it.thumb) {
      const watchLabel = (I18N[lang] && I18N[lang]['real.watchOnDrive']) || 'Watch on Drive';
      html += '<button type="button" class="reel-watch" data-video-id="' + reelEsc(it.thumb) + '" aria-label="' + reelEsc(watchLabel) + '">' + REEL_PLAY + '</button>';
    }
    return html;
  }
  function buildReelSlides(key) {
    const track = document.getElementById('reelTrack');
    if (!track) return;
    const items = Array.isArray(SITE.showcase[key]) ? SITE.showcase[key] : [];
    const hideLabel = (I18N[lang] || {})[reelInfoHidden ? 'real.show' : 'real.hide'] || (reelInfoHidden ? 'Afficher' : 'Cacher');
    track.innerHTML = items.map(it => {
      const url = reelResolve(it.url);
      const inner = reelMediaInner(key, it);
      const media = inner ? '<div class="reel-slide__media reel-slide__media--' + key + '">' + inner + '</div>' : '';
      return '<section class="reel-slide">' + media
        + '<div class="reel-slide__info">'
        + (it.type ? '<span class="reel-slide__type">' + reelEsc(it.type) + '</span>' : '')
        + '<h4 class="reel-slide__name">' + reelEsc(it.name) + '</h4>'
        + (it.desc ? '<p class="reel-slide__desc">' + reelEsc(it.desc) + '</p>' : '')
        + '<button type="button" class="reel-hide-btn" data-reel-hide>' + reelEsc(hideLabel) + '</button>'
        + '</div></section>';
    }).join('');
  }
  function openReelViewer(key, index) {
    const view = document.getElementById('reelView');
    const track = document.getElementById('reelTrack');
    if (!view || !track) return;
    if (reelCat !== key) { buildReelSlides(key); reelCat = key; }
    reelLastFocus = document.activeElement;
    view.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      view.classList.add('is-open');
      track.scrollTop = Math.max(0, (index || 0) * track.clientHeight);
      updateReelCount();
    });
    const closeBtn = document.getElementById('reelClose');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function setupViewToggle() {
    document.querySelectorAll('[data-view-toggle]').forEach(btn => {
      const key = btn.dataset.viewToggle;
      const icon = btn.querySelector('.view-toggle__icon');
      if (icon && !icon.innerHTML) icon.innerHTML = VIEW_ICONS.pano;
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => openReelViewer(key, 0));
    });
    ['video', 'design'].forEach(key => {
      const grid = document.querySelector('#cat-' + key + ' .real-grid');
      if (!grid || grid.dataset.reelBound) return;
      grid.dataset.reelBound = '1';
      grid.addEventListener('click', e => {
        const card = e.target.closest('.real-card');
        if (!card) return;
        e.preventDefault();
        const cards = [...grid.querySelectorAll('.real-card')];
        openReelViewer(key, cards.indexOf(card));
      });
    });
    const view = document.getElementById('reelView');
    if (view && !view.dataset.bound) {
      view.dataset.bound = '1';
      const track = document.getElementById('reelTrack');
      document.getElementById('reelClose')?.addEventListener('click', closeReelViewer);
      document.getElementById('reelPrev')?.addEventListener('click', () => reelGoTo(reelIndex() - 1));
      document.getElementById('reelNext')?.addEventListener('click', () => reelGoTo(reelIndex() + 1));
      view.addEventListener('click', e => { if (e.target === view) closeReelViewer(); });
      view.addEventListener('click', e => {
        if (!e.target.closest('[data-reel-hide]')) return;
        reelInfoHidden = !reelInfoHidden;
        view.classList.toggle('is-info-hidden', reelInfoHidden);
        view.querySelectorAll('[data-reel-hide]').forEach(b => {
          b.textContent = (I18N[lang] || {})[reelInfoHidden ? 'real.show' : 'real.hide'] || (reelInfoHidden ? 'Afficher' : 'Cacher');
        });
      });
      let ticking = false;
      track?.addEventListener('scroll', () => {
        if (ticking) return; ticking = true;
        requestAnimationFrame(() => { updateReelCount(); ticking = false; });
      }, { passive: true });
      track?.addEventListener('click', e => {
        const btn = e.target.closest('.reel-watch');
        if (!btn || !btn.dataset.videoId) return;
        const media = btn.closest('.reel-slide__media');
        const slide = btn.closest('.reel-slide');
        if (!media || !slide) return;
        const idx = [...track.children].indexOf(slide);
        const item = (SITE.showcase[reelCat] || [])[idx];
        media.innerHTML = '<iframe class="reel-embed" src="https://drive.google.com/file/d/' + encodeURIComponent(btn.dataset.videoId) + '/preview" title="' + reelEsc(item ? item.name : 'Vidéo') + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy" decoding="async"></iframe>';
      });
      document.addEventListener('keydown', e => {
        if (!isReelOpen()) return;
        if (e.key === 'Escape') closeReelViewer();
        else if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); reelGoTo(reelIndex() + 1); }
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); reelGoTo(reelIndex() - 1); }
      });
    }
  }

  /* AI Automation sur téléphone : on montre les 6 premières, bouton pour tout afficher */
  function setupAiMobileCut() {
    const cat = document.getElementById('cat-ai');
    if (!cat) return;
    cat.querySelectorAll('.real-card').forEach(card => {
      if (card.dataset.aiTap) return;
      card.dataset.aiTap = '1';
      card.addEventListener('click', e => {
        if (window.innerWidth > 1000) return; /* desktop : comportement normal */
        e.preventDefault(); /* mobile/tablette : fenêtre popup avec les détails */
        openAiModal(card);
      });
    });
    if (cat.querySelector('.ai-more-btn')) return;
    const cards = cat.querySelectorAll('.real-card');
    if (cards.length <= 6) return;
    cards.forEach((c, i) => { if (i >= 6) c.classList.add('ai-cut'); });
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ai-more-btn';
    btn.setAttribute('data-i18n', 'ai.more');
    btn.textContent = (I18N[lang] && I18N[lang]['ai.more']) || 'Voir toutes les automatisations';
    btn.addEventListener('click', () => {
      cat.querySelectorAll('.ai-cut').forEach(c => c.classList.remove('ai-cut'));
      btn.remove();
    });
    cat.appendChild(btn);
  }

  function showPage(page, anchorId, craftKey) {
    if (page === 'craft') { if (craftIndex(craftKey) < 0) page = 'home'; }
    else if (!routePage['/' + page] && page !== 'home') page = 'home';
    const same = page === currentPage && (page !== 'craft' || craftKey === currentCraft);
    currentPage = page;
    currentCraft = page === 'craft' ? craftKey : '';
    document.body.dataset.page = page;
    document.documentElement.dataset.page = page;
    pageSections.forEach(sec => sec.classList.toggle('page-off', sec.dataset.page !== page));
    const routeHash = page === 'craft' ? '#/realisations' : (page === 'home' ? '#/' : '#/' + page);
    document.querySelectorAll('.nav a[href^="#/"], .menu nav a[href^="#/"]').forEach(a => {
      a.classList.toggle('is-active', a.getAttribute('href') === routeHash);
    });
    if (page === 'craft') {
      fillCraftHero(craftKey);
      if (craftKey === 'ai') setupAiMobileCut();
      const c = CRAFTS[craftIndex(craftKey)];
      document.title = ((I18N[lang] && I18N[lang][c.p]) || c.key) + ' — Abdelmalek Labbaci';
    } else {
      document.title = (pageTitles[lang] && pageTitles[lang][page]) || 'Abdelmalek Labbaci — Portfolio';
    }
    if (anchorId) {
      requestAnimationFrame(syncReveals);
      const target = document.getElementById(anchorId);
      if (target && target.scrollIntoView) setTimeout(() => target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block:'start' }), 40);
    } else {
      if (!same) {
        // Retour en haut INSTANTANÉ (html a scroll-behavior:smooth : on le neutralise le temps du saut)
        const root = document.documentElement, prevSB = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        root.scrollTop = 0;
        root.style.scrollBehavior = prevSB;
      }
      requestAnimationFrame(syncReveals);
    }
  }
  function route() {
    const h = decodeURIComponent(location.hash || '');
    if (h === '#top') { document.documentElement.scrollTop = 0; return; }
    if (h === '#/crafts') { showPage('home', 'index'); return; }
    if (h.startsWith('#/craft/')) { showPage('craft', null, h.slice(8)); return; }
    if (h.startsWith('#/')) { showPage(routePage[h.slice(1)] || 'home', null); return; }
    const id = h.slice(1);
    if (id === 'realisations') { showPage('realisations', 'craftHub'); return; }
    if (id && id.startsWith('cat-') && document.getElementById(id)) { showPage('craft', id, id.slice(4)); return; }
    const legacyPage = pageBySectionId[id];
    if (legacyPage) { showPage(legacyPage, document.getElementById(id) ? id : null); return; }
    showPage('home', null);
  }
  window.addEventListener('hashchange', route);
  route();
  /* Clic sur le lien de la page déjà affichée : le hash ne change pas, on remonte en haut */
  document.querySelectorAll('a[href^="#/"]').forEach(a => a.addEventListener('click', () => {
    const href = a.getAttribute('href');
    if (href === location.hash || (href === '#/' && !location.hash)) {
      const root = document.documentElement, prevSB = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      root.scrollTop = 0;
      root.style.scrollBehavior = prevSB;
    }
  }));

  /* ---------------------------------------------------------
     9. Init
     --------------------------------------------------------- */
  initSpotlight();
  setupContactForm();
  setupBookingFab();
  applyLang(lang);
  setCv(false);
  onScroll();
  syncBrandName();
  requestAnimationFrame(syncReveals);
})();
