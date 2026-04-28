import { useEffect, useMemo, useState } from 'react';

const menuData = {
  starters: [
    { name: 'Midnight Web Bruschetta', price: 14, badge: "Chef's Pick", desc: 'Toasted sourdough topped with roasted tomatoes, whipped ricotta, fresh basil, and a drizzle of truffle honey.' },
    { name: 'Blue Tide Oysters', price: 22, desc: 'Six East Coast oysters served with champagne mignonette and pickled cucumber.' },
    { name: 'Silk Thread Calamari', price: 17, desc: 'Fried calamari rings with smoky aioli and a light herb salad.' },
    { name: 'Dark Web Soup', price: 12, badge: 'Vegan Option', desc: "Squid ink soup with blue crab and a swirl of crème fraîche. Comforting, rich, and smooth." }
  ],
  mains: [
    { name: 'Arachnid Filet Mignon', price: 54, badge: 'Signature', desc: 'An 8oz filet with truffle butter, roasted bone marrow, wilted spinach, and peppercorn sauce.' },
    { name: 'Cobweb Linguine Nero', price: 32, desc: 'Squid ink pasta with seared scallops, cherry tomatoes, and blue crab sauce.' },
    { name: 'Midnight Duck Confit', price: 38, desc: 'Slow-cooked duck leg with cherry port sauce, celery root purée, and crispy lentils.' },
    { name: 'The Weaver Salmon', price: 36, desc: 'Pan-seared salmon over blue corn grits with charred leek cream and cucumber salsa.' },
    { name: 'Shadow Mushroom Risotto', price: 28, badge: 'Vegetarian', desc: 'Creamy arborio rice with wild mushrooms, mascarpone, parmesan, and black garlic oil.' }
  ],
  desserts: [
    { name: 'The Black Widow Cake', price: 14, badge: 'Must Try', desc: 'Dark chocolate cake with espresso, blackberry sauce, and mascarpone cream.' },
    { name: 'Blue Velvet Panna Cotta', price: 11, desc: 'Butterfly pea panna cotta with elderflower jelly, blueberry compote, and candied lavender.' },
    { name: 'Web Spun Crème Brûlée', price: 12, desc: 'Vanilla custard with a crackly sugar top, raspberries, and mint.' }
  ],
  drinks: [
    { name: "The Spider's Venom", price: 18, badge: 'House Special', desc: 'Blue Curaçao, vodka, elderflower liqueur, lime, and tonic.' },
    { name: 'Midnight Margarita', price: 16, desc: 'Añejo tequila, blood orange, Cointreau, charcoal syrup, and a smoked salt rim.' },
    { name: 'Cobalt Mocktail', price: 9, desc: "Butterfly pea tea, yuzu, ginger beer, blueberries, and mint. No alcohol, still refreshing." },
    { name: 'Aranea Old Fashioned', price: 19, desc: 'Bourbon, charcoal bitters, smoked maple, and orange peel over a black ice sphere.' }
  ]
};

const tabs = [
  ['starters', 'Starters'],
  ['mains', 'Main Course'],
  ['desserts', 'Desserts'],
  ['drinks', 'Drinks']
];

const gallerySlides = [
  ['🍽️', 'Signature Dining'],
  ['🦪', 'Fresh Starters'],
  ['🍝', 'Handmade Pasta'],
  ['🥩', 'Prime Cuts'],
  ['🍰', 'Desserts'],
  ['🍸', 'Craft Drinks']
];

function SpiderLogo() {
  return (
    <svg className="logo-spider" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="24" cy="28" rx="7" ry="9" fill="#0a3080" stroke="#00aaff" strokeWidth="1" />
      <circle cx="24" cy="17" r="5" fill="#0a3080" stroke="#00aaff" strokeWidth="1" />
      <circle cx="21.5" cy="15.5" r="1.5" fill="#00aaff" />
      <circle cx="26.5" cy="15.5" r="1.5" fill="#00aaff" />
      <line x1="17" y1="22" x2="6" y2="16" stroke="#00aaff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="17" y1="27" x2="5" y2="26" stroke="#00aaff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="17" y1="32" x2="7" y2="36" stroke="#00aaff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="18" y1="36" x2="10" y2="44" stroke="#00aaff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="31" y1="22" x2="42" y2="16" stroke="#00aaff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="31" y1="27" x2="43" y2="26" stroke="#00aaff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="31" y1="32" x2="41" y2="36" stroke="#00aaff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="30" y1="36" x2="38" y2="44" stroke="#00aaff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="24" y1="0" x2="24" y2="12" stroke="#00aaff" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
    </svg>
  );
}

function WebBackground() {
  const spokes = [
    ['350', '10', '350', '690'], ['10', '350', '690', '350'], ['110', '110', '590', '590'], ['590', '110', '110', '590'],
    ['60', '230', '640', '470'], ['60', '470', '640', '230'], ['230', '60', '470', '640'], ['470', '60', '230', '640']
  ];
  return (
    <div className="web-container" aria-hidden="true">
      <svg viewBox="0 0 700 700" xmlns="http://www.w3.org/2000/svg">
        <g className="web-rotate">
          {[50, 100, 150, 200, 250, 300, 340].map((r) => <circle key={r} cx="350" cy="350" r={r} fill="none" stroke="#1a4a9c" strokeWidth="0.5" />)}
          {spokes.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0d2148" strokeWidth="0.8" />)}
        </g>
      </svg>
    </div>
  );
}

function SectionHeader({ label, title, desc }) {
  return <div className="section-header"><span className="section-label">{label}</span><h2 className="section-title">{title}</h2><div className="section-divider" /><p className="section-desc">{desc}</p></div>;
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('starters');
  const [slide, setSlide] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % gallerySlides.length), 4000);
    return () => clearInterval(id);
  }, []);

  const cartTotal = useMemo(() => Object.values(cart).reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);
  const cartCount = useMemo(() => Object.values(cart).reduce((sum, item) => sum + item.qty, 0), [cart]);

  const addToCart = (item) => setCart((prev) => ({ ...prev, [item.name]: { ...item, qty: (prev[item.name]?.qty || 0) + 1 } }));
  const changeQty = (name, delta) => setCart((prev) => {
    const next = { ...prev };
    const qty = (next[name]?.qty || 0) + delta;
    if (qty <= 0) delete next[name]; else next[name] = { ...next[name], qty };
    return next;
  });

  const closeNav = () => setNavOpen(false);

  return (
    <>
      <header>
        <a href="#home" className="logo" onClick={closeNav}><SpiderLogo /><span className="logo-text">Spider's Place</span></a>
        <nav>
          <ul className={navOpen ? 'open' : ''}>
            {['home', 'menu', 'about', 'contact'].map((link) => <li key={link}><a href={`#${link}`} onClick={closeNav}>{link}</a></li>)}
            <li><button className="nav-cart" onClick={() => { setCartOpen(true); closeNav(); }}>🛒 Cart</button></li>
          </ul>
        </nav>
        <button className={`hamburger ${navOpen ? 'open' : ''}`} onClick={() => setNavOpen(!navOpen)} aria-label="Menu"><span /><span /><span /></button>
      </header>

      <section id="home">
        <WebBackground />
        <div className="hero-content">
          <span className="hero-tagline">Fine Dining &nbsp;•&nbsp; New York City &nbsp;•&nbsp; Est. 2005</span>
          <h1 className="hero-title">Spider's<br /><span>Place</span></h1>
          <p className="hero-subtitle">Good food, good vibes, right in the heart of Manhattan</p>
          <div className="hero-cta"><a href="#menu" className="btn btn-primary">View Our Menu</a><a href="#contact" className="btn btn-outline">Reserve a Table</a></div>
        </div>
        <div className="scroll-indicator"><div className="scroll-line" /><span>Scroll</span></div>
      </section>

      <section id="menu">
        <SectionHeader label="Curated Selections" title="Our Menu" desc="Everything on our menu is made with care. Fresh ingredients, real recipes, and a little bit of personality in every dish." />
        <div className="menu-tabs">{tabs.map(([key, label]) => <button key={key} className={`menu-tab ${activeTab === key ? 'active' : ''}`} onClick={() => setActiveTab(key)}>{label}</button>)}</div>
        <div className="menu-category active">
          {menuData[activeTab].map((item) => <div className="menu-card" key={item.name}><div className="menu-card-header"><span className="menu-item-name">{item.name}</span><span className="menu-item-price">${item.price}</span></div><p className="menu-item-desc">{item.desc}</p><button className="add-to-cart-btn" onClick={() => addToCart(item)}>+ Add to Cart</button>{item.badge && <span className="menu-badge">{item.badge}</span>}</div>)}
        </div>
      </section>

      <section id="gallery">
        <SectionHeader label="A Visual Feast" title="Gallery" desc="Take a look around. Our space and our food both have a certain vibe: dark, cozy, and always delicious." />
        <div className="gallery-slider">
          <div className="gallery-track" style={{ transform: `translateX(-${slide * 100}%)` }}>{gallerySlides.map(([icon, label], i) => <div className="gallery-slide" key={label}><span className="slide-icon">{icon}</span><span className="slide-label">{label}</span></div>)}</div>
          <button className="gallery-btn prev" onClick={() => setSlide((slide - 1 + gallerySlides.length) % gallerySlides.length)}>‹</button>
          <button className="gallery-btn next" onClick={() => setSlide((slide + 1) % gallerySlides.length)}>›</button>
        </div>
        <div className="gallery-dots">{gallerySlides.map((_, i) => <button key={i} className={`gallery-dot ${slide === i ? 'active' : ''}`} onClick={() => setSlide(i)} aria-label={`Go to slide ${i + 1}`} />)}</div>
      </section>

      <section id="about">
        <div className="about-inner"><div className="about-visual"><div className="about-frame"><span className="about-spider-big">🕷</span></div><div className="about-badge"><span className="about-badge-year">2005</span><span className="about-badge-text">Est.</span></div></div><div className="about-text"><h2>Dark elegance, real NYC flavor.</h2><p><span>Spider's Place</span> is a fine dining restaurant built around bold flavors, stylish presentation, and a cozy Manhattan atmosphere.</p><p>Our menu mixes familiar comfort with upscale technique, giving each dish a dramatic look without losing the warmth of a real neighborhood spot.</p><div className="about-stats"><div><span className="stat-num">20+</span><span className="stat-label">Years</span></div><div><span className="stat-num">4.8</span><span className="stat-label">Rating</span></div><div><span className="stat-num">NYC</span><span className="stat-label">Local</span></div></div></div></div>
      </section>

      <section id="contact">
        <SectionHeader label="Visit Us" title="Contact & Reservations" desc="Ready to reserve a table or ask a question? Send us a message and we’ll get back to you." />
        <div className="contact-inner"><div><div className="map-container"><iframe title="NYC map" src="https://www.google.com/maps?q=Manhattan%20NYC&output=embed" loading="lazy" /></div><div className="map-info"><h4>Location</h4><p>Manhattan, New York City<br />Open for dinner every week.</p></div></div><form className="contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true); e.currentTarget.reset(); }}><div className="form-group"><label htmlFor="name">Name</label><input id="name" placeholder="Your name" required /></div><div className="form-group"><label htmlFor="email">Email</label><input id="email" type="email" placeholder="you@example.com" required /></div><div className="form-group"><label htmlFor="message">Message</label><textarea id="message" placeholder="Reservation details or questions" required /></div><button className="btn btn-primary form-submit">Send Message</button>{sent && <p className="form-success">Thanks! Your message has been received.</p>}</form></div>
      </section>

      <footer><div className="footer-inner"><div className="footer-top"><div className="footer-brand"><span className="logo-text">Spider's Place</span><p>Fine dining with a dark blue NYC mood, crafted plates, and a menu with personality.</p><div className="footer-social"><span>ⓕ</span><span>◎</span><span>𝕏</span></div></div><div className="footer-col"><h4>Explore</h4><ul><li><a href="#home">Home</a></li><li><a href="#menu">Menu</a></li><li><a href="#about">About</a></li><li><a href="#contact">Contact</a></li></ul></div><div className="footer-col"><h4>Hours</h4><ul className="footer-hours"><li><span className="day">Mon–Thu</span><span className="time">5–10 PM</span></li><li><span className="day">Fri–Sat</span><span className="time">5–12 AM</span></li><li><span className="day">Sunday</span><span className="time">4–9 PM</span></li></ul></div></div><div className="footer-bottom"><p>© 2026 <span>Spider's Place</span>. All rights reserved.</p><p>Built with React</p></div></div></footer>

      <button id="cart-btn" onClick={() => setCartOpen(true)}>🛒 Cart <span id="cart-count">{cartCount}</span></button>
      <div id="cart-overlay" className={cartOpen ? 'show' : ''} onClick={() => setCartOpen(false)} />
      <aside id="cart-panel" className={cartOpen ? 'open' : ''}><div id="cart-header"><h3>🕸 Your Order</h3><button id="cart-close" onClick={() => setCartOpen(false)}>✕</button></div><div id="cart-items">{Object.keys(cart).length === 0 ? <p className="cart-empty">Your cart is empty.</p> : Object.values(cart).map((item) => <div className="cart-row" key={item.name}><div className="cart-row-info"><div className="cart-row-name">{item.name}</div><div className="cart-row-price">${item.price.toFixed(2)} each · ${(item.price * item.qty).toFixed(2)}</div></div><div className="cart-qty"><button onClick={() => changeQty(item.name, -1)}>−</button><span>{item.qty}</span><button onClick={() => changeQty(item.name, 1)}>+</button></div><button className="cart-remove" onClick={() => changeQty(item.name, -item.qty)}>🗑</button></div>)}</div><div id="cart-footer"><div id="cart-total-line"><span id="cart-total-label">Total</span><span id="cart-total-val">${cartTotal.toFixed(2)}</span></div><button id="cart-clear" onClick={() => setCart({})}>Clear Cart</button></div></aside>
    </>
  );
}
