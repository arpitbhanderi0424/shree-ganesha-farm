import React, { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { LocaleProvider, Trans, languages, useLocale } from "./i18n.jsx";
const PHONE = "919712767466";
const ADDRESS = "Shree Ganesha Farm, Outer Ring Rd, near the Sheraton Tower, Surat, Gujarat 394107";
const MAP_QUERY = encodeURIComponent(ADDRESS);
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;
const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const image = name => `${import.meta.env.BASE_URL}images/${name}`;
const routes = [["હોમ", "home", "/"], ["અમારી ઓળખ", "about", "/about"], ["ગેલેરી", "gallery", "/gallery"], ["સ્થળ", "venues", "/venues"], ["પેકેજ", "packages", "/packages"], ["સુવિધાઓ", "services", "/services"], ["સંપર્ક", "contact", "/contact"]];
function routeFromHash() {
  const slug = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  return routes.some(([, key]) => key === slug) ? slug : "home";
}
function BrandMark() {
  return <span className="brand-mark"><img src={image("shree-ganesha-farm-logo.jpeg")} alt="" /></span>;
}
function Header({
  page
}) {
  const [open, setOpen] = useState(false);
  const {
    language,
    setLanguage,
    t
  } = useLocale();
  useEffect(() => setOpen(false), [page]);
  return <header className="site-header"><div className="header-inner">
    <a className="brand" href="#/"><BrandMark /><span><strong><Trans>શ્રી ગણેશ ફાર્મ</Trans></strong><small><Trans>મોટા વરાછા · સુરત</Trans></small></span></a>
    <button className={`menu-button ${open ? "active" : ""}`} onClick={() => setOpen(!open)} aria-label={t(open ? "મેનુ બંધ કરો" : "મેનુ ખોલો")} aria-expanded={open}><i /><i /></button>
    <nav className={open ? "nav open" : "nav"} aria-label={t("મુખ્ય નેવિગેશન")}>{routes.map(([label, key, path]) => <a key={key} className={page === key ? "current" : ""} href={`#${path}`}><Trans>{label}</Trans></a>)}<div className="language-switch" aria-label={t("ભાષા પસંદ કરો")}>{languages.map(({
            code,
            label
          }) => <button key={code} type="button" lang={code} aria-pressed={language === code} onClick={() => setLanguage(code)}>{label}</button>)}</div><a className="nav-book" href="#/contact"><Trans>તારીખ પૂછો</Trans> <span><Trans>↗</Trans></span></a></nav>
  </div></header>;
}
function Footer() {
  return <footer className="footer"><div className="footer-inner wrap"><div className="footer-brand-block"><a className="brand footer-brand" href="#/"><BrandMark /><span><strong><Trans>શ્રી ગણેશ ફાર્મ</Trans></strong><small><Trans>દરેક પ્રસંગનું પોતાનું આંગણું</Trans></small></span></a><p><Trans>તમારા પરિવારના ખાસ દિવસો માટે એક ખુલ્લું, ઉષ્માભર્યું સ્થળ.</Trans></p></div><div className="footer-col"><span className="footer-label"><Trans>મળવા આવો</Trans></span><a href={MAP_URL} target="_blank" rel="noreferrer">{ADDRESS}<Trans> ↗</Trans></a><span><Trans>દરરોજ · સવારે 8:30 થી રાત્રે 8</Trans></span></div><div className="footer-col"><span className="footer-label"><Trans>ચાલો વાત કરીએ</Trans></span><a href={`tel:+${PHONE}`}><Trans>+91 97127 67466</Trans></a><a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer"><Trans>WhatsApp પર સંદેશ ↗</Trans></a></div></div><div className="footer-bottom wrap"><span><Trans>© </Trans>{new Date().getFullYear()}<Trans> શ્રી ગણેશ ફાર્મ</Trans></span><a href="#/contact"><Trans>તમારા પ્રસંગની વાત કરીએ </Trans><span><Trans>↗</Trans></span></a></div></footer>;
}
function PageHero({
  eyebrow,
  title,
  description,
  photo = "wedding-lawn.webp",
  position,
  actions
}) {
  return <section className="page-hero"><img src={image(photo)} alt="" style={{
      objectPosition: position || "center"
    }} /><div className="page-hero-shade" /><div className="page-hero-copy wrap"><p className="eyebrow"><Trans>{eyebrow}</Trans></p><h1>{title}</h1>{description && <p className="hero-subtitle"><Trans>{description}</Trans></p>}{actions && <div className="hero-actions">{actions}</div>}<span className="hero-scroll"><Trans>નીચે જુઓ</Trans> <span><Trans>↓</Trans></span></span></div></section>;
}
function SectionTitle({
  eyebrow,
  title,
  copy,
  light = false
}) {
  const renderedTitle = typeof title === "string" ? title.split("<br/>").map((part, index) => <React.Fragment key={index}>{index > 0 && <br />}<Trans>{part}</Trans></React.Fragment>) : title;
  return <div className={`section-title ${light ? "light" : ""}`}><p className="eyebrow"><Trans>{eyebrow}</Trans></p><h2>{renderedTitle}</h2>{copy && <p className="section-copy"><Trans>{copy}</Trans></p>}</div>;
}
function Photo({
  file,
  alt,
  className = "",
  caption
}) {
  const {
    t
  } = useLocale();
  return <figure className={`photo ${className}`}><img src={image(file)} alt={t(alt)} loading="lazy" />{caption && <figcaption><Trans>{caption}</Trans></figcaption>}</figure>;
}
function InstallAppPromo() {
  const { language } = useLocale();
  const [installPrompt, setInstallPrompt] = useState(null);
  const [showInstructions, setShowInstructions] = useState(false);
  const [installed, setInstalled] = useState(false);
  const copy = {
    gu: {
      eyebrow: "તમારા ફોનમાં",
      title: "ફ્રીમાં app ઉમેરો",
      body: "ફાર્મની websiteને home screen પરથી appની જેમ ખોલો. કોઈ Play Store account કે feeની જરૂર નથી.",
      button: "Install app",
      apk: "Android APK download કરો",
      apkNote: "APK ફક્ત Android માટે છે. iPhone માટે ઉપરની install સૂચનાઓ વાપરો.",
      android: "Android: Chromeમાં ⋮ ખોલો અને ‘Install app’ અથવા ‘Add to Home screen’ પસંદ કરો.",
      iphone: "iPhone: Safariમાં Share દબાવો અને ‘Add to Home Screen’ પસંદ કરો.",
      other: "બીજા browserમાં આ website ખૂલે છે; app ઉમેરવાનો વિકલ્પ ન દેખાય તો Chrome (Android) અથવા Safari (iPhone) અજમાવો.",
      done: "App તમારા ફોનમાં ઉમેરાઈ ગઈ છે.",
    },
    en: {
      eyebrow: "ON YOUR PHONE",
      title: "Add the app for free",
      body: "Open the farm website like an app from your home screen. No Play Store account or fee is needed.",
      button: "Install app",
      apk: "Download Android APK",
      apkNote: "The APK is for Android only. On iPhone, use the install instructions above.",
      android: "Android: Open ⋮ in Chrome and choose ‘Install app’ or ‘Add to Home screen’.",
      iphone: "iPhone: In Safari, tap Share, then choose ‘Add to Home Screen’.",
      other: "The website works in other browsers too. If you don’t see an install option, try Chrome on Android or Safari on iPhone.",
      done: "The app has been added to your phone.",
    },
    hi: {
      eyebrow: "आपके फ़ोन पर",
      title: "ऐप मुफ़्त में जोड़ें",
      body: "फ़ार्म की वेबसाइट को होम स्क्रीन से ऐप की तरह खोलें। Play Store खाते या शुल्क की ज़रूरत नहीं है।",
      button: "ऐप इंस्टॉल करें",
      apk: "Android APK डाउनलोड करें",
      apkNote: "APK केवल Android के लिए है। iPhone पर ऊपर दिए गए install निर्देश अपनाएँ।",
      android: "Android: Chrome में ⋮ खोलें और ‘Install app’ या ‘Add to Home screen’ चुनें।",
      iphone: "iPhone: Safari में Share दबाएँ, फिर ‘Add to Home Screen’ चुनें।",
      other: "वेबसाइट दूसरे ब्राउज़र में भी खुलेगी। Install विकल्प न दिखे तो Android पर Chrome या iPhone पर Safari आज़माएँ।",
      done: "ऐप आपके फ़ोन में जोड़ दी गई है।",
    },
  }[language];

  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone) setInstalled(true);
    const onPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function handleInstall() {
    if (!installPrompt) {
      setShowInstructions((open) => !open);
      return;
    }
    await installPrompt.prompt();
    const result = await installPrompt.userChoice;
    if (result?.outcome === "accepted") setInstalled(true);
    setInstallPrompt(null);
  }

  if (Capacitor.isNativePlatform()) return null;

  return <section className="install-promo wrap" aria-label={copy.title}>
    <div className="install-promo-mark"><BrandMark /></div>
    <div className="install-promo-copy">
      <p className="eyebrow">{copy.eyebrow}</p>
      <h2>{installed ? copy.done : copy.title}</h2>
      {!installed && <p>{copy.body}</p>}
    </div>
    {!installed && <button className="button button-coral install-promo-button" type="button" onClick={handleInstall}>{copy.button} <span aria-hidden="true">↗</span></button>}
    <div className="install-apk">
      <a href={`${import.meta.env.BASE_URL}downloads/shree-ganesha-farm.apk`} download="Shree-Ganesha-Farm.apk">{copy.apk} <span aria-hidden="true">↓</span></a>
      <small>{copy.apkNote}</small>
    </div>
    {showInstructions && !installed && <div className="install-promo-help">
      <p>{copy.android}</p>
      <p>{copy.iphone}</p>
      <p>{copy.other}</p>
    </div>}
  </section>;
}
function Home() {
  const { t } = useLocale();
  return <>
    <PageHero
      eyebrow="મોટા વરાછા · સુરત"
      title={<><Trans>જ્યાં પ્રસંગો</Trans><br/><Trans>ઘરના લાગે.</Trans></>}
      description="પરિવાર, મિત્રો અને યાદ રહી જાય એવી પળો માટે એક ખુલ્લું આંગણું."
      photo="wedding-lawn.webp"
      position="center 57%"
      actions={<>
        <a className="button button-gold" href="#/contact"><Trans>તારીખ પૂછો</Trans> ↗</a>
        <a className="button button-outline" href={`https://wa.me/${PHONE}?text=${encodeURIComponent(t("નમસ્તે, અમારો પ્રસંગ છે—તારીખ ઉપલબ્ધતા જણાવશો?"))}`} target="_blank" rel="noreferrer"><Trans>WhatsApp પર વાત કરો</Trans> ↗</a>
      </>}
    />
    <InstallAppPromo />
    <div className="occasion-ribbon"><span><Trans>સગાઈ</Trans></span><b><Trans>✳</Trans></b><span><Trans>મહેંદી</Trans></span><b><Trans>✳</Trans></b><span><Trans>સંગીત</Trans></span><b><Trans>✳</Trans></b><span><Trans>લગ્ન</Trans></span><b><Trans>✳</Trans></b><span><Trans>રિસેપ્શન</Trans></span><b><Trans>✳</Trans></b><span><Trans>તમારી ઉજવણી</Trans></span></div>
    <section className="home-intro wrap section-pad"><div className="home-intro-copy"><p className="eyebrow"><Trans>આંગણું તમારું</Trans></p><h2><Trans>પહેલી મુલાકાતથી</Trans><br /><Trans>મંડપ સુધી.</Trans></h2><p><Trans>ઉજવણીનો દિવસ અનેક નાની નાની યાદોથી બને છે. શ્રી ગણેશ ફાર્મમાં ખુલ્લી લોન, ઓળખીતું આતિથ્ય અને તમારા પરિવારની રીત પ્રમાણે ગોઠવાયેલી જગ્યા—બધું એક જ સરનામે.</Trans></p><a className="text-link" href="#/about"><Trans>અમારી ઓળખ </Trans><span><Trans>↗</Trans></span></a></div><Photo file="farm-entry.webp" alt="વેલીઓથી ઘેરાયેલો શ્રી ગણેશ ફાર્મનો પ્રવેશ" caption="લીલાછમ પ્રવેશ · મોટા વરાછા" className="intro-photo" /></section>
    <section className="farm-film section-pad"><div className="wrap farm-film-grid"><div className="farm-film-copy"><p className="eyebrow"><Trans>ફાર્મની ઝલક</Trans></p><h2><Trans>એક ઉજવણીની</Trans><br/><Trans>નાની ઝલક.</Trans></h2><p><Trans>લાઇટથી સજાયેલું પ્રવેશદ્વાર અને ફાર્મની લોન—આ વિડિયોમાં એક પ્રસંગની ઝલક જુઓ.</Trans></p><span className="film-caption"><Trans>ફાર્મની લોન · સાંજની ઉજવણી.</Trans></span></div><div className="farm-film-frame"><video controls playsInline preload="metadata" poster={image("farm-evening-poster.jpg")} aria-label={t("શ્રી ગણેશ ફાર્મની ઉજવણીનો વિડિયો")}><source src={`${import.meta.env.BASE_URL}videos/farm-evening.mp4`} type="video/mp4"/><Trans>તમારું browser વિડિયો ચલાવી શકતું નથી.</Trans></video></div></div></section>
    <section className="home-venue section-pad"><div className="wrap"><SectionTitle eyebrow="તમારા પ્રસંગ માટે તૈયાર" title="તમારી ઉજવણીનું પોતીકું દૃશ્ય." copy="ખુલ્લી લોનથી લઈને ફાર્મના પ્રવેશદ્વાર સુધી, દરેક ખૂણામાં તમારા દિવસને ગોઠવવાની જગ્યા છે." /><div className="home-photo-pair"><Photo file="wedding-lawn.webp" alt="ફાર્મની ખુલ્લી લોનમાં ગોઠવાયેલી બેઠક" caption="ખુલ્લી લોન" /><Photo file="farm-facade.webp" alt="શ્રી ગણેશ ફાર્મનું ગુલાબી પ્રવેશદ્વાર" caption="ફાર્મનું પ્રવેશદ્વાર" /></div><a className="text-link" href="#/venues"><Trans>સ્થળની ઝલક જુઓ </Trans><span><Trans>↗</Trans></span></a></div></section>
    <section className="home-services section-pad"><div className="wrap service-home-grid"><SectionTitle eyebrow="સાથે ગોઠવાયેલી વ્યવસ્થા" title="આંગણું તમારું.<br/>વ્યવસ્થા અમારી." copy="તમારા પ્રસંગને સરળતાથી ગોઠવવા માટેની વાત એક મુલાકાતથી શરૂ કરીએ." light /><div className="service-lines">{[["01", "ખુલ્લી લોન", "મંડપ, બેઠક અને ભોજનની ગોઠવણ માટે."], ["02", "તૈયારીના રૂમ", "કુટુંબ માટે આરામથી તૈયાર થવાની જગ્યા."], ["03", "સજાવટ અને ભોજન", "તમારી પસંદની વ્યવસ્થા વિશે વાત કરીએ."]].map(([n, title, detail]) => <a key={n} href="#/services"><span>{n}</span><div><strong><Trans>{title}</Trans></strong><small><Trans>{detail}</Trans></small></div><b><Trans>↗</Trans></b></a>)}</div></div></section>
    <FAQSection />
    <ContactBand />
  </>;
}
function FAQSection() {
  const questions = [
    ["ફાર્મનું સરનામું શું છે?", "આ શ્રી ગણેશ ફાર્મનું સરનામું છે:"],
    ["મુલાકાતનો સમય શું છે?", "દરરોજ સવારે 8:30 થી રાત્રે 8 વાગ્યા સુધી. આવતાં પહેલાં ફોન કરીને સમયની પુષ્ટિ કરો."],
    ["તારીખની ઉપલબ્ધતા કેવી રીતે પૂછું?", "સંપર્ક પેજનું ફોર્મ તમારી વિગતો સાથે WhatsApp ખોલે છે. ત્યાંથી પસંદગીની તારીખ મોકલો."],
    ["ક્ષમતા અને સુવિધાઓ ક્યાંથી પુષ્ટિ કરું?", "ક્ષમતા અને ઉપલબ્ધ સુવિધાઓ પ્રસંગ તથા તારીખ પ્રમાણે બદલાઈ શકે છે. વિગતો માટે સીધો સંપર્ક કરો."],
  ];
  return <section className="faq-section section-pad"><div className="wrap faq-layout"><SectionTitle eyebrow="ઝડપી જવાબો" title="મુલાકાત પહેલાં પૂછો." copy="સ્થળ, મુલાકાત અને આયોજન વિશે સામાન્ય પ્રશ્નો."/><div className="faq-list">{questions.map(([question,answer],index)=><details className="faq-item" key={question}><summary><Trans>{question}</Trans><span aria-hidden="true">+</span></summary><div className="faq-answer"><p><Trans>{answer}</Trans></p>{index===0&&<a href={MAP_URL} target="_blank" rel="noreferrer">{ADDRESS} ↗</a>}</div></details>)}</div></div></section>;
}
function About() {
  return <><PageHero eyebrow="શ્રી ગણેશ ફાર્મ · સુરત" title={<><Trans>આંગણું,</Trans><br /><Trans>આવકાર માટે.</Trans></>} description="તમારા પ્રસંગને તમારી રીતે જીવવા માટેનું ખુલ્લું સ્થળ." photo="farm-entry.webp" position="center 44%" /><section className="about-story wrap section-pad"><div><p className="eyebrow"><Trans>અમારી ઓળખ</Trans></p><h2><Trans>ગુજરાતી પ્રસંગો,</Trans><br /><Trans>પોતાના આંગણામાં.</Trans></h2></div><div className="about-copy"><p><Trans>લગ્ન એટલે ફક્ત એક દિવસ નહીં—એમાં પરિવારની મુલાકાતો, રીતરિવાજો, સંગીત અને સાથે વિતાવેલી ઘડીઓ છે. શ્રી ગણેશ ફાર્મ એ બધાને એક જ જગ્યાએ માણવા માટેનું આંગણું છે.</Trans></p><p><Trans>મોટા વરાછામાં આવેલું આ સ્થળ ખુલ્લી લોન અને ફાર્મના આગવા પ્રવેશ સાથે તમારા પરિવારને પોતાની રીતે ઉજવણી કરવાની જગ્યા આપે છે.</Trans></p><a className="text-link" href="#/contact"><Trans>મુલાકાત ગોઠવો </Trans><span><Trans>↗</Trans></span></a></div></section><section className="about-image-band"><div className="wrap about-image-layout"><Photo file="farm-facade.webp" alt="ફાર્મનું સજાવટવાળું પ્રવેશદ્વાર" caption="આવકાર · શ્રી ગણેશ ફાર્મ" /><div><p className="eyebrow"><Trans>પહેલી મુલાકાતથી</Trans></p><h2><Trans>આવકાર,</Trans><br /><Trans>વ્યવસ્થા અને</Trans><br /><Trans>યાદ.</Trans></h2><p><Trans>સ્થળની મુલાકાતે આવીને લોન અને ઉપલબ્ધ સુવિધાઓ તમારી આંખે જુઓ. તમારા પ્રસંગની તારીખ અને ગોઠવણ વિશે સાથે વાત કરીએ.</Trans></p></div></div></section><section className="values wrap section-pad"><SectionTitle eyebrow="ફાર્મની વાત" title="યાદ બની રહે એવી શરૂઆત." /><div className="value-grid">{[["01", "આવકાર", "મુલાકાત માટે સરળતાથી સંપર્ક કરો."], ["02", "ખુલ્લી જગ્યા", "તમારા કાર્યક્રમ મુજબ ગોઠવણ વિશે વાત કરીએ."], ["03", "તમારો પ્રસંગ", "રીત-રિવાજ અને મહેમાનો પ્રમાણે આયોજન."]].map(([n, title, detail]) => <article key={n}><span>{n}</span><h3><Trans>{title}</Trans></h3><p><Trans>{detail}</Trans></p></article>)}</div></section><ContactBand /></>;
}
function Gallery() {
  const [selected, setSelected] = useState(null);
  const { t } = useLocale();
  const photos = [{
    file: "wedding-lawn.webp",
    title: "લોનની ગોઠવણ",
    alt: "ફાર્મની લોન પર લગ્ન માટેની બેઠક"
  }, {
    file: "farm-entry.webp",
    title: "લીલાછમ પ્રવેશ",
    alt: "વેલીઓથી સજાયેલો પ્રવેશ"
  }, {
    file: "farm-facade.webp",
    title: "ફાર્મનું પ્રવેશદ્વાર",
    alt: "ગુલાબી રંગનું ફાર્મ પ્રવેશદ્વાર"
  }];
  useEffect(() => {
    const close = e => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return <><PageHero eyebrow="સ્થળની એક ઝલક" title={<><Trans>ઉજવણીના</Trans><br /><Trans>રંગો.</Trans></>} description="ખુલ્લી લોન, હરિયાળો પ્રવેશ અને તમારી કલ્પનાને મળતી જગ્યા." photo="wedding-lawn.webp" /><section className="gallery-page wrap section-pad"><div className="gallery-toolbar"><SectionTitle eyebrow="શ્રી ગણેશ ફાર્મ" title="ફાર્મની ગેલેરી." copy="આ સ્થળની મુલાકાતે આવીને તેને નજીકથી જુઓ." /><a className="text-link" href="#/contact"><Trans>તમારી મુલાકાત ગોઠવો ↗</Trans></a></div><div className="gallery-mosaic">{photos.map((p, i) => <button className={`mosaic-item mosaic-${i + 1}`} key={p.file} onClick={() => setSelected(p)} aria-label={`${t(p.title)} ${t("મોટું જુઓ")}`}><img src={image(p.file)} alt={t(p.alt)} loading="lazy" /><span>{String(i + 1).padStart(2, "0")} <b><Trans>{p.title}</Trans></b><i><Trans>↗</Trans></i></span></button>)}<div className="mosaic-note"><span className="eyebrow"><Trans>તમારી કલ્પનાનું કેનવાસ</Trans></span><p><Trans>તમારી સજાવટ અને પ્રસંગથી આંગણાને નવો રંગ આપો.</Trans></p><a href="#/contact"><Trans>વાત શરૂ કરો ↗</Trans></a></div></div><div className="gallery-video-card"><div className="gallery-video-copy"><p className="eyebrow"><Trans>Farm video preview</Trans></p><h3><Trans>Another look at the farm.</Trans></h3><p><Trans>Watch this farm video in the gallery.</Trans></p></div><video controls playsInline preload="metadata" poster={image("farm-evening-poster.jpg")} aria-label={t("Farm video")}><source src={`${import.meta.env.BASE_URL}videos/farm-1104.mp4`} type="video/mp4"/><Trans>Your browser cannot play this video.</Trans></video></div><p className="placeholder-note"><Trans>આ ગેલેરીમાં વધુ પ્રસંગોના ફોટા ઉમેરવાના છે.</Trans></p></section>{selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={t(selected.title)} onClick={() => setSelected(null)}><button onClick={() => setSelected(null)} aria-label={t("બંધ કરો")}><Trans>×</Trans></button><img src={image(selected.file)} alt={t(selected.alt)} /><p><Trans>{selected.title}</Trans></p></div>}</>;
}
function Venues() {
  return <><PageHero eyebrow="એક આંગણું · અનેક પ્રસંગો" title={<><Trans>એક આંગણું.</Trans><br /><Trans>અનેક પ્રસંગો.</Trans></>} description="તમારા મહેમાનો અને કાર્યક્રમ મુજબ જગ્યા ગોઠવવાની શક્યતા." photo="farm-facade.webp" position="center 50%" /><section className="venue-page wrap section-pad"><SectionTitle eyebrow="સ્થળને નજીકથી જાણો" title="તમારા પ્રસંગનું માપ." copy="લોન અને ફાર્મની મુલાકાત લો. ગોઠવણ અને ઉપલબ્ધતા વિશે સ્થળ પર વાત કરી શકાય." /><div className="venue-features"><article className="venue-feature venue-feature-large"><Photo file="wedding-lawn.webp" alt="ફાર્મની લોનમાં ગોઠવાયેલી લગ્ન બેઠક" /><span className="eyebrow"><Trans>01 · ખુલ્લી લોન</Trans></span><h3><Trans>તમારા કાર્યક્રમ માટે ખુલ્લી જગ્યા.</Trans></h3><p><Trans>મંડપ, બેઠક અને ભોજનની ગોઠવણ વિશે સ્થળની મુલાકાત સમયે વાત કરીએ.</Trans></p></article><article className="venue-feature venue-feature-small"><Photo file="farm-facade.webp" alt="ફાર્મનું અનોખું પ્રવેશદ્વાર" /><span className="eyebrow"><Trans>02 · ફાર્મનું પ્રવેશદ્વાર</Trans></span><h3><Trans>આવકારની પહેલી છાપ.</Trans></h3><p><Trans>ફાર્મનો પ્રવેશ તમારા ફોટા અને મહેમાનોના સ્વાગત માટે એક આગવી પૃષ્ઠભૂમિ આપે છે.</Trans></p></article><article className="venue-visit"><p className="eyebrow"><Trans>આંખે જુઓ, પછી નક્કી કરો</Trans></p><h3><Trans>સ્થળ જોવા આવો.</Trans></h3><p><Trans>લોન, ગોઠવણ અને તમારી તારીખ વિશે રૂબરૂ વાત કરવા સંપર્ક કરો.</Trans></p><a className="button button-coral" href="#/contact"><Trans>મુલાકાત ગોઠવો </Trans><span><Trans>↗</Trans></span></a></article></div><p className="placeholder-note"><Trans>ક્ષમતા અને ઉપલબ્ધ સુવિધાઓ સ્થળની મુલાકાત સમયે પુષ્ટિ કરશો.</Trans></p></section></>;
}
function Packages() {
  const tiers = [["01", "મિલન", "પરિવાર સાથેનો નાનો પ્રસંગ", "સ્થળની તારીખ અને ઉપયોગ", "લોનની ગોઠવણ વિશે વાત", "મૂળભૂત સુવિધાઓની વિગતો"], ["02", "ઉજવણી", "લગ્ન અને રિસેપ્શન", "પ્રસંગ મુજબ સ્થળનો ઉપયોગ", "બેઠક અને ભોજનની ગોઠવણ", "સુવિધાઓ અને સમયની ચર્ચા"], ["03", "તમારી રીત", "ઘણા દિવસની ઉજવણી", "એકથી વધુ પ્રસંગોની યોજના", "દિવસ પ્રમાણે ગોઠવણ", "વ્યક્તિગત આયોજનની વાત"]];
  return <><PageHero eyebrow="તમારા પ્રસંગ પ્રમાણે" title={<><Trans>તમારો પ્રસંગ</Trans><br /><Trans>મુખ્ય છે.</Trans></>} description="તમારી જરૂરિયાત સાંભળીને સ્થળ અને વ્યવસ્થાની વાત કરીએ." photo="farm-entry.webp" /><section className="packages-page wrap section-pad"><SectionTitle eyebrow="દરેક પરિવારની જરૂર અલગ" title="તમારા માટે કઈ ગોઠવણ?" copy="નીચેની વિગતો વાતની શરૂઆત છે. કિંમત, ઉપલબ્ધતા અને સુવિધાઓ માટે અમારો સંપર્ક કરો." /><div className="package-cards">{tiers.map(([n, name, desc, ...items], i) => <article className={`package-card package-${i + 1}`} key={name}><span className="package-number">{n}<Trans> / પ્રસંગ</Trans></span><h3><Trans>{name}</Trans></h3><p><Trans>{desc}</Trans></p><div className="package-lines">{items.map(item => <span key={item}><b><Trans>+</Trans></b><Trans>{item}</Trans></span>)}</div><a href="#/contact"><Trans>વિગતો પૂછો </Trans><span><Trans>↗</Trans></span></a></article>)}</div><div className="custom-package"><div><p className="eyebrow"><Trans>બીજી કોઈ ગોઠવણ?</Trans></p><h3><Trans>તમારા પ્રસંગથી શરૂ કરીએ.</Trans></h3><p><Trans>મહેમાનોની સંખ્યા, તારીખ અને કાર્યક્રમ જણાવો—તમારી જરૂર મુજબ વાત કરીશું.</Trans></p></div><a className="button button-teal" href="#/contact"><Trans>તમારો પ્રસંગ જણાવો ↗</Trans></a></div><p className="placeholder-note"><Trans>કોઈ નિશ્ચિત ભાવ દર્શાવ્યા નથી. કૃપા કરીને ઉપલબ્ધતા અને અંદાજ માટે સીધો સંપર્ક કરો.</Trans></p></section></>;
}
function Services() {
  const { t } = useLocale();
  const items = [["01", "સ્થળની મુલાકાત", "લોન અને સુવિધાઓ જાતે જોઈને તારીખ અને આયોજન વિશે વાત કરો."], ["02", "પ્રસંગની ગોઠવણ", "તમારા કાર્યક્રમ અને મહેમાનો મુજબ બેઠક અને ઉપયોગની ચર્ચા."], ["03", "સજાવટ", "તમારી પસંદની સજાવટ અને મંડપ અંગે સ્થળ પર વાત કરીએ."], ["04", "ભોજન", "ભોજનની વ્યવસ્થા અને તમારી પસંદ વિશે સંપર્ક સમયે પૂછો."], ["05", "તૈયારીના રૂમ", "પરિવાર માટે રૂમની ઉપલબ્ધતા અને ઉપયોગની વિગતો જાણો."], ["06", "સમય અને સુવિધાઓ", "તમારી તારીખ માટે ઉપલબ્ધ સુવિધા, સમય અને વ્યવસ્થા પુષ્ટિ કરો."], ["07", "CCTV કેમેરા", "ફાર્મમાં સુરક્ષા માટે CCTV સુવિધા ઉપલબ્ધ છે. વ્યવસ્થાની વિગતો માટે પૂછો."]];
  return <><PageHero eyebrow="સહજ આયોજન માટે" title={<><Trans>ઉજવણીની</Trans><br /><Trans>ગોઠવણી.</Trans></>} description="તમારી યોજના સાંભળીએ, પછી એક એક વ્યવસ્થા સાથે ગોઠવીએ." photo="wedding-lawn.webp" /><section className="services-page wrap section-pad"><SectionTitle eyebrow="તમારી યાદીમાંથી" title="કઈ બાબતે વાત કરવી છે?" copy="દરેક પ્રસંગ જુદો હોય છે. સ્થળની મુલાકાતે તમારી જરૂરિયાતો સાથે આવો." /><div className="service-list">{items.map(([n, title, detail]) => <article key={n}><span className="service-index">{n}</span><h3><Trans>{title}</Trans></h3><p><Trans>{detail}</Trans></p><a href="#/contact" aria-label={`${t(title)} ${t("વિગતો પૂછો")}`}><Trans>↗</Trans></a></article>)}</div></section><section className="services-photo section-pad"><div className="wrap services-photo-inner"><Photo file="farm-entry.webp" alt="ફાર્મનો હરિયાળો પ્રવેશ" caption="સ્વાગત છે · શ્રી ગણેશ ફાર્મ" /><div><p className="eyebrow"><Trans>આવો, સાથે ગોઠવીએ</Trans></p><h2><Trans>યાદગાર દિવસ</Trans><br /><Trans>સરળતાથી શરૂ થાય.</Trans></h2><p><Trans>તમારી તારીખ અને આયોજન વિશે વાત કરવા અમને ફોન કરો અથવા WhatsApp પર લખો.</Trans></p><a className="button button-coral" href="#/contact"><Trans>વાત શરૂ કરો ↗</Trans></a></div></div></section></>;
}
function Contact() {
  const [status, setStatus] = useState("");
  const { t } = useLocale();
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const msg = [t("નમસ્તે, શ્રી ગણેશ ફાર્મમાં પ્રસંગ માટે પૂછપરછ કરવી છે."), `${t("નામ:")} ${data.get("name")}`, `${t("પ્રસંગ:")} ${data.get("event") || t("હજુ નક્કી નથી")}`, `${t("તારીખ:")} ${data.get("date") || t("હજુ નક્કી નથી")}`, `${t("મહેમાનો:")} ${data.get("guests") || t("હજુ નક્કી નથી")}`, `${t("વિગતો:")} ${data.get("details") || "—"}`].join("\n");
    setStatus(t("WhatsAppમાં તમારી પૂછપરછ તૈયાર છે."));
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  }
  return <><PageHero eyebrow="શ્રી ગણેશ ફાર્મ · મોટા વરાછા" title={<><Trans>આવજો,</Trans><br /><Trans>વાત કરીએ.</Trans></>} description="તમારા પ્રસંગની તારીખ, ગોઠવણ અને મુલાકાત વિશે પૂછો." photo="farm-facade.webp" /><section className="contact-page wrap section-pad"><div className="contact-heading"><SectionTitle eyebrow="સંપર્ક" title="ફાર્મ જોવા આવશો." copy="તમારી તારીખ જણાવો. ઉપલબ્ધતા અને સ્થળની મુલાકાત માટે અમે વાત કરીશું." /><div className="contact-columns"><div className="contact-details"><div><span className="footer-label"><Trans>ફોન અને WhatsApp</Trans></span><a href={`tel:+${PHONE}`}><Trans>+91 97127 67466</Trans></a><a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer"><Trans>WhatsApp પર સંદેશ ↗</Trans></a></div><div><span className="footer-label"><Trans>સરનામું</Trans></span><a href={MAP_URL} target="_blank" rel="noreferrer">{ADDRESS}<Trans> ↗</Trans></a></div><div><span className="footer-label"><Trans>મુલાકાતનો સમય</Trans></span><p><Trans>દરરોજ · સવારે 8:30 થી રાત્રે 8</Trans></p></div></div><form className="inquiry-form" onSubmit={submit}><h3><Trans>તમારા પ્રસંગ વિશે જણાવો</Trans></h3><label><Trans>તમારું નામ</Trans><input name="name" autoComplete="name" required placeholder={t("નામ")} /></label><label><Trans>પ્રસંગ</Trans><select name="event" defaultValue=""><option value=""><Trans>પસંદ કરો</Trans></option><option><Trans>લગ્ન</Trans></option><option><Trans>રિસેપ્શન</Trans></option><option><Trans>સગાઈ</Trans></option><option><Trans>મહેંદી / સંગીત</Trans></option><option><Trans>અન્ય પ્રસંગ</Trans></option></select></label><div className="form-pair"><label><Trans>તારીખ</Trans><input name="date" type="date" min={today.toISOString().slice(0, 10)} /></label><label><Trans>મહેમાનો</Trans><input name="guests" type="number" min="1" placeholder={t("અંદાજે")} /></label></div><label><Trans>તમારો સંદેશ</Trans><textarea name="details" rows="3" placeholder={t("તમારી ગોઠવણ વિશે લખો")} /></label><button className="button button-coral" type="submit"><Trans>WhatsApp પર પૂછો ↗</Trans></button><p role="status" className="form-status">{status}</p></form></div></div><div className="map-card"><iframe title="Shree Ganesha Farm location on Google Maps" src={MAP_EMBED_URL} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><a className="map-label" href={MAP_URL} target="_blank" rel="noreferrer"><b><Trans>શ્રી ગણેશ ફાર્મ · સુરત</Trans></b><small><Trans>Google Maps માં દિશા જુઓ ↗</Trans></small></a></div></section></>;
}
function ContactBand() {
  return <section className="contact-band"><div className="wrap contact-band-inner"><div><p className="eyebrow"><Trans>તમારા દિવસની શરૂઆત અહીંથી</Trans></p><h2><Trans>આંગણું તૈયાર છે.</Trans><br /><Trans>હવે પ્રસંગ તમારો.</Trans></h2><a className="button button-gold" href="#/contact"><Trans>વાત શરૂ કરીએ ↗</Trans></a><a className="band-phone" href={`tel:+${PHONE}`}><Trans>+91 97127 67466</Trans></a></div><Photo file="farm-facade.webp" alt="શ્રી ગણેશ ફાર્મનું પ્રવેશદ્વાર" caption="મુલાકાત માટે આવકાર છે" /></div></section>;
}
const pages = {
  home: Home,
  about: About,
  gallery: Gallery,
  venues: Venues,
  packages: Packages,
  services: Services,
  contact: Contact
};
export default function App() {
  return <LocaleProvider><Site /></LocaleProvider>;
}

function Site() {
  const { t, language } = useLocale();
  const [page, setPage] = useState(routeFromHash);
  useEffect(() => {
    const change = () => {
      setPage(routeFromHash());
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    const prefersLessMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersLessMotion || !("IntersectionObserver" in window)) return;
    const sections = [...document.querySelectorAll("#main-content > section:not(.page-hero)")];
    if (!sections.length) return;
    document.documentElement.classList.add("has-scroll-reveal");
    sections.forEach((section, index) => {
      section.classList.add("scroll-reveal");
      section.style.transitionDelay = `${Math.min(index, 5) * 55}ms`;
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [page]);
  const Current = pages[page] || Home;
  useEffect(() => {
    document.title = `${t(routes.find(([, key]) => key === page)?.[0] || "હોમ")} | ${t("શ્રી ગણેશ ફાર્મ")}`;
  }, [page, language, t]);
  return <><a className="skip-link" href="#main-content"><Trans>મુખ્ય સામગ્રી પર જાઓ</Trans></a><Header page={page} /><main id="main-content" key={page} className="page-content"><Current /></main><Footer /><a className="mobile-call" href={`tel:+${PHONE}`} aria-label={t("ફોન કરો")}><Trans>ફોન કરો </Trans><span><Trans>↗</Trans></span></a></>;
}
