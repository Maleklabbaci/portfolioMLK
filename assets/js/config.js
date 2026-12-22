/* ============================================================
   ⚙️  Identité + liens réels — données du CV & d'ivision.agency
   ============================================================ */
window.SITE = {
  name: "Abdelmalek Labbaci",
  role: "CEO & Founder · iVISION · Sawtify · eFOLIO",
  email: "abdelmaleklabbaci01@gmail.com",
  phone: "+213 697 660 969",
  phoneHref: "+213697660969",
  linkedin: "https://linkedin.com/in/labbacimalek",
  location: "Alger, Algérie",
  timezone: "Africa/Algiers",
  cv: "assets/RESUMEanglais.pdf",
  year: 2026,

  // --- Agence & portfolios -------------------------------------
  agency: "https://ivision.agency/",
  portfolioSites: "https://ivision.agency/portfolio-sites-web-algerie.html",
  portfolioSocial: "https://ivision.agency/portfolio-social-media-algerie.html",

  // --- Liens du bas de page ------------------------------------
  socials: [
    { label: "iVISION Agency", url: "https://ivision.agency/" },
    { label: "Portfolio sites web", url: "https://ivision.agency/portfolio-sites-web-algerie.html" },
    { label: "Portfolio social & vidéo", url: "https://ivision.agency/portfolio-social-media-algerie.html" },
    { label: "LinkedIn",  url: "https://linkedin.com/in/labbacimalek" },
    { label: "E-mail",    url: "mailto:abdelmaleklabbaci01@gmail.com" },
    { label: "Téléphone", url: "tel:+213697660969" },
    { label: "CV (PDF)",  url: "assets/RESUMEanglais.pdf", download: true }
  ],

  // --- 12 captures RÉELLES (fichiers dans assets/img/) ---------
  // Sources : portfolios publics iVISION ci-dessus.
  // Quand l'adresse du site est « à confirmer » sur la source,
  // le lien renvoie vers la page portfolio iVISION correspondante.
  captures: [
    { img: "real-dc16.webp",       label: "DC16 X WYN",    url: "https://dc16.shop/" },
    { img: "real-whiteaura.webp",  label: "White Aura",    url: "https://white-aura.vercel.app/" },
    { img: "real-noura.webp",      label: "Cabinet Noura", url: "https://cabinet-noura.vercel.app/" },
    { img: "real-efolio.webp",     label: "eFOLIO",        url: "https://ivision.agency/portfolio-sites-web-algerie.html" },
    { label: "Eminora",       tag: "Social Media Marketing", thumbs: ["1JU3K4s7p5myTzKDtNdxrfbgv25TpHZOM", "1t6uRX4MK5P7NydLV7yW8A8qsQx99NjUA", "1L3PrxUlZv9cH-VB6oNJHLINN56yJzj0S", "1UR1BWK5aVQEbpEsyRDpHzGgU_KuYslCZ", "1IP4vBSBEp6B7fbsgTqa8JP0Dx7AwrTPY", "1IikpKrmE9IlhPov5kjQSaa1DDaKIsHh7", "1prllWOeuLkisk-h6DekTUZnnxux-nQAs", "1MDznQNL-nh5Pht1frim1-wB1bVBLrBMZ"], url: "https://ivision.agency/portfolio-social-media-algerie.html" },
    { img: "real-ivisionad.webp",  label: "iVISION AD",    url: "https://www.ivisionads.online/" },
    { img: "real-movesmart.webp",  label: "MoveSmart",     url: "https://movesmart-ecru.vercel.app/" },
    { img: "real-jawebflow.webp",  label: "JawebFlow",     url: "https://ivision.agency/portfolio-sites-web-algerie.html" },
    { img: "real-fidali.webp",     label: "Fidali",        url: "https://fidali.vercel.app/" },
    { label: "MS Cherchell",  tag: "Social Media Marketing", thumbs: ["1SWjuPVjABAoOoonM5XTPqhBy5Dklkqoh", "1Sl3TlqJur0BBMoA4Mstoo2GSVbhYer6y"], url: "https://ivision.agency/portfolio-social-media-algerie.html" },
    { img: "real-sawtify.webp",    label: "Sawtify",       url: "https://ivision.agency/portfolio-sites-web-algerie.html" },
    { label: "Bissan",        tag: "Social Media Marketing", thumbs: ["16UUQHdIdYNI7pTzxUaB1HapwgJdDSePw", "1GpGDNQDFU5s1nLzWS2_dC_fJU6Y3WLmN", "1Clw-ue7PB337rf4kmyhkAa_tcwl0oH0P", "1W9CjGuy_zhErTYVWAdcHvTkkZXDu4HVH", "1NtTJa2CKtiRRbyp1daY2Kyk_rePfDopM", "1IKm7FbNy_r6d0tVW-q3gjT9xZ6BcUzXT", "1_xhlxCg7bplCAmimXxx7Dap47ubWflD8", "1_2cAvxgXk9UkwjC1Kp-gjNphltP4nJw8"], url: "https://ivision.agency/portfolio-social-media-algerie.html" }
  ],

  // --- Réalisations détaillées par métier ----------------------
  // Données RÉELLES issues des portfolios iVISION (liens ci-dessus).
  // Pour ajouter / retirer une réalisation, édite simplement ces listes.
  // url : "portfolioSites" / "portfolioSocial" = lien du portfolio iVISION.
  showcase: {
    // 01 — Leadership & CEO : projets dirigés
    lead: [
      { name:"iVISION Agency", type:"Fondateur & CEO · Depuis 2025", img:"abdelmalek-portrait.webp", url:"https://ivision.agency/", desc:"L'agence que j'ai fondée et que je dirige : plus de 40 comptes clients accompagnés en stratégie, contenu et publicité, avec une équipe créative intégrée (dev, IA, vidéo, design, growth).", features:["40+ comptes clients","Stratégie & direction","Équipe créative intégrée"] },
      { name:"MoveSmart", type:"Projet dirigé · Immobilier Dubaï", img:"real-movesmart.webp", url:"https://movesmart-ecru.vercel.app/", desc:"Direction du projet de bout en bout : positionnement du produit, site vitrine immersif pour le marché de Dubaï et parcours vers la prise de contact.", features:["Direction de projet","Positionnement","Marché de Dubaï"] },
      { name:"Fidali", type:"Produit lancé · Fidélité digitale", img:"real-fidali.webp", url:"https://fidali.vercel.app/", desc:"Produit de fidélité digitale conçu et lancé sous ma direction : QR code intelligent, validation sécurisée et notifications temps réel.", features:["Produit lancé","QR code intelligent","Temps réel"] },
      { name:"JawebFlow", type:"Produit IA · Direction produit", img:"real-jawebflow.webp", url:"portfolioSites", desc:"Assistant IA pour entreprises piloté en direction produit : message clair, démo interactive et espace personnel pour les clients.", features:["Direction produit","Assistant IA","Démo interactive"] }
    ],

    // 02 — Développement : sites déjà développés
    dev: [
      { name:"MoveSmart", type:"Site vitrine · Immobilier Dubaï", img:"real-movesmart.webp", url:"https://movesmart-ecru.vercel.app/", desc:"Un grand visuel situe le projet à Dubaï. La navigation mène vers les opportunités, le journal et le contact.", features:["Présentation immersive","Opportunités","Journal","Prise de contact"] },
      { name:"JawebFlow", type:"Produit digital · Assistant IA", img:"real-jawebflow.webp", url:"portfolioSites", desc:"Une page d'accueil qui présente l'assistant de discussion aux entreprises, avec une explication rapide, une démo et un accès à l'espace personnel.", features:["Message d'accueil","Démo","Espace personnel"] },
      { name:"Fidali", type:"Produit digital · Fidélité", img:"real-fidali.webp", url:"https://fidali.vercel.app/", desc:"La page explique d'emblée l'idée du programme de fidélité et invite à découvrir ses fonctionnalités ou à commencer.", features:["Promesse expliquée","Fonctionnalités","Accès au produit"] },
      { name:"DC16 X WYN", type:"Boutique · Streetwear", img:"real-dc16.webp", url:"https://dc16.shop/", desc:"Une présentation de la collection autour de l'album Picasso : pochette, vinyle et récit de l'univers DC16 X WYN prolongent l'expérience de la boutique.", features:["Univers de collection","Page éditoriale","Parcours boutique"] },
      { name:"White Aura", type:"Boutique · Beauté", img:"real-whiteaura.webp", url:"https://white-aura.vercel.app/", desc:"Une photographie de marque et une invitation à explorer les produits ouvrent l'expérience de la boutique.", features:["Identité visuelle","Découverte des produits","Collections"] },
      { name:"Cabinet Noura", type:"Site vitrine · Gynécologie & obstétrique", img:"real-noura.webp", url:"https://cabinet-noura.vercel.app/", desc:"Un site apaisant pour un cabinet de gynécologie à Oran : accueil, présentation du cabinet, soins et prise de rendez-vous en un seul regard, en français comme en arabe.", features:["Prise de rendez-vous","Version FR / AR","Présentation du cabinet"] },
      { name:"eFOLIO", type:"Plateforme · Portfolios", img:"real-efolio.webp", url:"portfolioSites", desc:"Un espace pour créer et explorer des portfolios, introduit par un titre affirmé, une composition en deux volets et des accès directs aux créations.", features:["Portfolios en ligne","Création","Exploration"] },
      { name:"Sawtify", type:"Produit digital · Voix en darija", img:"real-sawtify.webp", url:"portfolioSites", desc:"Une interface dédiée à la voix en darija algérienne : le message d'accueil présente le produit et dirige vers un essai, les fonctionnalités, les tarifs et les questions fréquentes.", features:["Voix en darija","Essai","Tarifs & FAQ"] },
      { name:"iVISION AD", type:"Site web · Publicité", img:"real-ivisionad.webp", url:"https://www.ivisionads.online/", desc:"Le site vitrine de l'activité publicitaire d'iVISION : présentation, services et contact.", features:["Présentation","Services","Contact"] },
      { name:"Abdou Zouheir", type:"Portfolio personnel", url:"https://www.abdouzouheir.space/", desc:"Un portfolio personnel à découvrir en ligne.", features:["Portfolio en ligne"] },
      { name:"NSPEAR Agency", type:"Landing page · Formations en branding", url:"https://www.nspearagency.online/", desc:"Une landing page dédiée aux formations en branding.", features:["Landing page","Formations","Branding"] },
      { name:"Clinique El Chifa", type:"Site vitrine · Clinique pluridisciplinaire", url:"https://clinique-el-chifa-urgences.vercel.app/", desc:"Une clinique pluridisciplinaire à Hydra (Alger) présentée avec ses spécialités, ses urgences 24h/24 et sa réservation en ligne, dans une mise en page rassurante et lisible sur mobile.", features:["Urgences 24h/24","Spécialités","Réservation en ligne"] },
      { name:"iVISION", type:"Site de l'agence · Projet interne", url:"https://ivision.agency/", desc:"Notre propre site, présenté séparément des autres projets : une vitrine de l'identité d'iVISION avec un accès aux services, aux projets et au contact.", features:["Projet interne","Services","Projets"] }
    ],

    // 02 — AI Automation : automations déjà créées
    ai: [
      { name:"JawebFlow", type:"Assistant de discussion IA", url:"portfolioSites", desc:"Assistant de discussion pour entreprises : réponses en français et darija, démo et espace personnel.", features:["LLM APIs","RAG","Prompt engineering","Espace client"] },
      { name:"Sawtify", type:"Génération de voix IA en darija", url:"portfolioSites", desc:"Interface de génération de voix en darija algérienne avec essai, tarifs et FAQ.", features:["Text-to-Speech","Voix darija","API"] },
      { name:"Fidali", type:"Automatisation fidélité", url:"https://fidali.vercel.app/", desc:"QR code intelligent, validation sécurisée et notifications en temps réel pour un programme de fidélité digital.", features:["Supabase","Edge Functions","Webhooks","Temps réel"] },
      // Automations réelles déjà livrées (agent Telegram, facturation, auto-reply, chatbot widget, workflow, briefs…)
      { name:"Agent IA Telegram", type:"Agent IA · Pilotage Telegram", desc:"Agent IA contrôlé et piloté à distance depuis Telegram : envoi de commandes, suivi des tâches et réponses en temps réel, sans ouvrir d’autre outil.", features:["Pilotage Telegram","Commandes à distance","Suivi en temps réel"] },
      { name:"Facturation automatique", type:"Invoice · E-mail & Google Sheet", desc:"Création complète et automatique des factures : génération du document, envoi par e-mail au client et enregistrement structuré dans Google Sheet pour le suivi.", features:["Génération automatique","Envoi e-mail","Google Sheet","Suivi des factures"] },
      { name:"Réponses automatiques", type:"Auto-reply · Messages & e-mails", desc:"Réponses automatiques et instantanées aux messages et e-mails : accusé de réception, réponses contextuelles et relais vers un humain quand nécessaire.", features:["Réponse instantanée","24/7","Messages & e-mails"] },
      { name:"Chatbot widget sites web", type:"Widget de chat IA", desc:"Chatbot IA intégré en widget sur les sites web : il répond aux visiteurs, qualifie les demandes et les guide vers le contact ou la conversion.", features:["Widget embarquable","Réponses IA","Qualification des demandes","Disponible 24/7"] },
      { name:"Rappels de tâches automatiques", type:"Workflow · Task reminders", desc:"Automatisation complète du workflow : rappels programmés, relances automatiques et suivi d’avancement des tâches pour ne rien laisser passer.", features:["Rappels programmés","Relances automatiques","Suivi des tâches"] },
      { name:"Brief hebdomadaire automatique", type:"Reporting · Hebdomadaire", desc:"Brief généré et envoyé automatiquement chaque semaine : résumé des activités, des résultats et des priorités, sans rédaction manuelle.", features:["Rapport chaque semaine","Envoi automatique","Résumé IA"] },
      { name:"Publications réseaux sociaux automatiques", type:"Social media · Automation", desc:"Planification et publication automatiques sur les réseaux sociaux : contenus programmés, visuels et légendes publiés sans intervention manuelle.", features:["Planification","Publication automatique","Meta & Instagram"] },
      { name:"Collecte de leads automatique", type:"Lead capture · Sheet & CRM", desc:"Chaque nouveau lead (formulaire, appel ou message) est capturé, enregistré dans Google Sheet / CRM et notifié instantanément à l’équipe.", features:["Capture automatique","Google Sheet / CRM","Notification instantanée"] },
      { name:"Génération de contenu IA", type:"Content automation", desc:"Production de contenu assistée par IA à grande échelle : posts, descriptions produits et visuels générés automatiquement, puis validés avant publication.", features:["Posts & visuels","Descriptions produits","Validation humaine"] },
      { name:"Reporting automatique", type:"Data · Dashboards", desc:"Collecte automatique des données (GA4, Meta Ads, e-commerce) et génération de rapports périodiques prêts à partager avec le client.", features:["GA4 & Meta Ads","Rapports périodiques","Dashboards"] },
      // WhatsApp, multi-canal, booking, créatives IA, e-mail marketing, scraping, CRM, recrutement
      { name:"WhatsApp Business automatisé", type:"WhatsApp · Automation", desc:"Automatisation WhatsApp Business complète : réponses automatiques aux clients, catalogue produits intégré et confirmation de commande instantanée.", features:["Réponses automatiques","Catalogue produits","Confirmation de commande"] },
      { name:"Agent IA multi-canal", type:"Site · WhatsApp · Instagram", desc:"Un seul agent IA qui répond partout : widget du site web, WhatsApp et messages Instagram, avec le même contexte et la même mémoire du client.", features:["Widget site","WhatsApp","Instagram DM","Contexte unifié"] },
      { name:"Prise de rendez-vous automatique", type:"Booking · Rappels auto", desc:"Réservation de rendez-vous en ligne automatisée : agenda synchronisé, confirmation immédiate et rappels envoyés au client avant le rendez-vous.", features:["Réservation en ligne","Agenda synchronisé","Rappels clients"] },
      { name:"Créatives Meta Ads IA", type:"Meta Ads · Génération IA", desc:"Génération en masse de créatives publicitaires par IA (images et vidéos) avec tests A/B automatiques pour trouver les formats qui convertissent.", features:["Visuels & vidéos IA","Tests A/B automatiques","Meta Ads"] },
      { name:"Campagnes e-mail automatiques", type:"Email marketing · Automation", desc:"Séquences e-mail automatisées : bienvenue, offres promotionnelles et relance des paniers abandonnés, envoyées au bon moment sans intervention manuelle.", features:["Séquences automatiques","Promotions","Relance panier abandonné"] },
      { name:"Scraping de prospects", type:"Lead gen · Google Maps", desc:"Extraction automatique de prospects depuis Google Maps et les annuaires (restaurants, commerces, cabinets…) : des listes qualifiées prêtes à contacter.", features:["Google Maps","Listes qualifiées","Enrichissement data"] },
      { name:"CRM automatisé", type:"CRM · Pipeline auto", desc:"CRM entièrement automatisé : chaque lead est attribué, suivi et relancé automatiquement jusqu’à la vente, sans qu’aucun prospect ne soit oublié.", features:["Attribution automatique","Relances automatiques","Suivi jusqu’à la vente"] },
      { name:"Tri de CV automatique", type:"Recrutement · Sélection IA", desc:"Automatisation du recrutement : réception des CV, sélection selon les critères du poste et réponses automatiques envoyées aux candidats.", features:["Sélection IA","Réponses candidats","Filtrage automatique"] },
      { name:"Automatisations sur mesure", type:"Agents & workflows IA", desc:"Agents IA, RAG, fine-tuning et automatisations planifiées pour les entreprises.", features:["AI agents","RAG","Fine-tuning","Claude Code","pg_cron","Webhooks"] }
    ],

    // 03 — Video Editing : vidéos déjà éditées (miniatures Google Drive)
    video: [
      { name:"iVISION Ads — Présentation", type:"Spot 9:16 · Reel & Ads", thumb:"1Av_YYq_H8Ur0CbyGiyg6B0N1EDx2ZJA-", url:"https://drive.google.com/file/d/1Av_YYq_H8Ur0CbyGiyg6B0N1EDx2ZJA-/view", desc:"Format 9:16 · Reel & Ads" },
      { name:"Reel Budget & Rentabilité Ads", type:"Contenu éducatif · Ads", thumb:"1T8sZMExfEs7i1-l-mtaWjR6zOGYnCQy4", url:"https://drive.google.com/file/d/1T8sZMExfEs7i1-l-mtaWjR6zOGYnCQy4/view", desc:"Montage dynamique · 9:16" },
      { name:"La Payette — Présentation Vidéo", type:"Brand content", thumb:"1xwmqUfxhQ_lj8NC7X98P2fcssiHR7k4j", url:"https://drive.google.com/file/d/1xwmqUfxhQ_lj8NC7X98P2fcssiHR7k4j/view", desc:"Tournage & montage" },
      { name:"AfricPub — Présentation", type:"Corporate", thumb:"1hAi2_Ob-LzOV13jiwjXWijI3Otd79skF", url:"https://drive.google.com/file/d/1hAi2_Ob-LzOV13jiwjXWijI3Otd79skF/view", desc:"Storytelling & voix-off" },
      { name:"Dana Models — Lookbook Reel 01", type:"Mode & e-commerce", thumb:"15Z1gwzxIGqZmCDWHx8rZ-Jf29s2XdyX-", url:"https://drive.google.com/file/d/15Z1gwzxIGqZmCDWHx8rZ-Jf29s2XdyX-/view", desc:"Format vertical · Reels" },
      { name:"Dana Models — Lookbook Reel 02", type:"Mode & e-commerce", thumb:"1HhzTuv2SQrv0FTu-N4_KP3U0lxM5EO3y", url:"https://drive.google.com/file/d/1HhzTuv2SQrv0FTu-N4_KP3U0lxM5EO3y/view", desc:"Mise en scène collection" },
      { name:"Clarra — Présentation Ensemble", type:"Mode", thumb:"1Ga-U7i99Y2t95NwuOYxDRJySfl_dJU5m", url:"https://drive.google.com/file/d/1Ga-U7i99Y2t95NwuOYxDRJySfl_dJU5m/view", desc:"Créative conversion Ads" },
      { name:"Deo Chic — Spot Produit", type:"Beauté & soin", thumb:"1ekdsU1Jhm-Iqo8Na-hIUe1AnscckoZGm", url:"https://drive.google.com/file/d/1ekdsU1Jhm-Iqo8Na-hIUe1AnscckoZGm/view", desc:"UGC & démonstration" },
      { name:"El Yamama — Présentation", type:"Brand content", thumb:"1lImKovn-s1vYQ2mMxdYsf_WUCqWxtK41", url:"https://drive.google.com/file/d/1lImKovn-s1vYQ2mMxdYsf_WUCqWxtK41/view", desc:"Captation & habillage" },
      { name:"Graviola — Créative E-commerce", type:"Bien-être · Sahab Bio", thumb:"1rWpj2DHFPMIkbpRBIBESIPufUjEUT3ov", url:"https://drive.google.com/file/d/1rWpj2DHFPMIkbpRBIBESIPufUjEUT3ov/view", desc:"Script & montage Ads" },
      { name:"Z-Alassal — Créative 03", type:"Produit naturel", thumb:"17-WfMWtCng-TPdQka9j5rqo_NJ-b5uF3", url:"https://drive.google.com/file/d/17-WfMWtCng-TPdQka9j5rqo_NJ-b5uF3/view", desc:"Campagne Meta & TikTok" },
      { name:"Campagne Omrah — Benazouz", type:"Tourisme & Omrah", thumb:"17iQa3ULs-cmZ5rknPp0fijO8wzQR0HnI", url:"https://drive.google.com/file/d/17iQa3ULs-cmZ5rknPp0fijO8wzQR0HnI/view", desc:"Reel annonce & offre" },
      { name:"Jeba Tunis — Spot Collection", type:"Prêt-à-porter · Ramadan", thumb:"1V9RVOEos0MXYlq1IF_VTe6mi9rTydUvV", url:"https://drive.google.com/file/d/1V9RVOEos0MXYlq1IF_VTe6mi9rTydUvV/view", desc:"Mise en scène boutique" },
      { name:"Mlaya — Campagne Ramadan", type:"Mode traditionnelle", thumb:"1uyj_AlUULSE33xwOc-IFEYRZTIXW1hcg", url:"https://drive.google.com/file/d/1uyj_AlUULSE33xwOc-IFEYRZTIXW1hcg/view", desc:"Tournage & étalonnage" },
      { name:"Al Fakhama — Reel Showroom", type:"Commerce · El Eulma", thumb:"1ZnFFbP8V1ylsxoWNrHDpfLjxFpbD1g_r", url:"https://drive.google.com/file/d/1ZnFFbP8V1ylsxoWNrHDpfLjxFpbD1g_r/view", desc:"Visite & produits phares" },
      { name:"Formation PA — Spot Inscriptions", type:"Éducation & santé", thumb:"13tzoJB3t5zCo6kEMGOxebEu47uVXkQ3s", url:"https://drive.google.com/file/d/13tzoJB3t5zCo6kEMGOxebEu47uVXkQ3s/view", desc:"Campagne d'inscription" },
      { name:"Vidéo 1011", type:"Extrait vidéo · 00:28", thumb:"1xs1u7YaUMqrtLxdnnz9N-sUnH1U3eC6p", url:"https://drive.google.com/file/d/1xs1u7YaUMqrtLxdnnz9N-sUnH1U3eC6p/view", desc:"Durée · 00:28" },
      { name:"Vidéo 0926 (2)", type:"Extrait vidéo · 00:30", thumb:"1hLdRrKt3u7QeYoDZNiHGBg_jvzxZz4dp", url:"https://drive.google.com/file/d/1hLdRrKt3u7QeYoDZNiHGBg_jvzxZz4dp/view", desc:"Durée · 00:30" },
      { name:"Vidéo 0903 (3)", type:"Extrait vidéo · 00:20", thumb:"1HI_Lbwqmj0e0JjnOYtG-W561tOmHO50o", url:"https://drive.google.com/file/d/1HI_Lbwqmj0e0JjnOYtG-W561tOmHO50o/view", desc:"Durée · 00:20" },
      { name:"Vidéo 0913 (1)", type:"Extrait vidéo · 00:33", thumb:"1nRXCYj4S2bq7IBQU3fgbBbPcb6Dt9sl7", url:"https://drive.google.com/file/d/1nRXCYj4S2bq7IBQU3fgbBbPcb6Dt9sl7/view", desc:"Durée · 00:33" },
      { name:"Reel 004", type:"Extrait vidéo · 00:32", thumb:"17QmxM3SmEG-MFQLtYJCOgvRG5Rf4yw7A", url:"https://drive.google.com/file/d/17QmxM3SmEG-MFQLtYJCOgvRG5Rf4yw7A/view", desc:"Durée · 00:32" },
      { name:"Reel 011", type:"Extrait vidéo · 00:52", thumb:"1GU7q0BuDfTVu0eq9vYHN6QaUjxDPMC94", url:"https://drive.google.com/file/d/1GU7q0BuDfTVu0eq9vYHN6QaUjxDPMC94/view", desc:"Durée · 00:52" },
      { name:"Reel 013", type:"Extrait vidéo · 00:33", thumb:"1jc0o0qWXAi4BE3CapU8EqI3Qrf883vmA", url:"https://drive.google.com/file/d/1jc0o0qWXAi4BE3CapU8EqI3Qrf883vmA/view", desc:"Durée · 00:33" },
      { name:"Reel 012", type:"Extrait vidéo · 00:40", thumb:"1toGsrYWxHU-xYx_t62ZziUYUI1ifWfyX", url:"https://drive.google.com/file/d/1toGsrYWxHU-xYx_t62ZziUYUI1ifWfyX/view", desc:"Durée · 00:40" },
      { name:"Vidéo 1005 (2)", type:"Extrait vidéo · 00:40", thumb:"1RhHTfzNqSudLJge4SG562IpZ9WD6MtIV", url:"https://drive.google.com/file/d/1RhHTfzNqSudLJge4SG562IpZ9WD6MtIV/view", desc:"Durée · 00:40" },
      { name:"NSPEARag", type:"Extrait vidéo · 00:43", thumb:"14d5uEG_xY1Ugc-LCwE_6gbbfAuUEm_6I", url:"https://drive.google.com/file/d/14d5uEG_xY1Ugc-LCwE_6gbbfAuUEm_6I/view", desc:"Durée · 00:43" },
      { name:"SSASSO 2", type:"Extrait vidéo · 00:39", thumb:"1I6Zr4-zI_mrIKWeCKTmhgT45N5H8p_rQ", url:"https://drive.google.com/file/d/1I6Zr4-zI_mrIKWeCKTmhgT45N5H8p_rQ/view", desc:"Durée · 00:39" },
      { name:"DRAPcreative", type:"Extrait vidéo · 00:37", thumb:"1XbZefw9k6-aMxKE_kW2xdbx1aUMOxW-n", url:"https://drive.google.com/file/d/1XbZefw9k6-aMxKE_kW2xdbx1aUMOxW-n/view", desc:"Durée · 00:37" },
      // Eminora — Reels (dossiers Drive Juillet & Août)
      { name:"Eminora — Reel 001", type:"Reel 9:16 · Social Media", thumb:"12SECH61Tl87bEYPrs0FyV9NJA0-LqIgU", url:"https://drive.google.com/file/d/12SECH61Tl87bEYPrs0FyV9NJA0-LqIgU/view", desc:"Reel vertical pour les réseaux sociaux d’Eminora." },
      { name:"Eminora — Reel 002", type:"Reel 9:16 · Social Media", thumb:"18v6Vj1nSH23a7GhVZq-tlWWNL411huWV", url:"https://drive.google.com/file/d/18v6Vj1nSH23a7GhVZq-tlWWNL411huWV/view", desc:"Format 9:16 · Reel & Ads pour la marque Eminora." },
      { name:"Eminora — Reel 003", type:"Reel 9:16 · Social Media", thumb:"1tmzkWmRO9eDOgLzjYl0uJRrp61G5_bvO", url:"https://drive.google.com/file/d/1tmzkWmRO9eDOgLzjYl0uJRrp61G5_bvO/view", desc:"Contenu vidéo vertical pensé pour Instagram et TikTok." },
      { name:"Eminora — Reel 004", type:"Reel 9:16 · Social Media", thumb:"18h-oxCBk4-AW43l9q5LY2s1LvlCMAW3Z", url:"https://drive.google.com/file/d/18h-oxCBk4-AW43l9q5LY2s1LvlCMAW3Z/view", desc:"Reel vertical pour les réseaux sociaux d’Eminora." },
      { name:"Eminora — Reel 005", type:"Reel 9:16 · Social Media", thumb:"1dSp0oPtWKPBeoTyV1RIMrw7cLaQuY13K", url:"https://drive.google.com/file/d/1dSp0oPtWKPBeoTyV1RIMrw7cLaQuY13K/view", desc:"Format 9:16 · Reel & Ads pour la marque Eminora." },
      { name:"Eminora — Reel 006", type:"Reel 9:16 · Social Media", thumb:"1aHfdtCMX8YMOzArtXJRalLNo7hxVgLtH", url:"https://drive.google.com/file/d/1aHfdtCMX8YMOzArtXJRalLNo7hxVgLtH/view", desc:"Contenu vidéo vertical pensé pour Instagram et TikTok." },
      { name:"Eminora — Reel 007", type:"Reel 9:16 · Social Media", thumb:"1emuZ1oKjV1780sa6iqOw_NbtHxb3hEUl", url:"https://drive.google.com/file/d/1emuZ1oKjV1780sa6iqOw_NbtHxb3hEUl/view", desc:"Reel vertical pour les réseaux sociaux d’Eminora." },
      { name:"Eminora — Reel 008", type:"Reel 9:16 · Social Media", thumb:"1Bjru3lb-T7_IXfytlfnrfM8n3dC4798-", url:"https://drive.google.com/file/d/1Bjru3lb-T7_IXfytlfnrfM8n3dC4798-/view", desc:"Format 9:16 · Reel & Ads pour la marque Eminora." },
      { name:"Eminora — Reel 009", type:"Reel 9:16 · Social Media", thumb:"11ErOHuTyCCqMoXGuZ5B89cptTZ6J4G0G", url:"https://drive.google.com/file/d/11ErOHuTyCCqMoXGuZ5B89cptTZ6J4G0G/view", desc:"Contenu vidéo vertical pensé pour Instagram et TikTok." },
      { name:"Eminora — Reel 010", type:"Reel 9:16 · Social Media", thumb:"10WXGjVQs-m7bFM_fDOcKwYIzRRluj4_i", url:"https://drive.google.com/file/d/10WXGjVQs-m7bFM_fDOcKwYIzRRluj4_i/view", desc:"Reel vertical pour les réseaux sociaux d’Eminora." },
      { name:"Eminora — Reel 011", type:"Reel 9:16 · Social Media", thumb:"1bISpPmVyDzF73otsbodZKwANMoJzsGIf", url:"https://drive.google.com/file/d/1bISpPmVyDzF73otsbodZKwANMoJzsGIf/view", desc:"Format 9:16 · Reel & Ads pour la marque Eminora." },
      { name:"Eminora — Reel 012", type:"Reel 9:16 · Social Media", thumb:"1v61nmPCKlG3S0cFaKhYEspQC-AXqy8d9", url:"https://drive.google.com/file/d/1v61nmPCKlG3S0cFaKhYEspQC-AXqy8d9/view", desc:"Contenu vidéo vertical pensé pour Instagram et TikTok." },
      { name:"Eminora — Reel 013", type:"Reel 9:16 · Social Media", thumb:"1Z1V0d5ECTQQNSSvDTm0mml2tZHAIjXaE", url:"https://drive.google.com/file/d/1Z1V0d5ECTQQNSSvDTm0mml2tZHAIjXaE/view", desc:"Reel vertical pour les réseaux sociaux d’Eminora." },
      { name:"Eminora — Reel 014", type:"Reel 9:16 · Social Media", thumb:"19UCixpmaKOAweXLTMevfkopw0JPs26fu", url:"https://drive.google.com/file/d/19UCixpmaKOAweXLTMevfkopw0JPs26fu/view", desc:"Format 9:16 · Reel & Ads pour la marque Eminora." },
      // Bissan — Vidéos (dossier Drive "Video")
      { name:"Bissan — Vidéo 01", type:"Reel 9:16 · Social Media", thumb:"1VLKn25W5xlG-k4c9vmxlqluc7xo8AgLp", url:"https://drive.google.com/file/d/1VLKn25W5xlG-k4c9vmxlqluc7xo8AgLp/view", desc:"Vidéo verticale pour les réseaux sociaux de la marque Bissan." },
      { name:"Bissan — Vidéo 02", type:"Reel 9:16 · Social Media", thumb:"1qIoPSXPSkHRqn4sScxCDFzEtmesAsYa1", url:"https://drive.google.com/file/d/1qIoPSXPSkHRqn4sScxCDFzEtmesAsYa1/view", desc:"Format 9:16 · Reel & Ads pour Bissan." },
      { name:"Bissan — Vidéo 03", type:"Reel 9:16 · Social Media", thumb:"1lIXveGPr10FFY9jq6q9mvZSmhEAaHJkE", url:"https://drive.google.com/file/d/1lIXveGPr10FFY9jq6q9mvZSmhEAaHJkE/view", desc:"Contenu vidéo pensé pour Instagram et TikTok — marque Bissan." },
      { name:"Bissan — Vidéo 04", type:"Reel 9:16 · Social Media", thumb:"1oADOCMWF8_TrFJBQObTU-JGNs6ScmLfi", url:"https://drive.google.com/file/d/1oADOCMWF8_TrFJBQObTU-JGNs6ScmLfi/view", desc:"Vidéo verticale pour les réseaux sociaux de la marque Bissan." },
      { name:"Bissan — Vidéo 05", type:"Reel 9:16 · Social Media", thumb:"1lyos-i6Tbv0MWImVJhtzZ72flIK3bNiM", url:"https://drive.google.com/file/d/1lyos-i6Tbv0MWImVJhtzZ72flIK3bNiM/view", desc:"Format 9:16 · Reel & Ads pour Bissan." },
      { name:"Bissan — Vidéo 06", type:"Reel 9:16 · Social Media", thumb:"1pjOJFxYar2J7umdhGIn5DzedoBigXkYh", url:"https://drive.google.com/file/d/1pjOJFxYar2J7umdhGIn5DzedoBigXkYh/view", desc:"Contenu vidéo pensé pour Instagram et TikTok — marque Bissan." },
    ],

    // 04 — Design : designs déjà créés (miniatures Google Drive)
    design: [
      { name:"Propolis — Mise en avant produit", type:"Post produit · Bien-être", thumb:"15RQ5OxKuW5uQ9JtMWZjsSvsBU745Sfvd", url:"portfolioSocial", desc:"Création publicitaire orientée bénéfices produit et conversion e-commerce." },
      { name:"Graviola — Visuel campagne", type:"Post produit · Bien-être", thumb:"1FmXWnYjdY3KZm8SHJRQHHAx9ybWfj0j8", url:"portfolioSocial", desc:"Design produit haute lisibilité conçu pour les campagnes Meta Ads & Instagram." },
      { name:"Prosta — Packshot & arguments", type:"Post produit · Bien-être", thumb:"1_q2jzuzvGitN7YjA7C-LQiRKB2XHmhAb", url:"portfolioSocial", desc:"Mise en valeur du packaging et des points clés pour publication sponsorisée." },
      { name:"La Payette — Post Instagram", type:"Social media · Marque", thumb:"1VIS3W7C953x-z4bquu1EWPSnvRE7i8qj", url:"portfolioSocial", desc:"Création visuelle sur mesure alignée avec l'univers de la marque." },
      { name:"La Payette — Flyer promotionnel", type:"Print & social · Flyer", thumb:"1FOlgIZSHEP22Y-DrpacRR_0thwqdAG9Y", url:"portfolioSocial", desc:"Support promotionnel décliné pour la communication locale et digitale." },
      { name:"AfricPub — Campagne Hiring", type:"Corporate · Marque employeur", thumb:"13DbeXQHjSDlOAyViiKaDbF_E5ShPp2VD", url:"portfolioSocial", desc:"Annonce de recrutement impactante pour LinkedIn, Facebook et Instagram." },
      { name:"Campagne Social — Visuel 01", type:"Social media · Créative Ads", thumb:"1eN5fbC5fTsyJMp8OTuhy9HBnhYE9TqB1", url:"portfolioSocial", desc:"Visuel publicitaire conçu pour maximiser le taux de clic (CTR) sur Meta Ads." },
      { name:"Campagne Social — Visuel 02", type:"Social media · Créative Ads", thumb:"1QDtc-e7xjbtABJkXcm7MDe2HFwK8Jb9X", url:"portfolioSocial", desc:"Composition visuelle moderne pour carrousel et publication fil d'actualité." },
      { name:"Campagne Social — Visuel 03", type:"Social media · Créative Ads", thumb:"1a4Gig4Q7X16ejT3czr3UzDozmDAy8SDy", url:"portfolioSocial", desc:"Design promotionnel haute résolution prêt pour la diffusion sponsorisée." },
      { name:"Campagne Social — Visuel 04", type:"Social media · Créative Ads", thumb:"1H2-olUgrB6vT3KrAtl0GCKLqPJ-2Zq-o", url:"portfolioSocial", desc:"Mise en page éditoriale et appel à l'action structuré pour la conversion." },
      { name:"2e Journée — Édition 01", type:"Affiche sportive · Championnat", thumb:"1AB4DGTJw2uThNaTddCDBi42f0yuKSNRP", url:"portfolioSocial", desc:"Annonce de match grand format conçue pour Instagram et Stories." },
      { name:"2e Journée — Édition 02", type:"Affiche sportive · Championnat", thumb:"1jpL4Ri-VE18RZcJhVaF1t-6xHEl7FP7_", url:"portfolioSocial", desc:"Déclinaison graphique et retouche photo sportive par iVISION." },
      { name:"Poster Sportif — Édition Spéciale", type:"Affiche sportive · Événement", thumb:"1T7GezAI7SFnTw6O3Hks5elVfv5wmrIe5", url:"portfolioSocial", desc:"Direction artistique sportive, travail des textures et des contrastes." }
    ],

    // 05 — Growth & Marketing : le reste
    growth: [
      { name:"40+ comptes clients", type:"Gestion de comptes · iVISION Agency", desc:"Gestion et croissance de plus de 40 comptes clients via iVISION Agency : stratégie, contenu et publicité.", features:["Stratégie","Contenu","Publicité"] },
      { name:"Meta Ads & e-commerce", type:"Campagnes publicitaires", desc:"Campagnes Meta Ads, créatives vidéo et tunnels de conversion pour boutiques e-commerce (Shopify, cash on delivery).", features:["Meta Ads","Tunnels de conversion","Shopify","Cash on delivery"] },
      { name:"Fidali — Programme de fidélité", type:"Produit growth", desc:"Produit de fidélité digital : QR code intelligent, validation sécurisée et notifications en temps réel.", features:["QR code","Validation sécurisée","Temps réel"] },
      { name:"Analyse & performance", type:"Data & optimisation", desc:"Suivi GA4, optimisation des campagnes et lecture des données pour améliorer le retour sur investissement.", features:["GA4","Reporting","Optimisation"] },
      { name:"JIL-FM — Radio nationale", type:"Graphiste · Radio", desc:"Graphiste pour la radio nationale JIL-FM : visuels et habillage graphique.", features:["Design","Habillage","Radio"] },
      { name:"MSC — Media Manager", type:"Social Media Marketing", desc:"Gestion des réseaux sociaux du club MSC : contenu, affiches et couverture des matchs.", features:["Social media","Affiches","Match day"] },
      // Eminora — Social Media Marketing (campagnes réseaux sociaux)
      { name:"Eminora — Édition D016", type:"Social Media Marketing", thumb:"1JU3K4s7p5myTzKDtNdxrfbgv25TpHZOM", url:"portfolioSocial", desc:"Composition éditoriale et direction typographique pour campagne social media." },
      { name:"Eminora — Édition D015", type:"Social Media Marketing", thumb:"1t6uRX4MK5P7NydLV7yW8A8qsQx99NjUA", url:"portfolioSocial", desc:"Déclinaison visuelle cohérente pour le fil Instagram et la mise en avant de marque." },
      { name:"Eminora — Édition D019", type:"Social Media Marketing", thumb:"1L3PrxUlZv9cH-VB6oNJHLINN56yJzj0S", url:"portfolioSocial", desc:"Mise en scène graphique et contraste visuel pensé pour l'engagement organique." },
      { name:"Eminora — Édition D018", type:"Social Media Marketing", thumb:"1UR1BWK5aVQEbpEsyRDpHzGgU_KuYslCZ", url:"portfolioSocial", desc:"Création social media structurée autour de l'identité visuelle de la collection." },
      { name:"Eminora — Édition D017", type:"Social Media Marketing", thumb:"1xWaGUwodHcBYlIpFAYK8IuyZBGOx070Y", url:"portfolioSocial", desc:"Visuel de campagne combinant hiérarchie d'information claire et esthétique premium." },
      { name:"Eminora — Édition D014", type:"Social Media Marketing", thumb:"1xf0Z_ueHzEkiJJ0T3PbygajMiHDM224b", url:"portfolioSocial", desc:"Post social media conçu pour renforcer la reconnaissance visuelle de la marque." },
      { name:"Eminora — Édition D012", type:"Social Media Marketing", thumb:"1E8o4-9F26Tz_bR6rsul6y74NlLFFlNC4", url:"portfolioSocial", desc:"Charte social media et habillage graphique pour publication sponsorisée." },
      // Bissan & MSC Cherchell — Social Media Marketing
      { name:"Bissan — Visuel Fraîcheur 01", type:"Social Media Marketing", thumb:"16UUQHdIdYNI7pTzxUaB1HapwgJdDSePw", url:"portfolioSocial", desc:"Direction artistique dynamique et effets visuels autour du produit." },
      { name:"Bissan — Visuel Fraîcheur 02", type:"Social Media Marketing", thumb:"1GpGDNQDFU5s1nLzWS2_dC_fJU6Y3WLmN", url:"portfolioSocial", desc:"Déclinaison publicitaire grand public pour réseaux sociaux." },
      // Bissan — Designs (dossier Drive "Designs")
      { name:"Bissan — Design 01", type:"Social Media Marketing", thumb:"1Clw-ue7PB337rf4kmyhkAa_tcwl0oH0P", url:"portfolioSocial", desc:"Création social media pour la marque Bissan, visuel pensé pour le fil Instagram." },
      { name:"Bissan — Design 02", type:"Social Media Marketing", thumb:"1W9CjGuy_zhErTYVWAdcHvTkkZXDu4HVH", url:"portfolioSocial", desc:"Déclinaison publicitaire à fort impact visuel pour les réseaux sociaux de Bissan." },
      { name:"Bissan — Design 03", type:"Social Media Marketing", thumb:"1NtTJa2CKtiRRbyp1daY2Kyk_rePfDopM", url:"portfolioSocial", desc:"Habillage graphique premium autour de l’univers de la marque Bissan." },
      { name:"Bissan — Design 05", type:"Social Media Marketing", thumb:"1IKm7FbNy_r6d0tVW-q3gjT9xZ6BcUzXT", url:"portfolioSocial", desc:"Création social media pour la marque Bissan, visuel pensé pour le fil Instagram." },
      { name:"Bissan — Design 06", type:"Social Media Marketing", thumb:"1Ya8BtEI_2gna-dslY24IjdVA2ZPo-Rup", url:"portfolioSocial", desc:"Déclinaison publicitaire à fort impact visuel pour les réseaux sociaux de Bissan." },
      { name:"Bissan — Design 07", type:"Social Media Marketing", thumb:"1FHlhyvCwBxsmTY6HdzmvRWeVwmwSm1CS", url:"portfolioSocial", desc:"Habillage graphique premium autour de l’univers de la marque Bissan." },
      { name:"Bissan — Nouveauté 01", type:"Social Media Marketing", thumb:"1_xhlxCg7bplCAmimXxx7Dap47ubWflD8", url:"portfolioSocial", desc:"Nouveau visuel de campagne pour Bissan : lancement et nouveautés de la marque." },
      { name:"Bissan — Nouveauté 02", type:"Social Media Marketing", thumb:"1M3DOJfLMSYuB_Tcibe97HbPA7pkidtTN", url:"portfolioSocial", desc:"Nouveau visuel de campagne pour Bissan : lancement et nouveautés de la marque." },
      { name:"Bissan — Nouveauté 03", type:"Social Media Marketing", thumb:"17zS94IAV5f0TWdooPEGoAA8udMQ0ySnv", url:"portfolioSocial", desc:"Nouveau visuel de campagne pour Bissan : lancement et nouveautés de la marque." },
      { name:"Bissan — Design 8.1", type:"Social Media Marketing", thumb:"1_2cAvxgXk9UkwjC1Kp-gjNphltP4nJw8", url:"portfolioSocial", desc:"Déclinaison publicitaire à fort impact visuel pour les réseaux sociaux de Bissan." },
      { name:"MSC × WBM — Match Day", type:"Social Media Marketing", thumb:"1SWjuPVjABAoOoonM5XTPqhBy5Dklkqoh", url:"portfolioSocial", desc:"Affiche officielle de rencontre sportive : compositing, lumière et typographie." },
      { name:"MSC — Visual Poster", type:"Social Media Marketing", thumb:"1Sl3TlqJur0BBMoA4Mstoo2GSVbhYer6y", url:"portfolioSocial", desc:"Création graphique à fort impact visuel pour la communauté de supporters." },
      // Eminora — visuels ajoutés depuis les dossiers Drive (manquants)
      { name:"Eminora — Édition D011", type:"Social Media Marketing", thumb:"1IP4vBSBEp6B7fbsgTqa8JP0Dx7AwrTPY", url:"portfolioSocial", desc:"Création social media pour la campagne Eminora, visuel structuré autour de l’identité de la collection." },
      { name:"Eminora — Édition D013", type:"Social Media Marketing", thumb:"1IikpKrmE9IlhPov5kjQSaa1DDaKIsHh7", url:"portfolioSocial", desc:"Déclinaison visuelle pour les réseaux sociaux d’Eminora, pensée pour l’engagement organique." },
      { name:"Eminora — Poster Front", type:"Social Media Marketing", thumb:"1prllWOeuLkisk-h6DekTUZnnxux-nQAs", url:"portfolioSocial", desc:"Affiche recto de la campagne Eminora : le visuel principal de la collection." },
      { name:"Eminora — Poster Back", type:"Social Media Marketing", thumb:"1Cu1S3X6yUeL8UIjtkqMByrWZIm5XlcYG", url:"portfolioSocial", desc:"Affiche verso de la campagne Eminora : la déclinaison arrière du visuel principal." },
      { name:"Eminora — Story Recrutement", type:"Social Media Marketing", thumb:"1MDznQNL-nh5Pht1frim1-wB1bVBLrBMZ", url:"portfolioSocial", desc:"Story de recrutement pour la marque Eminora : appel à candidatures pour l’équipe." },
      { name:"Eminora — Design 001", type:"Social Media Marketing", thumb:"1NkIOzPfaVEz9g_ghh1tMtfDWS5BiR2fY", url:"portfolioSocial", desc:"Visuel de campagne combinant hiérarchie d’information claire et esthétique premium." },
      { name:"Eminora — Design 002", type:"Social Media Marketing", thumb:"1WIvWxc19wxxts8Jawu2wqgrsu7c29q2H", url:"portfolioSocial", desc:"Post structuré autour de l’identité visuelle de la marque Eminora." },
      { name:"Eminora — Design 003", type:"Social Media Marketing", thumb:"1X7kyvulZmW2x9a4IIW9n8Iw5gnjs2rgt", url:"portfolioSocial", desc:"Création graphique à fort impact visuel pour la communication social media." },
      { name:"Eminora — Design 004", type:"Social Media Marketing", thumb:"1zi1VOHm12okftlqKmHJVmatSKn3dLwaY", url:"portfolioSocial", desc:"Mise en scène graphique et contraste visuel pensé pour le fil Instagram d’Eminora." },
      { name:"Eminora — Design 005", type:"Social Media Marketing", thumb:"1LEQLhaP0PNx6GwKOh87ODYqNvWvIHcHh", url:"portfolioSocial", desc:"Visuel publicitaire orienté reconnaissance de marque et conversion." },
      { name:"Eminora — Design 006", type:"Social Media Marketing", thumb:"1eVli7b2xwF1Z-MgnhqipayuIv_33dx7J", url:"portfolioSocial", desc:"Déclinaison cohérente de l’univers visuel d’Eminora pour les publications sponsorisées." },
      { name:"Eminora — Design 007", type:"Social Media Marketing", thumb:"1rUYPN3w8jV1CtgfaY6HuVcV4zc8lXaQ7", url:"portfolioSocial", desc:"Composition éditoriale et direction typographique pour campagne social media." },
      { name:"Eminora — Design 008", type:"Social Media Marketing", thumb:"19FquBu7pcANPBjm9E4XCc9QW4Ftc2Dor", url:"portfolioSocial", desc:"Habillage graphique premium pour les réseaux sociaux de la marque." },
      { name:"Eminora — Design 009", type:"Social Media Marketing", thumb:"17P1z2-d-gJuEAJ3ueQYh5mRtQ0TAOs-a", url:"portfolioSocial", desc:"Création social media structurée autour de l’identité visuelle de la collection." },
      { name:"Eminora — Design 010", type:"Social Media Marketing", thumb:"1jpG130U7a_Z9k_DMlSAhFO1Y57knFhqI", url:"portfolioSocial", desc:"Visuel de campagne pour les réseaux sociaux d’Eminora, esthétique premium et lisibilité immédiate." },
    ]
  },

  seoTitle: "Abdelmalek Labbaci — Portfolio",
  seoDescription: "Fondateur technique et développeur SaaS à Alger : développement web, IA & automatisation, growth e-commerce et direction artistique. Fondateur d'iVISION Agency."
};
