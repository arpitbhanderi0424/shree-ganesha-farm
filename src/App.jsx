import React, { useState } from "react";

const PHONE = "919712767466";
const ADDRESS =
  "The Sheraton Tower, Outer Ring Road, Mota Varachha, Surat";
const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Shree Ganesha Farm, " + ADDRESS);

const occasions = [
  "સગાઈ",
  "મહેંદી",
  "હળદર",
  "સંગીત સંધ્યા",
  "લગ્ન વિધિ",
  "રિસેપ્શન",
];

const facilities = [
  {
    title: "વિશાળ લોન",
    detail: "મંડપ, સ્ટેજ અને ભોજન માટે ખુલ્લી જગ્યા.",
  },
  {
    title: "પાર્કિંગ",
    detail: "મહેમાનોની ગાડીઓ માટે પાર્કિંગ વ્યવસ્થા.",
  },
  {
    title: "તૈયાર થવાના રૂમ",
    detail: "કુટુંબ માટે અલગ આરામખંડ.",
  },
  {
    title: "સજાવટ અને કેટરિંગ",
    detail: "તમારી પસંદ પ્રમાણે સજાવટ અને ભોજન.",
  },
  {
    title: "લાઇટ અને જનરેટર",
    detail: "રાત્રિ ઉજવણી માટે પાવર બેકઅપ.",
  },
  {
    title: "ફોટો અને વિડિયો",
    detail: "પ્રી-વેડિંગ અને લગ્નની યાદો માટે સુંદર ખૂણા.",
  },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="30.5" fill="#123E3B" stroke="#D6B36A" strokeWidth="1.2" />
        <path d="M24 18 27.6 12.5 32 16l4.4-3.5L40 18l-2 4H26l-2-4Z" fill="#D6B36A" />
        <circle cx="32" cy="11.5" r="1.5" fill="#FFFDF8" />
        <path d="M26 24c-4.4-4.8-10.3-4-11.7.8-1.5 5 2.6 9.4 9.6 8" stroke="#D6B36A" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M38 24c4.4-4.8 10.3-4 11.7.8 1.5 5-2.6 9.4-9.6 8" stroke="#D6B36A" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M25.5 23.5c2.8-2.4 10.2-2.4 13 0v11.8c0 4.2-2.9 6.8-6.5 6.8s-6.5-2.6-6.5-6.8V23.5Z" fill="#F7F1E8" stroke="#D6B36A" strokeWidth="1.2" />
        <circle cx="28.5" cy="30" r="1.15" fill="#123E3B" />
        <circle cx="35.5" cy="30" r="1.15" fill="#123E3B" />
        <path d="M32 40v5.2c0 3.4 4.3 3.8 6 1.4 1.4-2 .6-4.7-2.4-5.4" stroke="#123E3B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M25.5 35.2 22.8 39m15.7-3.8 2.7 3.8" stroke="#D6B36A" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["સ્થળ", "#venue"],
    ["સુવિધાઓ", "#facilities"],
    ["પ્રસંગો", "#occasions"],
    ["સંપર્ક", "#contact"],
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="શ્રી ગણેશ ફાર્મ, શરૂઆત પર જાઓ">
          <BrandMark />
          <span className="brand-copy">
            <strong>શ્રી ગણેશ ફાર્મ</strong>
            <small>મોટા વરાછા · સુરત</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "મેનુ બંધ કરો" : "મેનુ ખોલો"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          className={menuOpen ? "primary-nav is-open" : "primary-nav"}
          id="primary-navigation"
          aria-label="મુખ્ય નેવિગેશન"
        >
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#booking" onClick={closeMenu}>
            તારીખ પૂછો
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <img
        className="hero-image"
        src={import.meta.env.BASE_URL + "images/wedding-lawn.jpg"}
        alt="શ્રી ગણેશ ફાર્મના લોનમાં સજાવેલો લગ્ન મંડપ"
        fetchPriority="high"
      />
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="eyebrow hero-eyebrow">મોટા વરાછા · સુરત</p>
        <h1 id="hero-title">
          લગ્નની ઉજવણી
          <br />
          ખુલ્લા આકાશ નીચે
        </h1>
        <p className="hero-description">
          પરિવાર, મિત્રો અને યાદગાર પળો માટે એક ખુલ્લું આંગણું.
        </p>
        <div className="hero-actions">
          <a className="button button-gold" href="#booking">
            તમારી તારીખ પૂછો
          </a>
          <a className="button button-outline" href="#gallery">
            ફાર્મની ઝલક જુઓ
          </a>
        </div>
      </div>
      <aside className="hero-note">
        <span className="note-flower" aria-hidden="true">✳</span>
        <div>
          <strong>આવો, ઉજવણી શરૂ કરીએ</strong>
          <span>દરરોજ · સવારે 8:30 થી રાત્રે 8</span>
        </div>
      </aside>
    </section>
  );
}

function Intro() {
  return (
    <section className="intro section-wrap" id="venue">
      <div>
        <p className="eyebrow">એક જગ્યા · અનેક યાદો</p>
        <h2>તમારા ખાસ દિવસ માટે<br />મનથી તૈયાર કરેલું આંગણું</h2>
      </div>
      <div className="intro-copy">
        <p>
          વિશાળ લોનથી લઈને તૈયાર થવાના રૂમ સુધી—લગ્નના દરેક પ્રસંગ માટે જરૂરી
          સુવિધાઓ એક જ સરનામે.
        </p>
        <p className="intro-address">{ADDRESS}</p>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="gallery section-wrap" id="gallery" aria-labelledby="gallery-title">
      <div className="section-heading">
        <h2 id="gallery-title">સ્થળને ઓળખો</h2>
        <span className="heading-rule" aria-hidden="true" />
      </div>
      <div className="gallery-grid">
        <figure className="gallery-main">
          <img
            src={import.meta.env.BASE_URL + "images/farm-entry.jpg"}
            alt="લીલાછમ વેલીઓ વચ્ચે શ્રી ગણેશ ફાર્મનો પ્રવેશ"
            loading="lazy"
          />
          <figcaption>
            <span className="eyebrow">આપનું સ્વાગત</span>
            <strong>લીલાછમ પ્રવેશથી<br />દરેક યાદગાર શરૂઆત</strong>
          </figcaption>
        </figure>
        <div className="gallery-side">
          <img
            src={import.meta.env.BASE_URL + "images/farm-facade.jpg"}
            alt="શ્રી ગણેશ ફાર્મનું ગુલાબી રંગનું પ્રવેશદ્વાર"
            loading="lazy"
          />
          <div className="gallery-note">
            <p className="eyebrow">આંગણું જે પ્રસંગને અનુરૂપ બને</p>
            <h3>તમારી રીતની ઉજવણી</h3>
            <p>
              સગાઈ હોય, મહેંદી કે લગ્ન—સ્થળ અને સજાવટ તમારી કલ્પના પ્રમાણે
              ગોઠવો.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Occasions() {
  return (
    <section className="occasions" id="occasions" aria-labelledby="occasions-title">
      <div className="section-wrap occasions-inner">
        <p className="eyebrow">એક ફાર્મ · દરેક પ્રસંગ</p>
        <h2 id="occasions-title">ઉજવણીના બધા રંગો માટે</h2>
        <ul className="occasion-list">
          {occasions.map((occasion) => (
            <li key={occasion}>{occasion}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Facilities() {
  return (
    <section className="facilities section-wrap" id="facilities" aria-labelledby="facilities-title">
      <div className="facilities-heading">
        <p className="eyebrow">સરળ આયોજન માટે જરૂરી બધું</p>
        <h2 id="facilities-title">દરેક પ્રસંગ માટે તૈયાર</h2>
      </div>
      <ul className="facility-list">
        {facilities.map((facility) => (
          <li className="facility" key={facility.title}>
            <span className="facility-rule" aria-hidden="true" />
            <div>
              <h3>{facility.title}</h3>
              <p>{facility.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Booking() {
  const [status, setStatus] = useState("");
  const [today] = useState(() => {
    const date = new Date();
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 10);
  });

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "નમસ્તે, શ્રી ગણેશ ફાર્મમાં લગ્ન માટે પૂછપરછ કરવી છે.",
      "નામ: " + data.get("name"),
      "તારીખ: " + data.get("date"),
      "મહેમાનો: " + (data.get("guests") || "હજુ નક્કી નથી"),
      "વિગતો: " + (data.get("details") || "—"),
    ].join("\n");

    setStatus("WhatsAppમાં તમારી પૂછપરછ તૈયાર છે.");
    window.open(
      "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <section className="booking" id="booking" aria-labelledby="booking-title">
      <div className="section-wrap booking-inner">
        <div className="booking-copy">
          <p className="eyebrow">તમારા દિવસની શરૂઆત અહીંથી</p>
          <h2 id="booking-title">તમારી તારીખની<br />યાદગાર શરૂઆત</h2>
          <p>
            તારીખ અને મહેમાનોની માહિતી મોકલો. અમે ઉપલબ્ધતા માટે વાત કરીશું.
          </p>
          <a className="booking-phone" href={"tel:+" + PHONE}>
            ફોન કરો <span>+91 97127 67466</span>
          </a>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <h3>તારીખ વિષે પૂછો</h3>
          <label>
            તમારું નામ
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <div className="form-row">
            <label>
              લગ્નની તારીખ
              <input name="date" type="date" min={today} required />
            </label>
            <label>
              મહેમાનો
              <select name="guests" defaultValue="">
                <option value="">પસંદ કરો</option>
                <option>100 સુધી</option>
                <option>100 થી 300</option>
                <option>300 થી 500</option>
                <option>500 થી વધુ</option>
              </select>
            </label>
          </div>
          <label>
            બીજી માહિતી
            <textarea name="details" rows="2" />
          </label>
          <button className="button button-teal" type="submit">
            WhatsApp પર પૂછો
          </button>
          <p className="form-status" role="status">{status}</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="section-wrap">
        <div className="footer-main">
          <div>
            <a className="footer-brand" href="#top">
              <BrandMark />
              <span>શ્રી ગણેશ ફાર્મ</span>
            </a>
            <p>લગ્ન અને પ્રસંગો માટેનું આંગણું</p>
            <a className="footer-map" href={MAP_URL} target="_blank" rel="noreferrer">
              લોકેશન જુઓ <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="footer-details">
            <div>
              <span className="footer-label">સરનામું</span>
              <a href={MAP_URL} target="_blank" rel="noreferrer">{ADDRESS}</a>
            </div>
            <div>
              <span className="footer-label">વાત કરો</span>
              <a href={"tel:+" + PHONE}>+91 97127 67466</a>
              <a href={"https://wa.me/" + PHONE} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© શ્રી ગણેશ ફાર્મ</span>
          <span>દરરોજ સવારે 8:30 થી રાત્રે 8:00</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Gallery />
        <Occasions />
        <Facilities />
        <Booking />
      </main>
      <Footer />
    </>
  );
}