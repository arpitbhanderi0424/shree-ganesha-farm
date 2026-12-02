import React, { useEffect, useState } from "react";

const PHONE = "919712767466";
const ADDRESS = "The Sheraton Tower, Outer Ring Road, Mota Varachha, Surat";
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Shree Ganesha Farm, ${ADDRESS}`)}`;
const image = (name) => `${import.meta.env.BASE_URL}images/${name}`;
const routes = [
  ["હોમ", "home", "/"], ["અમારી ઓળખ", "about", "/about"],
  ["ગેલેરી", "gallery", "/gallery"], ["સ્થળ", "venues", "/venues"],
  ["પેકેજ", "packages", "/packages"], ["સુવિધાઓ", "services", "/services"],
  ["સંપર્ક", "contact", "/contact"],
];

function routeFromHash() {
  const slug = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  return routes.some(([, key]) => key === slug) ? slug : "home";
}

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="30" fill="#124a48" stroke="#dfc574"/><path d="M24 18 28 13l4 4 4-4 4 5-2 5H26l-2-5Z" fill="#dfc574"/><path d="M26 25c-5-5-12-3-12 3 0 4 4 7 10 5m14-8c5-5 12-3 12 3 0 4-4 7-10 5" stroke="#dfc574" strokeWidth="2"/><path d="M25 24c4-3 10-3 14 0v12c0 5-3 8-7 8s-7-3-7-8V24Z" fill="#faf5e9" stroke="#dfc574"/><circle cx="28.5" cy="31" r="1" fill="#124a48"/><circle cx="35.5" cy="31" r="1" fill="#124a48"/><path d="M32 42c0 6 7 6 7 1 0-2-1-3-3-4" stroke="#124a48" strokeWidth="2.5" strokeLinecap="round"/></svg></span>;
}

function Header({ page }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [page]);
  return <header className="site-header"><div className="header-inner">
    <a className="brand" href="#/" aria-label="શ્રી ગણેશ ફાર્મ - હોમ"><BrandMark/><span><strong>શ્રી ગણેશ ફાર્મ</strong><small>મોટા વરાછા · સુરત</small></span></a>
    <button className={`menu-button ${open ? "active" : ""}`} onClick={() => setOpen(!open)} aria-label={open ? "મેનુ બંધ કરો" : "મેનુ ખોલો"} aria-expanded={open}><i/><i/></button>
    <nav className={open ? "nav open" : "nav"} aria-label="મુખ્ય નેવિગેશન">{routes.map(([label, key, path]) => <a key={key} className={page === key ? "current" : ""} href={`#${path}`}>{label}</a>)}<a className="nav-book" href="#/contact">તારીખ પૂછો <span>↗</span></a></nav>
  </div></header>;
}

function Footer() {
  return <footer className="footer"><div className="footer-inner wrap"><div className="footer-brand-block"><a className="brand footer-brand" href="#/"><BrandMark/><span><strong>શ્રી ગણેશ ફાર્મ</strong><small>દરેક પ્રસંગનું પોતાનું આંગણું</small></span></a><p>તમારા પરિવારના ખાસ દિવસો માટે એક ખુલ્લું, ઉષ્માભર્યું સ્થળ.</p></div><div className="footer-col"><span className="footer-label">મળવા આવો</span><a href={MAP_URL} target="_blank" rel="noreferrer">{ADDRESS} ↗</a><span>દરરોજ · સવારે 8:30 થી રાત્રે 8</span></div><div className="footer-col"><span className="footer-label">ચાલો વાત કરીએ</span><a href={`tel:+${PHONE}`}>+91 97127 67466</a><a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer">WhatsApp પર સંદેશ ↗</a></div></div><div className="footer-bottom wrap"><span>© {new Date().getFullYear()} શ્રી ગણેશ ફાર્મ</span><a href="#/contact">તમારા પ્રસંગની વાત કરીએ <span>↗</span></a></div></footer>;
}

function PageHero({ eyebrow, title, description, photo = "wedding-lawn.jpg", position }) {
  return <section className="page-hero"><img src={image(photo)} alt="" style={{ objectPosition: position || "center" }}/><div className="page-hero-shade"/><div className="page-hero-copy wrap"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="hero-subtitle">{description}</p>}<span className="hero-scroll">નીચે જુઓ <span>↓</span></span></div></section>;
}

function SectionTitle({ eyebrow, title, copy, light = false }) {
  return <div className={`section-title ${light ? "light" : ""}`}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{copy && <p className="section-copy">{copy}</p>}</div>;
}

function Photo({ file, alt, className = "", caption }) {
  return <figure className={`photo ${className}`}><img src={image(file)} alt={alt} loading="lazy"/>{caption && <figcaption>{caption}</figcaption>}</figure>;
}

function Home() {
  return <><PageHero eyebrow="મોટા વરાછા · સુરત" title={<>જ્યાં પ્રસંગો<br/>ઘરના લાગે.</>} description="પરિવાર, મિત્રો અને યાદ રહી જાય એવી પળો માટે એક ખુલ્લું આંગણું." photo="wedding-lawn.jpg" position="center 57%"/><div className="occasion-ribbon"><span>સગાઈ</span><b>✳</b><span>મહેંદી</span><b>✳</b><span>સંગીત</span><b>✳</b><span>લગ્ન</span><b>✳</b><span>રિસેપ્શન</span><b>✳</b><span>તમારી ઉજવણી</span></div>
    <section className="home-intro wrap section-pad"><div className="home-intro-copy"><p className="eyebrow">આંગણું તમારું</p><h2>પહેલી મુલાકાતથી<br/>મંડપ સુધી.</h2><p>ઉજવણીનો દિવસ અનેક નાની નાની યાદોથી બને છે. શ્રી ગણેશ ફાર્મમાં ખુલ્લી લોન, ઓળખીતું આતિથ્ય અને તમારા પરિવારની રીત પ્રમાણે ગોઠવાયેલી જગ્યા—બધું એક જ સરનામે.</p><a className="text-link" href="#/about">અમારી ઓળખ <span>↗</span></a></div><Photo file="farm-entry.jpg" alt="વેલીઓથી ઘેરાયેલો શ્રી ગણેશ ફાર્મનો પ્રવેશ" caption="લીલાછમ પ્રવેશ · મોટા વરાછા" className="intro-photo"/></section>
    <section className="home-venue section-pad"><div className="wrap"><SectionTitle eyebrow="તમારા પ્રસંગ માટે તૈયાર" title="તમારી ઉજવણીનું પોતીકું દૃશ્ય." copy="ખુલ્લી લોનથી લઈને ફાર્મના પ્રવેશદ્વાર સુધી, દરેક ખૂણામાં તમારા દિવસને ગોઠવવાની જગ્યા છે."/><div className="home-photo-pair"><Photo file="wedding-lawn.jpg" alt="ફાર્મની ખુલ્લી લોનમાં ગોઠવાયેલી બેઠક" caption="ખુલ્લી લોન"/><Photo file="farm-facade.jpg" alt="શ્રી ગણેશ ફાર્મનું ગુલાબી પ્રવેશદ્વાર" caption="ફાર્મનું પ્રવેશદ્વાર"/></div><a className="text-link" href="#/venues">સ્થળની ઝલક જુઓ <span>↗</span></a></div></section>
    <section className="home-services section-pad"><div className="wrap service-home-grid"><SectionTitle eyebrow="સાથે ગોઠવાયેલી વ્યવસ્થા" title="આંગણું તમારું.<br/>વ્યવસ્થા અમારી." copy="તમારા પ્રસંગને સરળતાથી ગોઠવવા માટેની વાત એક મુલાકાતથી શરૂ કરીએ." light/><div className="service-lines">{[["01","ખુલ્લી લોન","મંડપ, બેઠક અને ભોજનની ગોઠવણ માટે."],["02","તૈયારીના રૂમ","કુટુંબ માટે આરામથી તૈયાર થવાની જગ્યા."],["03","સજાવટ અને ભોજન","તમારી પસંદની વ્યવસ્થા વિશે વાત કરીએ."]].map(([n,t,d])=><a key={n} href="#/services"><span>{n}</span><div><strong>{t}</strong><small>{d}</small></div><b>↗</b></a>)}</div></div></section>
    <ContactBand/>
  </>;
}

function About() {
  return <><PageHero eyebrow="શ્રી ગણેશ ફાર્મ · સુરત" title={<>આંગણું,<br/>આવકાર માટે.</>} description="તમારા પ્રસંગને તમારી રીતે જીવવા માટેનું ખુલ્લું સ્થળ." photo="farm-entry.jpg" position="center 44%"/><section className="about-story wrap section-pad"><div><p className="eyebrow">અમારી ઓળખ</p><h2>ગુજરાતી પ્રસંગો,<br/>પોતાના આંગણામાં.</h2></div><div className="about-copy"><p>લગ્ન એટલે ફક્ત એક દિવસ નહીં—એમાં પરિવારની મુલાકાતો, રીતરિવાજો, સંગીત અને સાથે વિતાવેલી ઘડીઓ છે. શ્રી ગણેશ ફાર્મ એ બધાને એક જ જગ્યાએ માણવા માટેનું આંગણું છે.</p><p>મોટા વરાછામાં આવેલું આ સ્થળ ખુલ્લી લોન અને ફાર્મના આગવા પ્રવેશ સાથે તમારા પરિવારને પોતાની રીતે ઉજવણી કરવાની જગ્યા આપે છે.</p><a className="text-link" href="#/contact">મુલાકાત ગોઠવો <span>↗</span></a></div></section><section className="about-image-band"><div className="wrap about-image-layout"><Photo file="farm-facade.jpg" alt="ફાર્મનું સજાવટવાળું પ્રવેશદ્વાર" caption="આવકાર · શ્રી ગણેશ ફાર્મ"/><div><p className="eyebrow">પહેલી મુલાકાતથી</p><h2>આવકાર,<br/>વ્યવસ્થા અને<br/>યાદ.</h2><p>સ્થળની મુલાકાતે આવીને લોન અને ઉપલબ્ધ સુવિધાઓ તમારી આંખે જુઓ. તમારા પ્રસંગની તારીખ અને ગોઠવણ વિશે સાથે વાત કરીએ.</p></div></div></section><section className="values wrap section-pad"><SectionTitle eyebrow="ફાર્મની વાત" title="યાદ બની રહે એવી શરૂઆત."/><div className="value-grid">{[["01","આવકાર","મુલાકાત માટે સરળતાથી સંપર્ક કરો."],["02","ખુલ્લી જગ્યા","તમારા કાર્યક્રમ મુજબ ગોઠવણ વિશે વાત કરીએ."],["03","તમારો પ્રસંગ","રીત-રિવાજ અને મહેમાનો પ્રમાણે આયોજન." ]].map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section><ContactBand/></>;
}

function Gallery() {
  const [selected, setSelected] = useState(null);
  const photos = [{file:"wedding-lawn.jpg",title:"લોનની ગોઠવણ",alt:"ફાર્મની લોન પર લગ્ન માટેની બેઠક"},{file:"farm-entry.jpg",title:"લીલાછમ પ્રવેશ",alt:"વેલીઓથી સજાયેલો પ્રવેશ"},{file:"farm-facade.jpg",title:"ફાર્મનું પ્રવેશદ્વાર",alt:"ગુલાબી રંગનું ફાર્મ પ્રવેશદ્વાર"}];
  useEffect(()=>{const close=(e)=>e.key==="Escape"&&setSelected(null);window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[]);
  return <><PageHero eyebrow="સ્થળની એક ઝલક" title={<>ઉજવણીના<br/>રંગો.</>} description="ખુલ્લી લોન, હરિયાળો પ્રવેશ અને તમારી કલ્પનાને મળતી જગ્યા." photo="wedding-lawn.jpg"/><section className="gallery-page wrap section-pad"><div className="gallery-toolbar"><SectionTitle eyebrow="શ્રી ગણેશ ફાર્મ" title="ફાર્મની ગેલેરી." copy="આ સ્થળની મુલાકાતે આવીને તેને નજીકથી જુઓ."/><a className="text-link" href="#/contact">તમારી મુલાકાત ગોઠવો ↗</a></div><div className="gallery-mosaic">{photos.map((p,i)=><button className={`mosaic-item mosaic-${i+1}`} key={p.file} onClick={()=>setSelected(p)} aria-label={`${p.title} મોટું જુઓ`}><img src={image(p.file)} alt={p.alt} loading="lazy"/><span>{String(i+1).padStart(2,"0")} <b>{p.title}</b><i>↗</i></span></button>)}<div className="mosaic-note"><span className="eyebrow">તમારી કલ્પનાનું કેનવાસ</span><p>તમારી સજાવટ અને પ્રસંગથી આંગણાને નવો રંગ આપો.</p><a href="#/contact">વાત શરૂ કરો ↗</a></div></div><p className="placeholder-note">આ ગેલેરીમાં વધુ પ્રસંગોના ફોટા ઉમેરવાના છે.</p></section>{selected&&<div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={()=>setSelected(null)}><button onClick={()=>setSelected(null)} aria-label="બંધ કરો">×</button><img src={image(selected.file)} alt={selected.alt}/><p>{selected.title}</p></div>}</>;
}

function Venues() {
  return <><PageHero eyebrow="એક આંગણું · અનેક પ્રસંગો" title={<>એક આંગણું.<br/>અનેક પ્રસંગો.</>} description="તમારા મહેમાનો અને કાર્યક્રમ મુજબ જગ્યા ગોઠવવાની શક્યતા." photo="farm-facade.jpg" position="center 50%"/><section className="venue-page wrap section-pad"><SectionTitle eyebrow="સ્થળને નજીકથી જાણો" title="તમારા પ્રસંગનું માપ." copy="લોન અને ફાર્મની મુલાકાત લો. ગોઠવણ અને ઉપલબ્ધતા વિશે સ્થળ પર વાત કરી શકાય."/><div className="venue-features"><article className="venue-feature venue-feature-large"><Photo file="wedding-lawn.jpg" alt="ફાર્મની લોનમાં ગોઠવાયેલી લગ્ન બેઠક"/><span className="eyebrow">01 · ખુલ્લી લોન</span><h3>તમારા કાર્યક્રમ માટે ખુલ્લી જગ્યા.</h3><p>મંડપ, બેઠક અને ભોજનની ગોઠવણ વિશે સ્થળની મુલાકાત સમયે વાત કરીએ.</p></article><article className="venue-feature venue-feature-small"><Photo file="farm-facade.jpg" alt="ફાર્મનું અનોખું પ્રવેશદ્વાર"/><span className="eyebrow">02 · ફાર્મનું પ્રવેશદ્વાર</span><h3>આવકારની પહેલી છાપ.</h3><p>ફાર્મનો પ્રવેશ તમારા ફોટા અને મહેમાનોના સ્વાગત માટે એક આગવી પૃષ્ઠભૂમિ આપે છે.</p></article><article className="venue-visit"><p className="eyebrow">આંખે જુઓ, પછી નક્કી કરો</p><h3>સ્થળ જોવા આવો.</h3><p>લોન, ગોઠવણ અને તમારી તારીખ વિશે રૂબરૂ વાત કરવા સંપર્ક કરો.</p><a className="button button-coral" href="#/contact">મુલાકાત ગોઠવો <span>↗</span></a></article></div><p className="placeholder-note">ક્ષમતા અને ઉપલબ્ધ સુવિધાઓ સ્થળની મુલાકાત સમયે પુષ્ટિ કરશો.</p></section></>;
}

function Packages() {
  const tiers=[["01","મિલન","પરિવાર સાથેનો નાનો પ્રસંગ","સ્થળની તારીખ અને ઉપયોગ","લોનની ગોઠવણ વિશે વાત","મૂળભૂત સુવિધાઓની વિગતો"],["02","ઉજવણી","લગ્ન અને રિસેપ્શન","પ્રસંગ મુજબ સ્થળનો ઉપયોગ","બેઠક અને ભોજનની ગોઠવણ","સુવિધાઓ અને સમયની ચર્ચા"],["03","તમારી રીત","ઘણા દિવસની ઉજવણી","એકથી વધુ પ્રસંગોની યોજના","દિવસ પ્રમાણે ગોઠવણ","વ્યક્તિગત આયોજનની વાત"]];
  return <><PageHero eyebrow="તમારા પ્રસંગ પ્રમાણે" title={<>તમારો પ્રસંગ<br/>મુખ્ય છે.</>} description="તમારી જરૂરિયાત સાંભળીને સ્થળ અને વ્યવસ્થાની વાત કરીએ." photo="farm-entry.jpg"/><section className="packages-page wrap section-pad"><SectionTitle eyebrow="દરેક પરિવારની જરૂર અલગ" title="તમારા માટે કઈ ગોઠવણ?" copy="નીચેની વિગતો વાતની શરૂઆત છે. કિંમત, ઉપલબ્ધતા અને સુવિધાઓ માટે અમારો સંપર્ક કરો."/><div className="package-cards">{tiers.map(([n,name,desc,...items],i)=><article className={`package-card package-${i+1}`} key={name}><span className="package-number">{n} / પ્રસંગ</span><h3>{name}</h3><p>{desc}</p><div className="package-lines">{items.map(item=><span key={item}><b>+</b>{item}</span>)}</div><a href="#/contact">વિગતો પૂછો <span>↗</span></a></article>)}</div><div className="custom-package"><div><p className="eyebrow">બીજી કોઈ ગોઠવણ?</p><h3>તમારા પ્રસંગથી શરૂ કરીએ.</h3><p>મહેમાનોની સંખ્યા, તારીખ અને કાર્યક્રમ જણાવો—તમારી જરૂર મુજબ વાત કરીશું.</p></div><a className="button button-teal" href="#/contact">તમારો પ્રસંગ જણાવો ↗</a></div><p className="placeholder-note">કોઈ નિશ્ચિત ભાવ દર્શાવ્યા નથી. કૃપા કરીને ઉપલબ્ધતા અને અંદાજ માટે સીધો સંપર્ક કરો.</p></section></>;
}

function Services() {
  const items=[["01","સ્થળની મુલાકાત","લોન અને સુવિધાઓ જાતે જોઈને તારીખ અને આયોજન વિશે વાત કરો."],["02","પ્રસંગની ગોઠવણ","તમારા કાર્યક્રમ અને મહેમાનો મુજબ બેઠક અને ઉપયોગની ચર્ચા."],["03","સજાવટ","તમારી પસંદની સજાવટ અને મંડપ અંગે સ્થળ પર વાત કરીએ."],["04","ભોજન","ભોજનની વ્યવસ્થા અને તમારી પસંદ વિશે સંપર્ક સમયે પૂછો."],["05","તૈયારીના રૂમ","પરિવાર માટે રૂમની ઉપલબ્ધતા અને ઉપયોગની વિગતો જાણો."],["06","સમય અને સુવિધાઓ","તમારી તારીખ માટે ઉપલબ્ધ સુવિધા, સમય અને વ્યવસ્થા પુષ્ટિ કરો."]];
  return <><PageHero eyebrow="સહજ આયોજન માટે" title={<>ઉજવણીની<br/>ગોઠવણી.</>} description="તમારી યોજના સાંભળીએ, પછી એક એક વ્યવસ્થા સાથે ગોઠવીએ." photo="wedding-lawn.jpg"/><section className="services-page wrap section-pad"><SectionTitle eyebrow="તમારી યાદીમાંથી" title="કઈ બાબતે વાત કરવી છે?" copy="દરેક પ્રસંગ જુદો હોય છે. સ્થળની મુલાકાતે તમારી જરૂરિયાતો સાથે આવો."/><div className="service-list">{items.map(([n,t,d])=><article key={n}><span className="service-index">{n}</span><h3>{t}</h3><p>{d}</p><a href="#/contact" aria-label={`${t} વિશે પૂછો`}>↗</a></article>)}</div></section><section className="services-photo section-pad"><div className="wrap services-photo-inner"><Photo file="farm-entry.jpg" alt="ફાર્મનો હરિયાળો પ્રવેશ" caption="સ્વાગત છે · શ્રી ગણેશ ફાર્મ"/><div><p className="eyebrow">આવો, સાથે ગોઠવીએ</p><h2>યાદગાર દિવસ<br/>સરળતાથી શરૂ થાય.</h2><p>તમારી તારીખ અને આયોજન વિશે વાત કરવા અમને ફોન કરો અથવા WhatsApp પર લખો.</p><a className="button button-coral" href="#/contact">વાત શરૂ કરો ↗</a></div></div></section></>;
}

function Contact() {
  const [status,setStatus]=useState("");
  const today=new Date(); today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
  function submit(e){e.preventDefault();const data=new FormData(e.currentTarget);const msg=["નમસ્તે, શ્રી ગણેશ ફાર્મમાં પ્રસંગ માટે પૂછપરછ કરવી છે.",`નામ: ${data.get("name")}`,`પ્રસંગ: ${data.get("event")||"હજુ નક્કી નથી"}`,`તારીખ: ${data.get("date")||"હજુ નક્કી નથી"}`,`મહેમાનો: ${data.get("guests")||"હજુ નક્કી નથી"}`,`વિગતો: ${data.get("details")||"—"}`].join("\n");setStatus("WhatsAppમાં તમારી પૂછપરછ તૈયાર છે.");window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`,"_blank","noopener,noreferrer")}
  return <><PageHero eyebrow="શ્રી ગણેશ ફાર્મ · મોટા વરાછા" title={<>આવજો,<br/>વાત કરીએ.</>} description="તમારા પ્રસંગની તારીખ, ગોઠવણ અને મુલાકાત વિશે પૂછો." photo="farm-facade.jpg"/><section className="contact-page wrap section-pad"><div className="contact-heading"><SectionTitle eyebrow="સંપર્ક" title="ફાર્મ જોવા આવશો." copy="તમારી તારીખ જણાવો. ઉપલબ્ધતા અને સ્થળની મુલાકાત માટે અમે વાત કરીશું."/><div className="contact-columns"><div className="contact-details"><div><span className="footer-label">ફોન અને WhatsApp</span><a href={`tel:+${PHONE}`}>+91 97127 67466</a><a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer">WhatsApp પર સંદેશ ↗</a></div><div><span className="footer-label">સરનામું</span><a href={MAP_URL} target="_blank" rel="noreferrer">{ADDRESS} ↗</a></div><div><span className="footer-label">મુલાકાતનો સમય</span><p>દરરોજ · સવારે 8:30 થી રાત્રે 8</p></div></div><form className="inquiry-form" onSubmit={submit}><h3>તમારા પ્રસંગ વિશે જણાવો</h3><label>તમારું નામ<input name="name" autoComplete="name" required placeholder="નામ"/></label><label>પ્રસંગ<select name="event" defaultValue=""><option value="">પસંદ કરો</option><option>લગ્ન</option><option>રિસેપ્શન</option><option>સગાઈ</option><option>મહેંદી / સંગીત</option><option>અન્ય પ્રસંગ</option></select></label><div className="form-pair"><label>તારીખ<input name="date" type="date" min={today.toISOString().slice(0,10)}/></label><label>મહેમાનો<input name="guests" type="number" min="1" placeholder="અંદાજે"/></label></div><label>તમારો સંદેશ<textarea name="details" rows="3" placeholder="તમારી ગોઠવણ વિશે લખો"/></label><button className="button button-coral" type="submit">WhatsApp પર પૂછો ↗</button><p role="status" className="form-status">{status}</p></form></div></div><a className="map-card" href={MAP_URL} target="_blank" rel="noreferrer"><div className="map-lines"/><span className="map-pin">●</span><span className="map-label"><b>મોટા વરાછા · સુરત</b><small>Google Maps માં દિશા જુઓ ↗</small></span></a></section></>;
}

function ContactBand() {return <section className="contact-band"><div className="wrap contact-band-inner"><div><p className="eyebrow">તમારા દિવસની શરૂઆત અહીંથી</p><h2>આંગણું તૈયાર છે.<br/>હવે પ્રસંગ તમારો.</h2><a className="button button-gold" href="#/contact">વાત શરૂ કરીએ ↗</a><a className="band-phone" href={`tel:+${PHONE}`}>+91 97127 67466</a></div><Photo file="farm-facade.jpg" alt="શ્રી ગણેશ ફાર્મનું પ્રવેશદ્વાર" caption="મુલાકાત માટે આવકાર છે"/></div></section>}

const pages={home:Home,about:About,gallery:Gallery,venues:Venues,packages:Packages,services:Services,contact:Contact};
export default function App(){
  const [page,setPage]=useState(routeFromHash);
  useEffect(()=>{const change=()=>{setPage(routeFromHash());window.scrollTo({top:0,behavior:"smooth"})};window.addEventListener("hashchange",change);return()=>window.removeEventListener("hashchange",change)},[]);
  const Current=pages[page]||Home;
  useEffect(()=>{document.title=`${routes.find(([,key])=>key===page)?.[0]||"હોમ"} | શ્રી ગણેશ ફાર્મ`;},[page]);
  return <><a className="skip-link" href="#main-content">મુખ્ય સામગ્રી પર જાઓ</a><Header page={page}/><main id="main-content" key={page} className="page-content"><Current/></main><Footer/><a className="mobile-call" href={`tel:+${PHONE}`} aria-label="ફોન કરો">ફોન કરો <span>↗</span></a></>;
}
