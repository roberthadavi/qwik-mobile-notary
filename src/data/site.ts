import type { Lang, L } from './catalog';

export const SITE = {
  url: 'https://mobilepublicnotaryelpaso.com',
  name: 'QWIK Mobile Notary Public',
  shortName: 'QWIK Mobile Notary',
  tagline: { en: 'Mobile Notary · El Paso, TX', es: 'Notary Public Móvil · El Paso, TX' } as L,
  phone: '(915) 302-0902',
  phoneHref: 'tel:+19153020902',
  smsHref: 'sms:+19153020902',
  phoneE164: '+1-915-302-0902',
  email: 'qwikmobilenotary@gmail.com',
  address: { street: '11860 Vista Del Sol #220', city: 'El Paso', state: 'TX', zip: '79936' },
  geo: { lat: 31.7453, lng: -106.2880 }, // 11860 Vista Del Sol (corrected 2026-12-07; was 1.8 mi west)
  // Hours confirmed by David 2026-12-07: open 24 hours, 7 days — same as the Google Business Profile. Keep the two in step.
  hours: {
    en: 'Open 24 hours, 7 days a week · by appointment',
    es: 'Abierto las 24 horas, los 7 días · con cita',
  } as L,
  openingHoursSpec: ['Mo-Su 00:00-23:59'],
  /** Google Analytics 4 measurement ID (G-XXXXXXXXXX). Empty = no analytics tag is rendered. Only fires on the live domain. */
  ga4Id: 'G-TNCNFXBRM9', // property "QWIK Mobile Notary - mobilepublicnotaryelpaso.com" in the Traffic Ticket Lawyers Analytics account (david@trafficfirm.org)
  /** Google Business Profile — shown in the reviews band. Update count/asOf when it moves a lot; the page says "200+", not the exact number. */
  google: {
    profileUrl: 'https://www.google.com/maps?cid=6413586648781844508',
    rating: '4.9',
    reviewsFloor: '200+',
    asOf: '2026-12-07', // 208 reviews, 4.9 stars
  },
  /** Bump when site-wide content changes — feeds <lastmod> in the sitemap. */
  lastUpdated: '2026-12-07',
  /** Notary identity for About / Person schema. Leave name empty until confirmed — templates hide it when blank. */
  notary: {
    name: '',            // full name as commissioned — turns on Person schema on /about/ when set
    firstName: 'Myriam',
    photo: '/images/myriam-notary-public-el-paso.webp',       // 1040×1300 (4:5)
    photoSmall: '/images/myriam-notary-public-el-paso-640.webp', // 640×800
    photoAlt: {
      en: 'Myriam, Texas Notary Public, online notary and loan signing agent with QWIK Mobile Notary Public in El Paso, Texas',
      es: 'Myriam, Notary Public de Texas, Notary Public en línea y agente de firmas de préstamos de QWIK Mobile Notary Public en El Paso, Texas',
    } as L,
    photoCaption: {
      en: 'Myriam — Texas Notary Public · online notary · loan signing agent · El Paso, TX',
      es: 'Myriam — Notary Public de Texas · Notary Public en línea · agente de firmas de préstamos · El Paso, TX',
    } as L,
    commission: { en: 'Texas Notary Public, commissioned by the Texas Secretary of State', es: 'Notary Public de Texas, comisionado por la Secretaría de Estado de Texas' } as L,
    online: { en: 'Texas online notary commission (remote online notarization)', es: 'Comisión de Notary Public en línea de Texas (notarización remota)' } as L,
  },
  agency: { name: 'SEOCANDY.ai', url: 'https://seocandy.ai/?utm_source=mobilepublicnotaryelpaso.com&utm_medium=footer&utm_campaign=powered-by' },
  social: {
    facebook: 'https://www.facebook.com/qwikmobilenotary/',
    instagram: 'https://www.instagram.com/qwikmobilenotary/',
  },
  sameAs: [
    'https://www.facebook.com/qwikmobilenotary/',
    'https://www.instagram.com/qwikmobilenotary/',
    'https://www.yelp.com/biz/qwik-mobile-notary-public-el-paso-2',
    'https://www.yellowpages.com/el-paso-tx/mip/qwik-mobile-notary-public-534154091',
  ] as string[],
  lastReviewed: '2026-09-07',
};

export const PATHS = {
  home: { en: '/', es: '/es/' },
  services: { en: '/services/', es: '/es/servicios/' },
  fees: { en: '/fees/', es: '/es/tarifas/' },
  serviceArea: { en: '/service-area/', es: '/es/area-de-servicio/' },
  about: { en: '/about/', es: '/es/acerca-de/' },
  faq: { en: '/faq/', es: '/es/preguntas-frecuentes/' },
  contact: { en: '/contact/', es: '/es/contacto/' },
  privacy: { en: '/privacy/', es: '/es/privacidad/' },
};

/** Texas statutory maximum notarial fees — Tex. Gov't Code §406.024 (eff. Sept. 1, 2023). */
/** How QWIK prices each kind of work — no amounts are published; every job is quoted before we come. */
export const PRICING = [
  { item: { en: 'Acknowledgment (deed, power of attorney, title, contract)', es: 'Reconocimiento (acknowledgment) — escritura, carta poder, título, contrato' }, basis: { en: 'Per signature, per document — capped by Tex. Gov’t Code §406.024', es: 'Por firma y por documento — con tope en el Código de Gobierno §406.024' } },
  { item: { en: 'Oath or affirmation (affidavit, jurat)', es: 'Juramento o afirmación (declaración jurada, jurat)' }, basis: { en: 'Per oath — capped by statute', es: 'Por juramento — con tope legal' } },
  { item: { en: 'Certified copy of a non-recordable document', es: 'Copia certificada de un documento no registrable' }, basis: { en: 'Per copy plus the number of pages — capped by statute', es: 'Por copia más el número de páginas — con tope legal' } },
  { item: { en: 'Online notarization (RON)', es: 'Notarización en línea (RON)' }, basis: { en: 'Per notarial act — capped by statute; no travel fee', es: 'Por acto notarial — con tope legal; sin traslado' } },
  { item: { en: 'Travel to you', es: 'Traslado a donde usted está' }, basis: { en: 'One fee per visit, by location in El Paso County; itemized separately', es: 'Un cargo por visita, según la ubicación en el Condado de El Paso; detallado por separado' } },
  { item: { en: 'After-hours, holiday and out-of-area visits', es: 'Visitas fuera de horario, en festivos y fuera del área' }, basis: { en: 'Quoted when you book', es: 'Se cotizan al agendar' } },
  { item: { en: 'Loan signings', es: 'Firmas de préstamos' }, basis: { en: 'Flat fee per signing — call or text for a quote', es: 'Tarifa fija por firma — llame o envíe un texto para cotizar' } },
  { item: { en: 'Apostilles', es: 'Apostillas' }, basis: { en: 'Service fee + Texas Secretary of State fee per document + shipping — quoted', es: 'Tarifa de servicio + cuota por documento de la Secretaría de Estado + envío — cotizado' } },
];

export const UI: Record<string, Record<Lang, string>> = {
  reviewsLine: { en: 'stars from {n} Google reviews', es: 'estrellas en {n} reseñas de Google' },
  reviewsCta: { en: 'Read the reviews on Google', es: 'Lea las reseñas en Google' },
  reviewsHeading: { en: 'El Paso families, title companies and attorneys rate us', es: 'Familias, compañías de título y abogados de El Paso nos califican con' },
  apostilleBandEyebrow: { en: 'Our most requested service', es: 'Nuestro servicio más solicitado' },
  apostilleBandHeading: { en: 'Apostille services in El Paso', es: 'Servicios de apostilla en El Paso' },
  apostilleBandBody: { en: 'We pick up your document, notarize it when it needs it, file it with the Texas Secretary of State and bring the apostille back — for Mexico or any other country. Choose your document:', es: 'Recogemos su documento, lo notarizamos cuando hace falta, lo tramitamos ante la Secretaría de Estado de Texas y le devolvemos la apostilla — para México o cualquier otro país. Elija su documento:' },
  apostilleAll: { en: 'Apostille services in El Paso', es: 'Servicios de apostilla en El Paso' },
  heroAlt: { en: 'El Paso, Texas seen from the Franklin Mountains', es: 'El Paso, Texas visto desde las Montañas Franklin' },
  openToday: { en: 'Same-day appointments', es: 'Citas el mismo día' },
  serving: { en: 'Serving all of El Paso County, Texas', es: 'Servimos a todo el Condado de El Paso, Texas' },
  services: { en: 'Services', es: 'Servicios' },
  allServices: { en: 'All services', es: 'Todos los servicios' },
  apostille: { en: 'Apostille', es: 'Apostilla' },
  loanSigning: { en: 'Loan Signing', es: 'Firma de Préstamos' },
  fees: { en: 'Fees', es: 'Tarifas' },
  serviceArea: { en: 'Service Area', es: 'Área de Servicio' },
  about: { en: 'About', es: 'Nosotros' },
  faq: { en: 'FAQ', es: 'Preguntas' },
  contact: { en: 'Contact', es: 'Contacto' },
  followUs: { en: 'Follow us', es: 'Síganos' },
  poweredBy: { en: 'Website humbly powered by', es: 'Sitio web humildemente impulsado por' },
  poweredByTitle: { en: 'SEOCANDY.ai — local SEO & web design, El Paso', es: 'SEOCANDY.ai — SEO local y diseño web, El Paso' },
  call: { en: 'Call', es: 'Llamar' },
  text: { en: 'Text', es: 'Texto' },
  callNow: { en: 'Call (915) 302-0902', es: 'Llame al (915) 302-0902' },
  textUs: { en: 'Text (915) 302-0902', es: 'Envíe un texto al (915) 302-0902' },
  bookNow: { en: 'Book a mobile notary', es: 'Agendar Notary Public móvil' },
  startApostille: { en: 'Start an apostille', es: 'Iniciar una apostilla' },
  getQuote: { en: 'Get a quote', es: 'Cotizar' },
  learnMore: { en: 'Learn more', es: 'Más información' },
  home: { en: 'Home', es: 'Inicio' },
  whatWeHandle: { en: 'What we notarize', es: 'Qué notarizamos' },
  servicesIn: { en: 'Services in this category', es: 'Servicios en esta categoría' },
  howItWorks: { en: 'How a mobile appointment works', es: 'Cómo funciona una cita móvil' },
  theProcess: { en: 'The process', es: 'El proceso' },
  documentsWeNotarize: { en: 'Documents we notarize', es: 'Documentos que notarizamos' },
  documentsWeHandle: { en: 'What we handle', es: 'Qué manejamos' },
  whatToBring: { en: 'What to bring', es: 'Qué tener listo' },
  faqHeading: { en: 'Frequently asked questions', es: 'Preguntas frecuentes' },
  commonQuestions: { en: 'Common questions', es: 'Preguntas comunes' },
  relatedServices: { en: 'Related services', es: 'Servicios relacionados' },
  resources: { en: 'Official resources', es: 'Recursos oficiales' },
  feeModel: { en: 'Pricing', es: 'Precio' },
  timeline: { en: 'Availability', es: 'Disponibilidad' },
  where: { en: 'Where', es: 'Dónde' },
  startHere: { en: 'Start here', es: 'Empiece aquí' },
  notSure: { en: 'Not sure what your document needs?', es: '¿No sabe qué necesita su documento?' },
  notSureBody: { en: 'Text a photo of the document to (915) 302-0902. We confirm the fee and a time in minutes — no legal advice, just a clear answer on what we can notarize.', es: 'Envíe una foto del documento por texto al (915) 302-0902. Confirmamos la tarifa y una hora en minutos — sin asesoría legal, solo una respuesta clara sobre lo que podemos notarizar.' },
  getStarted: { en: 'Get started', es: 'Comience hoy' },
  haveACase: { en: 'Need something notarized today?', es: '¿Necesita notarizar algo hoy?' },
  haveACaseBody: { en: 'Call or text. We come to your home, office, hospital or title company anywhere in El Paso — same day, in English or Spanish.', es: 'Llame o envíe un texto. Vamos a su casa, oficina, hospital o compañía de título en cualquier parte de El Paso — el mismo día, en español o inglés.' },
  reviewed: { en: 'Texas Notary Public · commissioned by the Texas Secretary of State · online notary commission', es: 'Notary Public de Texas · comisionado por la Secretaría de Estado de Texas · comisión en línea' },
  notAttorney: { en: 'I AM NOT AN ATTORNEY LICENSED TO PRACTICE LAW IN TEXAS AND MAY NOT GIVE LEGAL ADVICE OR ACCEPT FEES FOR LEGAL ADVICE.', es: 'NO SOY ABOGADO(A) CON LICENCIA PARA EJERCER EL DERECHO EN TEXAS Y NO PUEDO DAR ASESORÍA LEGAL NI ACEPTAR HONORARIOS POR ASESORÍA LEGAL.' },
  feeLine: { en: 'Notary fees: prices vary by document, number of signatures and location — call or text (915) 302-0902 for a quote. Texas caps notarial fees by statute (Tex. Gov’t Code §406.024); travel is itemized separately. Loan signings, apostilles and after-hours visits quoted.', es: 'Tarifas: los precios varían según el documento, el número de firmas y la ubicación — llame o envíe un texto al (915) 302-0902 para cotizar. La ley de Texas limita las tarifas de notarización (Código de Gobierno §406.024); el traslado se detalla por separado. Firmas de préstamos, apostillas y visitas fuera de horario se cotizan.' },
  seeFees: { en: 'See all fees', es: 'Ver todas las tarifas' },
  disclaimer: { en: 'QWIK Mobile Notary Public is a commissioned Texas notary service. We notarize documents you or your attorney have prepared; we do not draft documents, select forms or give legal advice. Notarial acts are performed only within the State of Texas.', es: 'QWIK Mobile Notary Public es un servicio de Notary Public comisionado en Texas. Notarizamos documentos que usted o su abogado prepararon; no redactamos documentos, no elegimos formularios ni damos asesoría legal. Los actos notariales se realizan únicamente dentro del Estado de Texas.' },
  principalOffice: { en: 'Mobile service based on the East Side of El Paso, Texas', es: 'Servicio móvil con base en el East Side de El Paso, Texas' },
  privacy: { en: 'Privacy Policy', es: 'Política de Privacidad' },
  allRights: { en: 'All rights reserved.', es: 'Todos los derechos reservados.' },
  formName: { en: 'Full name', es: 'Nombre completo' },
  formPhone: { en: 'Mobile phone', es: 'Teléfono celular' },
  formEmail: { en: 'Email', es: 'Correo electrónico' },
  formMatter: { en: 'What do you need notarized?', es: '¿Qué necesita notarizar?' },
  formMessage: { en: 'Where and when? Tell us the document, the address and a preferred time', es: '¿Dónde y cuándo? Díganos el documento, la dirección y la hora que prefiere' },
  formSubmit: { en: 'Request an appointment', es: 'Solicitar una cita' },
  formSending: { en: 'Sending…', es: 'Enviando…' },
  formSuccess: { en: 'Thank you — we received your request and will call or text you shortly to confirm.', es: 'Gracias — recibimos su solicitud y le llamaremos o escribiremos en breve para confirmar.' },
  formSms: { en: 'Opening your messaging app so you can text us the request — or call (915) 302-0902.', es: 'Abriendo su aplicación de mensajes para que nos envíe la solicitud por texto — o llame al (915) 302-0902.' },
  formError: { en: 'Something went wrong. Please call or text (915) 302-0902.', es: 'Algo salió mal. Por favor llame o envíe un texto al (915) 302-0902.' },
  formPrivacy: { en: 'We use this only to schedule your appointment. Do not include document contents or sensitive numbers.', es: 'Usamos esto solo para programar su cita. No incluya el contenido del documento ni números sensibles.' },
  selectOne: { en: 'Select one', es: 'Seleccione una opción' },
  other: { en: 'Something else', es: 'Otro documento' },
  mobile: { en: 'Mobile', es: 'Móvil' },
  weComeToYou: { en: 'We come to you', es: 'Vamos a usted' },
  sameDay: { en: 'Same day', es: 'Mismo día' },
  sevenDays: { en: '7 days a week', es: '7 días a la semana' },
  bilingual: { en: 'Bilingual', es: 'Bilingüe' },
  englishSpanish: { en: 'English & Spanish', es: 'Inglés y español' },
  languageSwitch: { en: 'Español', es: 'English' },
  languageLabel: { en: 'Language', es: 'Idioma' },
  mobileBarLabel: { en: 'Quick actions', es: 'Acciones rápidas' },
  mobileCall: { en: 'Call now', es: 'Llamar ahora' },
  breadcrumbAria: { en: 'Breadcrumb', es: 'Ruta de navegación' },
  menu: { en: 'Menu', es: 'Menú' },
  readMore: { en: 'Read more', es: 'Leer más' },
  serviceAreas: { en: 'Mobile notary for all of El Paso County, Texas', es: 'Notary Public móvil para todo el Condado de El Paso, Texas' },
  otherCategories: { en: 'Other service categories', es: 'Otras categorías de servicio' },
  alsoOffer: { en: 'Also', es: 'También' },
  travelFee: { en: 'Travel fee', es: 'Traslado' },
  statutoryFees: { en: 'How pricing works', es: 'Cómo se cotiza' },
};

export function t(key: string, lang: Lang): string {
  const v = UI[key];
  if (!v) throw new Error(`Missing UI string: ${key}`);
  return v[lang];
}
