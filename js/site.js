/* Duet Massage landing page. Sections compiled from the Dark Warm Luxury Spa UI kit (ui_kits/duet_massage). */
// data.jsx
(function(){
// Seasonal decor switch. A page can override it with window.DUET_NEW_YEAR = false before the scripts load.
const NEW_YEAR = typeof window.DUET_NEW_YEAR === 'boolean' ? window.DUET_NEW_YEAR : true;
const WA = 'https://wa.me/48502855086?text=';
const TEL = 'tel:+48502855086';
const IMG = 'img/';
const LOGO = 'img/duet-logo.jpg';
const SILHOUETTE = 'img/duet-silhouette.png';
const MAP_ADDRESS = 'ul. Zwycięstwa 28, Gliwice';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(MAP_ADDRESS);
const MAP_EMBED = 'https://www.google.com/maps?q=' + encodeURIComponent(MAP_ADDRESS) + '&z=16&output=embed';
const MASSEUSES = [
// Beata: age, height, weight and bust not supplied yet; empty fields are hidden in the profile.
{
  key: 'beata',
  name: 'Beata',
  langs: 'PL, EN',
  age: '',
  height: '',
  weight: '',
  bust: '',
  bioPL: 'Masaż relaksacyjny, tantryczny oraz rytuały body-to-body w pełnej dyskrecji.',
  bioEN: 'Relaxation massage, tantric sessions, and body-to-body rituals with complete discretion.',
  photos: ['beata-2.jpg', 'beata-1.jpg', 'beata-3.jpg', 'beata-4.jpg', 'beata-5.jpg', 'beata-6.jpg', 'beata-7.jpg']
}, {
  key: 'alina',
  name: 'Alina',
  langs: 'PL, EN, RU, UA',
  age: '26',
  height: '170 cm',
  weight: '49 kg',
  bust: '2',
  bioPL: 'Masaż tantryczny, relaksacyjny oraz zmysłowe rytuały w atmosferze pełnego spokoju i dyskrecji.',
  bioEN: 'Tantric massage, relaxation, and sensual rituals in an atmosphere of tranquility and absolute discretion.',
  photos: ['alina-5.jpg', 'alina-1.jpg', 'alina-2.jpg', 'alina-3.jpg', 'alina-4.jpg']
}, {
  key: 'dagmara',
  name: 'Dagmara',
  langs: 'PL, EN',
  age: '20',
  height: '167 cm',
  weight: '66 kg',
  bust: '4',
  bioPL: 'Masaż relaksacyjny, tantryczny oraz rytuały body-to-body w pełnej dyskrecji.',
  bioEN: 'Relaxation massage, tantric sessions, and body-to-body rituals with complete discretion.',
  photos: ['dagmara-5.jpg', 'dagmara-1.jpg', 'dagmara-2.jpg', 'dagmara-3.jpg', 'dagmara-4.jpg']
}, {
  key: 'lucja',
  name: 'Łucja',
  langs: 'PL, EN, DE',
  age: '24',
  height: '165 cm',
  weight: '49 kg',
  bust: '3',
  bioPL: 'Masaż relaksacyjny, tantryczny oraz rytuały body-to-body w pełnej dyskrecji.',
  bioEN: 'Relaxation massage, tantric sessions, and body-to-body rituals with complete discretion.',
  photos: ['lucja-4.jpg', 'lucja-5.jpg', 'lucja-1.jpg', 'lucja-2.jpg', 'lucja-3.jpg']
}, {
  key: 'eliza',
  name: 'Eliza',
  langs: 'PL, EN, RU, UA',
  age: '24',
  height: '160 cm',
  weight: '49 kg',
  bust: '3',
  bioPL: 'Masaż relaksacyjny, tantryczny oraz rytuały body-to-body w pełnej dyskrecji.',
  bioEN: 'Relaxation massage, tantric sessions, and body-to-body rituals with complete discretion.',
  photos: ['eliza-6.jpg', 'eliza-1.jpg', 'eliza-2.jpg', 'eliza-3.jpg', 'eliza-4.jpg', 'eliza-5.jpg']
}];
const COPY = {
  pl: {
    lang: 'pl',
    nav: [['Zespół', 'team'], ['Cennik', 'cennik'], ['Zaufanie', 'trust'], ['Kontakt', 'contact']],
    locationBadge: 'Gliwice Centrum',
    hoursBadge: '10:00 – 23:00',
    call: 'Zadzwoń',
    heroKicker: 'Gliwice Centrum, ul. Zwycięstwa 28 (własny parking)',
    heroTitle1: 'Masaż Nuru',
    heroTitle2: 'i Relaksacyjny Gliwice',
    heroText: 'Odkryj wyjątkową atmosferę relaksu i zmysłowych doznań. Kameralny salon masażu w centrum Gliwic, stworzony dla Twojego komfortu',
    heroCta: 'Rezerwacja',
    heroCtaSub: 'przez WhatsApp',
    heroWa: 'Rezerwacja WhatsApp',
    heroWaText: 'Dzień dobry, chciałbym zapytać o rezerwację',
    heroPrices: 'Zobacz cennik',
    hhBadge: 'Promocja Dnia',
    hhTitle: 'Happy Hours: 13:00 – 16:00',
    hhPre: 'Masaż 1h w cenie ',
    hhPrice: '250 zł',
    hhMid: ' (zamiast ',
    hhOld: '300 zł',
    hhPost: ')',
    teamKicker: 'Nasz Zespół',
    teamTitle: 'Wybierz Swoją Masażystkę',
    teamSub: 'Kliknij na profil, aby zobaczyć szczegóły i wszystkie zdjęcia',
    status: 'Dostępna dzisiaj',
    role: 'Masażystka Premium',
    viewProfile: 'Zobacz profil',
    modalStatus: 'Dostępna',
    labels: ['Wiek', 'Wzrost', 'Waga', 'Biust'],
    modalCta: 'Umów wizytę przez WhatsApp',
    modalWaText: n => 'Dzień dobry, chciałbym zapytać o rezerwację — ' + n,
    priceKicker: 'Cennik Główny',
    priceTitle: 'Sesje Masażu Nuru',
    priceSub: 'Wybierz preferowany czas trwania sesji relaksacyjnej w centrum Gliwic',
    bestseller: 'Bestseller',
    book: 'Zarezerwuj',
    currency: 'zł',
    sessions: [{
      title: 'Masaż Body-to-Body',
      time: '30 minut',
      cost: '200',
      wa: 'Rezerwacja Masaż Nuru 30 min',
      text: '30 minut zmysłowego relaksu w wyjątkowej atmosferze. Masaż Nuru to niezwykłe doświadczenie, które pozwala oderwać się od codzienności i całkowicie skupić na chwili dla siebie. Idealna opcja, jeśli chcesz poznać masaż Nuru lub masz mniej czasu.'
    }, {
      title: 'Kultowy Masaż Nuru',
      time: '60 minut (1h)',
      cost: '300',
      featured: true,
      wa: 'Rezerwacja Masaż Nuru 1h',
      text: 'Godzina, podczas której świat może poczekać. Zmysłowy masaż Nuru w kameralnej atmosferze, stworzony dla osób, które chcą pozwolić sobie na więcej czasu, relaksu i wyjątkowych doznań. To nasza najczęściej wybierana sesja Nuru w Gliwicach.'
    }, {
      title: 'Nuru w Duecie (4 Ręce)',
      time: '60 minut (2 masażystki)',
      cost: '550',
      wa: 'Rezerwacja Masaż Nuru 4 ręce',
      text: 'Jedna osoba. Dwie masażystki. Cztery ręce. Wyjątkowa forma masażu Nuru, podczas której dwie masażystki pracują jednocześnie. Idealna propozycja dla osób szukających bardziej intensywnego i wyjątkowego doświadczenia. Masaż Nuru 4 ręce w Gliwicach to coś więcej niż standardowa sesja.'
    }, {
      title: 'VIP Rytuał Tantryczno-Nuru',
      time: '120 minut (2h)',
      cost: '600',
      wa: 'Rezerwacja VIP Masaż Nuru 2h',
      text: 'Dwie godziny tylko dla Ciebie. Najdłuższa i najbardziej wyjątkowa sesja Nuru w naszej ofercie. Więcej czasu, spokojniejsze tempo i możliwość pełnego zanurzenia się w atmosferze salonu. VIP Masaż Nuru w Gliwicach dla osób, które nie chcą patrzeć na zegarek.'
    }],
    trustTitle: 'Zaufanie i Pełna Dyskrecja',
    trust: [['camera', 'Prawdziwe zdjęcia 100%', 'Wszystkie fotografie na stronie przedstawiają nasze prawdziwe masażystki. Zapewniamy całkowitą zgodność wizerunku i parametrów z rzeczywistością.'], ['clock', 'Godziny Otwarcia', 'Zapraszamy codziennie w godzinach 10:00 – 23:00. Przyjmujemy po wcześniejszej rezerwacji telefonicznej lub przez WhatsApp.'], ['droplet', 'Najwyższa Higiena', 'Twój komfort i bezpieczeństwo to nasz priorytet. Do dyspozycji prywatny prysznic, świeże ręczniki i jednorazowe artykuły higieniczne.'], ['map-pin', 'Dyskretna Lokalizacja', 'Centrum Gliwic, ul. Zwycięstwa 28. Pełna anonimowość, wejście do kameralnego apartamentu oraz darmowy prywatny parking na posesji.']],
    address: 'Centrum Gliwic, ul. Zwycięstwa 28',
    parking: 'darmowy prywatny parking na posesji',
    hoursCardTitle: 'Godziny Otwarcia',
    hoursCardText: 'Codziennie 10:00 – 23:00. Przyjmujemy po wcześniejszej rezerwacji telefonicznej lub przez WhatsApp.',
    waCta: 'Napisz na WhatsApp',
    copyright: '© 2026 Duet Massage Gliwice. Wszelkie prawa zastrzeżone.',
    adults: 'Serwis przeznaczony wyłącznie dla osób pełnoletnich (18+).',
    legal: 'Nie świadczymy żadnych usług o charakterze seksualnym.',
    mapCta: 'Otwórz w Google Maps',
    menu: 'Menu',
    close: 'Zamknij'
  },
  en: {
    lang: 'en',
    nav: [['Team', 'team'], ['Prices', 'cennik'], ['Trust', 'trust'], ['Contact', 'contact']],
    locationBadge: 'Gliwice City Center',
    hoursBadge: '10:00 – 23:00',
    call: 'Call Us',
    heroKicker: 'Gliwice Center, Zwycięstwa 28 (Private Parking)',
    heroTitle1: 'Sensual',
    heroTitle2: '& Tantric Massage',
    heroText: 'Discover an atmosphere of pure relaxation and sensory bliss. An intimate studio in the center of Gliwice, tailored for your comfort.',
    heroCta: 'Book now',
    heroCtaSub: 'via WhatsApp',
    heroWa: 'Book via WhatsApp',
    heroWaText: 'Hello, I would like to book a massage',
    heroPrices: 'View prices',
    hhBadge: 'Daily Special',
    hhTitle: 'Happy Hours: 13:00 – 16:00',
    hhPre: '1h Massage for ',
    hhPrice: '250 PLN',
    hhMid: ' (Regular price ',
    hhOld: '300 PLN',
    hhPost: ')',
    teamKicker: 'Our Team',
    teamTitle: 'Choose Your Therapist',
    teamSub: 'Click on a profile to view verified photos and details',
    status: 'Available today',
    role: 'Premium Masseuse',
    viewProfile: 'View profile',
    modalStatus: 'Available',
    labels: ['Age', 'Height', 'Weight', 'Bust'],
    modalCta: 'Book via WhatsApp',
    modalWaText: n => 'Hello, I would like to book a massage — ' + n,
    priceKicker: 'Price List',
    priceTitle: 'Nuru Massage Sessions',
    priceSub: 'Select your session duration in central Gliwice',
    bestseller: 'Bestseller',
    book: 'Book Now',
    currency: 'PLN',
    sessions: [{
      title: 'Nuru Massage',
      time: '30 minutes',
      cost: '200',
      wa: 'Booking Nuru Massage 30 min',
      text: '30 minutes of sensual relaxation in a private setting. Nuru massage is an extraordinary experience allowing you to disconnect from routine and focus completely on yourself. Ideal for first-timers or quick breaks.'
    }, {
      title: 'Nuru Massage',
      time: '60 minutes (1h)',
      cost: '300',
      featured: true,
      wa: 'Booking Nuru Massage 1h',
      text: 'An hour where the world can wait. Sensual Nuru massage in an intimate ambiance, designed for those who want more time, deep relaxation, and intense sensations. Our most popular session in Gliwice.'
    }, {
      title: '4-Hands Nuru Massage',
      time: '60 minutes (2 masseuses)',
      cost: '550',
      wa: 'Booking 4-Hands Nuru Massage',
      text: 'One client. Two masseuses. Four hands. A unique synchronous Nuru ritual where two therapists work in unison. Perfect for those seeking an elevated, deeply immersive sensory journey.'
    }, {
      title: 'VIP Nuru Massage',
      time: '120 minutes (2h)',
      cost: '600',
      wa: 'Booking VIP Nuru Massage 2h',
      text: 'Two full hours devoted entirely to you. Our longest and most exclusive Nuru session. Unhurried pacing, deeper immersion, and absolute relaxation for guests who prefer not to watch the clock.'
    }],
    trustTitle: 'Trust & Absolute Discretion',
    trust: [['camera', 'Real Photos 100%', 'All photographs on our website depict our verified therapists. We guarantee full authenticity of appearance and profile details.'], ['clock', 'Opening Hours', 'Open daily from 10:00 to 23:00. Sessions are arranged by prior booking via phone or WhatsApp.'], ['droplet', 'Highest Hygiene Standards', 'Your comfort and safety are our priority. Enjoy private shower facilities, clean towels, and single-use hygienic essentials.'], ['map-pin', 'Discreet Location', 'Central Gliwice, Zwycięstwa 28. Complete discretion guaranteed, intimate private setting, and free on-site parking.']],
    address: 'Central Gliwice, Zwycięstwa 28',
    parking: 'free on-site parking',
    hoursCardTitle: 'Opening Hours',
    hoursCardText: 'Open daily 10:00 – 23:00. Sessions are arranged by prior booking via phone or WhatsApp.',
    waCta: 'Message us on WhatsApp',
    copyright: '© 2026 Duet Massage Gliwice. All rights reserved.',
    adults: 'Service strictly intended for adults only (18+).',
    legal: 'We do not provide any sexual services.',
    mapCta: 'Open in Google Maps',
    menu: 'Menu',
    close: 'Close'
  }
};
const wa = text => WA + encodeURIComponent(text);
// WhatsApp glyph from the Simple Icons set (CC0), drawn in the current text colour.
function WaGlyph({
  size = 18
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    focusable: "false",
    style: {
      flex: 'none',
      fill: 'currentColor',
      stroke: 'none'
    }
  }, /*#__PURE__*/React.createElement("path", {
    fill: "currentColor",
    stroke: "none",
    d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
  }));
}
Object.assign(window, {
  WaGlyph,
  NEW_YEAR,
  WA,
  TEL,
  IMG,
  LOGO,
  SILHOUETTE,
  MAP_ADDRESS,
  MAPS_URL,
  MAP_EMBED,
  MASSEUSES,
  COPY,
  wa
});
})();
// NewYear.jsx
(function(){
// Seasonal decoration: warm bokeh snow over the page and a gold garland under the header.
// Switch both off after the holidays: NEW_YEAR = false in data.jsx, or window.DUET_NEW_YEAR = false on the page.
function NewYearSnow() {
  const [on, setOn] = React.useState(false);
  React.useEffect(() => setOn(true), []);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!NEW_YEAR || !on || !ref.current) return;
    const cv = ref.current,
      ctx = cv.getContext('2d');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0,
      H = 0,
      raf = 0,
      t = 0,
      parts = [];
    // One soft warm dot drawn once, then stamped for every flake (cheaper than a gradient per flake per frame).
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 64;
    const sg = sprite.getContext('2d'),
      grd = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,232,198,1)');
    grd.addColorStop(.35, 'rgba(255,228,190,.75)');
    grd.addColorStop(1, 'rgba(255,228,190,0)');
    sg.fillStyle = grd;
    sg.fillRect(0, 0, 64, 64);
    // Mix of small crisp flakes and larger soft bokeh.
    const make = y => {
      const small = Math.random() < .45;
      return {
        x: Math.random() * W,
        y: y == null ? Math.random() * H : y,
        r: small ? 1.6 + Math.random() * 1.8 : 3 + Math.random() * 6,
        s: small ? .45 + Math.random() * .6 : .25 + Math.random() * .45,
        a: small ? .5 + Math.random() * .35 : .2 + Math.random() * .35,
        ph: Math.random() * 6.283
      };
    };
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(48, Math.min(120, Math.round(W * H / 7500)));
      while (parts.length < n) parts.push(make());
      parts.length = n;
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        ctx.globalAlpha = p.a;
        ctx.drawImage(sprite, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      }
      ctx.globalAlpha = 1;
    };
    const step = () => {
      t++;
      for (const p of parts) {
        p.y += p.s;
        p.x += Math.sin(t / 90 + p.ph) * .3;
        if (p.y > H + 10) Object.assign(p, make(-10));
      }
      draw();
      raf = requestAnimationFrame(step);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(step);
    };
    size();
    draw();
    start();
    window.addEventListener('resize', size);
    document.addEventListener('visibilitychange', start);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      document.removeEventListener('visibilitychange', start);
    };
  }, [on]);
  if (!NEW_YEAR || !on) return null;
  return /*#__PURE__*/React.createElement("canvas", {
    ref: ref,
    className: "duet-snow",
    "aria-hidden": "true",
    style: {
      position: 'fixed',
      inset: 0,
      width: '100%',
      height: '100%',
      zIndex: 35,
      pointerEvents: 'none'
    }
  });
}
function NewYearGarland() {
  const [w, setW] = React.useState(0);
  React.useEffect(() => {
    const on = () => setW(window.innerWidth);
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  if (!NEW_YEAR || !w) return null;
  const seg = w < 600 ? 96 : 132,
    n = Math.ceil(w / seg),
    sag = 13;
  let d = 'M0 2';
  const bulbs = [];
  for (let i = 0; i < n; i++) {
    const x0 = i * seg,
      x1 = x0 + seg,
      xm = x0 + seg / 2,
      cy = 2 + sag * 2;
    d += ' Q' + xm + ' ' + cy + ' ' + x1 + ' 2';
    [0.25, 0.5, 0.75].forEach((q, k) => {
      const x = (1 - q) * (1 - q) * x0 + 2 * (1 - q) * q * xm + q * q * x1;
      const y = (1 - q) * (1 - q) * 2 + 2 * (1 - q) * q * cy + q * q * 2;
      bulbs.push([x, y, i * 3 + k]);
    });
  }
  return /*#__PURE__*/React.createElement("svg", {
    className: "duet-garland",
    "aria-hidden": "true",
    width: w,
    height: "40",
    viewBox: '0 0 ' + w + ' 40',
    style: {
      position: 'absolute',
      left: 0,
      top: '100%',
      pointerEvents: 'none',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: d,
    fill: "none",
    stroke: "#D6A25C",
    strokeWidth: "1",
    opacity: ".75"
  }), bulbs.map(([x, y, k]) => /*#__PURE__*/React.createElement("g", {
    key: k,
    transform: 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')'
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "4",
    stroke: "#D6A25C",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("circle", {
    className: "duet-bulb",
    cx: "0",
    cy: "7.5",
    r: "3.2",
    fill: k % 3 === 1 ? '#f4c27a' : '#ffe2b0',
    style: {
      animationDelay: (k * 0.37 % 2.4).toFixed(2) + 's'
    }
  }))));
}
Object.assign(window, {
  NewYearSnow,
  NewYearGarland
});
})();
// DuetHeader.jsx
(function(){
const {
  Button,
  IconButton,
  Icon
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
const {
  useState,
  useEffect
} = React;
function DuetHeader({
  t,
  lang,
  setLang,
  onNav,
  scrolled
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = e => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);
  const go = id => {
    setOpen(false);
    setTimeout(() => onNav(id), 0);
  };
  const langSwitch = size => ['pl', 'en'].map((l, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: l
  }, i === 1 && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-tertiary)'
    }
  }, "/"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setLang(l),
    style: {
      background: 'transparent',
      border: 'none',
      padding: size ? '0 6px' : 0,
      minHeight: size || 'auto',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: 'inherit',
      fontWeight: 'inherit',
      color: lang === l ? 'var(--accent-gold)' : 'var(--text-secondary)'
    }
  }, l.toUpperCase())));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("header", {
    className: "duet-hdr",
    style: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 40,
      height: 'var(--header-h)',
      minWidth: 0,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      padding: '0 30px',
      background: scrolled ? 'rgba(28,24,21,.95)' : 'transparent',
      boxShadow: scrolled ? 'inset 0 -1px 0 0 var(--gold-20)' : 'none',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      transition: 'background var(--dur) var(--ease), box-shadow var(--dur) var(--ease)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top",
    onClick: e => {
      e.preventDefault();
      onNav('top');
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      textDecoration: 'none',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: LOGO,
    alt: "Duet Studio Masa\u017Cu",
    width: "48",
    height: "48",
    style: {
      width: 48,
      height: 48,
      borderRadius: 'var(--radius-pill)',
      objectFit: 'cover',
      border: '1px solid var(--gold-40)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "duet-hdr-mark",
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 22,
      lineHeight: 1,
      letterSpacing: '.04em',
      textTransform: 'uppercase',
      color: 'var(--text-primary)'
    }
  }, "DUET", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent-gold)'
    }
  }, "."), "MASSAGE")), /*#__PURE__*/React.createElement("nav", {
    className: "duet-hdr-nav",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 22,
      marginRight: 'auto',
      flexShrink: 0
    }
  }, t.nav.map(([label, id]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: '#' + id,
    onClick: e => {
      e.preventDefault();
      onNav(id);
    },
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-nav)',
      fontWeight: 'var(--fw-medium)',
      color: 'var(--text-primary)',
      textDecoration: 'none'
    }
  }, label))), /*#__PURE__*/React.createElement("span", {
    className: "duet-hdr-badges",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      flexShrink: 0,
      whiteSpace: 'nowrap',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-s)',
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 15,
    color: "var(--accent-gold)"
  }), t.locationBadge), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 15,
    color: "var(--accent-gold)"
  }), t.hoursBadge)), /*#__PURE__*/React.createElement("span", {
    className: "duet-hdr-lang",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexShrink: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-s)',
      fontWeight: 'var(--fw-medium)'
    }
  }, langSwitch()), /*#__PURE__*/React.createElement("button", {
    className: "duet-hdr-lang-m",
    onClick: () => setLang(lang === 'pl' ? 'en' : 'pl'),
    "aria-label": lang === 'pl' ? 'Switch to English' : 'Zmień na polski'
  }, /*#__PURE__*/React.createElement("span", {
    className: lang === 'pl' ? 'on' : ''
  }, "PL"), /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, "/"), /*#__PURE__*/React.createElement("span", {
    className: lang === 'en' ? 'on' : ''
  }, "EN")), /*#__PURE__*/React.createElement(IconButton, {
    label: "WhatsApp",
    ring: "gold",
    href: wa(t.heroWaText),
    target: "_blank",
    rel: "noopener"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "message-circle",
    size: 18,
    color: "var(--accent-gold)"
  })), /*#__PURE__*/React.createElement("a", {
    className: "duet-hdr-phone",
    href: TEL,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexShrink: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-phone)',
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--accent-gold)',
      textDecoration: 'none',
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 16,
    color: "var(--accent-gold)"
  }), " +48 502 855 086"), /*#__PURE__*/React.createElement(Button, {
    size: "s",
    href: TEL,
    className: "duet-hdr-cta",
    style: {
      flexShrink: 0
    }
  }, t.call), /*#__PURE__*/React.createElement(IconButton, {
    className: "duet-hdr-burger",
    size: 44,
    ring: "gold",
    label: t.menu,
    "aria-expanded": open,
    onClick: () => setOpen(true),
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "menu",
    size: 20,
    color: "var(--accent-gold)"
  })), /*#__PURE__*/React.createElement(NewYearGarland, null)), open && /*#__PURE__*/React.createElement("div", {
    className: "duet-menu",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": t.menu,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 70,
      background: 'var(--bg-base)',
      display: 'flex',
      flexDirection: 'column',
      padding: '16px 16px 28px',
      boxSizing: 'border-box',
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      minHeight: 48
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: LOGO,
    alt: "Duet Studio Masa\u017Cu",
    width: "48",
    height: "48",
    style: {
      width: 48,
      height: 48,
      borderRadius: 'var(--radius-pill)',
      objectFit: 'cover',
      border: '1px solid var(--gold-40)'
    }
  }), /*#__PURE__*/React.createElement(IconButton, {
    size: 44,
    ring: "gold",
    label: t.close,
    onClick: () => setOpen(false)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 20,
    color: "var(--accent-gold)"
  }))), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      marginTop: 28
    }
  }, t.nav.map(([label, id]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: '#' + id,
    onClick: e => {
      e.preventDefault();
      go(id);
    },
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 32,
      lineHeight: '60px',
      textTransform: 'uppercase',
      color: 'var(--text-primary)',
      textDecoration: 'none',
      boxShadow: 'inset 0 -1px 0 0 var(--gold-20)'
    }
  }, label))), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      marginTop: 20,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      fontWeight: 'var(--fw-medium)'
    }
  }, langSwitch(44)), /*#__PURE__*/React.createElement("a", {
    href: TEL,
    style: {
      marginTop: 'auto',
      paddingTop: 28,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-phone-lg)',
      lineHeight: 'var(--lh-phone-lg)',
      color: 'var(--accent-gold)',
      textDecoration: 'none'
    }
  }, "+48 502 855 086"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 6,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh-body-m)',
      color: 'var(--text-secondary)'
    }
  }, t.address, " \xB7 ", t.hoursBadge)));
}
Object.assign(window, {
  DuetHeader
});
})();
// DuetHero.jsx
(function(){
const {
  TextLink,
  Icon
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
function DuetHero({
  t,
  onNav
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "top",
    className: "duet-hero",
    style: {
      position: 'relative',
      minHeight: 960,
      display: 'flex',
      alignItems: 'flex-end',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(110% 75% at 72% 22%, #4a3a2c 0%, #2b241e 42%, #1C1815 78%, #0A0A0A 100%)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(40% 32% at 74% 24%, var(--gold-20) 0%, rgba(214,162,92,0) 70%)'
    }
  }), /*#__PURE__*/React.createElement("img", {
    className: "duet-silhouette",
    src: SILHOUETTE,
    alt: "",
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      top: 70,
      right: '7%',
      height: 660,
      width: 'auto',
      opacity: .5,
      pointerEvents: 'none',
      WebkitMaskImage: 'linear-gradient(#000 0%, #000 62%, rgba(0,0,0,0) 100%)',
      maskImage: 'linear-gradient(#000 0%, #000 62%, rgba(0,0,0,0) 100%)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(rgba(28,24,21,.30) 0%, rgba(28,24,21,0) 42%, var(--bg-base) 100%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '100%',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '160px 30px 60px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "duet-hero-grid",
    style: {
      display: 'grid',
      gridTemplateColumns: '1.15fr .85fr',
      gap: 60,
      alignItems: 'end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 26
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "duet-hero-loc"
  }, /*#__PURE__*/React.createElement("a", {
    className: "duet-hero-kicker duet-hero-addr",
    href: MAPS_URL,
    target: "_blank",
    rel: "noopener",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-kicker-m)',
      lineHeight: 'var(--lh-kicker-m)',
      fontWeight: 'var(--fw-light)',
      textTransform: 'uppercase',
      color: 'var(--accent-gold)',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 18,
    color: "var(--accent-gold)"
  }), " ", /*#__PURE__*/React.createElement("span", null, t.heroKicker)), /*#__PURE__*/React.createElement("a", {
    className: "duet-map-pill",
    href: MAPS_URL,
    target: "_blank",
    rel: "noopener"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 15,
    color: "currentColor"
  }), " ", t.mapCta, " ", /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "\u2197"))), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      color: 'var(--text-primary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "duet-h1",
    style: {
      display: 'block',
      fontSize: 'var(--fs-hero)',
      lineHeight: 'var(--lh-hero)',
      fontWeight: 'var(--fw-semibold)',
      textTransform: 'uppercase'
    }
  }, t.heroTitle1), /*#__PURE__*/React.createElement("span", {
    className: "duet-h1s",
    style: {
      display: 'block',
      fontSize: 'var(--fs-h2)',
      lineHeight: 1.05,
      fontWeight: 'var(--fw-regular)'
    }
  }, t.heroTitle2)), /*#__PURE__*/React.createElement("div", {
    className: "duet-hero-actions",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 40,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("a", {
    className: "duet-ring",
    href: wa(t.heroWaText),
    target: "_blank",
    rel: "noopener",
    "aria-label": t.heroCta + ' ' + t.heroCtaSub
  }, /*#__PURE__*/React.createElement("span", {
    className: "duet-ring-core"
  }, /*#__PURE__*/React.createElement("span", {
    className: "duet-ring-ico"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "message-circle",
    size: 22,
    color: "currentColor"
  })), /*#__PURE__*/React.createElement("span", {
    className: "duet-ring-t"
  }, t.heroCta), /*#__PURE__*/React.createElement("span", {
    className: "duet-ring-s"
  }, t.heroCtaSub))), /*#__PURE__*/React.createElement(TextLink, {
    href: "#cennik",
    onClick: e => {
      e.preventDefault();
      onNav('cennik');
    }
  }, t.heroPrices))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--primary-90)'
    }
  }, t.heroText)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      marginTop: 70
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "duet-hh",
    style: {
      width: 560,
      maxWidth: '100%',
      padding: 30,
      borderRadius: 'var(--radius-lg)',
      background: 'var(--surface-card-price)',
      boxShadow: 'var(--ring-1-ink)',
      color: 'var(--text-body-on-light)',
      fontFamily: 'var(--font-sans)',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '5px 14px',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--accent-gold)',
      color: '#fff',
      fontSize: 'var(--fs-caption)',
      lineHeight: 'var(--lh-caption)',
      fontWeight: 'var(--fw-medium)',
      textTransform: 'uppercase'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "flame",
    size: 14,
    color: "#fff"
  }), " ", t.hhBadge), /*#__PURE__*/React.createElement("span", {
    className: "duet-hh-title",
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-h3)',
      lineHeight: 1.05,
      textTransform: 'uppercase',
      color: 'var(--bg-ink)'
    }
  }, t.hhTitle), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)'
    }
  }, t.hhPre, /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 'var(--fw-semibold)'
    }
  }, t.hhPrice), t.hhMid, /*#__PURE__*/React.createElement("s", null, t.hhOld), t.hhPost)))));
}
Object.assign(window, {
  DuetHero
});
})();
// Team.jsx
(function(){
const {
  SectionTitle
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
function Team({
  t,
  onOpen
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "team",
    style: {
      padding: '120px 30px 100px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    title: t.teamTitle,
    kicker: t.teamKicker
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 30px',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh-body-m)',
      color: 'var(--text-secondary)'
    }
  }, t.teamSub), /*#__PURE__*/React.createElement("div", {
    className: "duet-grid-4 duet-team-grid",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5,minmax(0,1fr))',
      gap: 20,
      width: '100%'
    }
  }, MASSEUSES.map(m => /*#__PURE__*/React.createElement(TeamCard, {
    key: m.key,
    m: m,
    t: t,
    onOpen: onOpen
  })))));
}
// One card: photos swipe sideways like an Instagram carousel (arrows on hover with a mouse),
// a tap on the photo opens the profile at the photo being shown.
function TeamCard({
  m,
  t,
  onOpen
}) {
  const [idx, setIdx] = React.useState(0);
  const [wide, setWide] = React.useState({});
  const track = React.useRef(null);
  const n = m.photos.length;
  const onScroll = () => {
    const el = track.current;
    if (!el || !el.clientWidth) return;
    const k = Math.round(el.scrollLeft / el.clientWidth);
    if (k !== idx) setIdx(Math.max(0, Math.min(n - 1, k)));
  };
  const go = (k, e) => {
    if (e) e.stopPropagation();
    const el = track.current;
    if (!el) return;
    el.scrollTo({
      left: k * el.clientWidth,
      behavior: 'smooth'
    });
  };
  const open = () => onOpen({
    ...m,
    start: idx
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "duet-card",
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-xl)',
      overflow: 'hidden',
      aspectRatio: '3 / 4',
      background: 'var(--bg-ink)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "duet-card-track",
    ref: track,
    onScroll: onScroll,
    onClick: open,
    "aria-label": m.name
  }, m.photos.map((p, k) => /*#__PURE__*/React.createElement("div", {
    className: "duet-card-slide",
    key: p
  }, wide[k] && /*#__PURE__*/React.createElement("img", {
    src: IMG + p,
    alt: "",
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: 'blur(18px) brightness(.6)',
      transform: 'scale(1.15)'
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: IMG + p,
    alt: k === 0 ? m.name : '',
    loading: "lazy",
    decoding: "async",
    draggable: "false",
    onLoad: e => {
      const im = e.currentTarget;
      if (im.naturalWidth / im.naturalHeight > .85 && !wide[k]) setWide(w => ({
        ...w,
        [k]: true
      }));
    },
    style: {
      position: 'relative',
      display: 'block',
      width: '100%',
      height: '100%',
      objectFit: wide[k] ? 'contain' : 'cover'
    }
  })))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background: 'linear-gradient(rgba(0,0,0,.15) 0%, rgba(0,0,0,0) 40%, rgba(28,24,21,.85) 100%)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 16,
      left: 16,
      pointerEvents: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '6px 14px',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--base-70)',
      backdropFilter: 'var(--blur-card)',
      boxShadow: 'var(--ring-1-light)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-caption)',
      lineHeight: 'var(--lh-caption)',
      color: 'var(--text-white)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: '#22C55E'
    }
  }), " ", t.status), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 20,
      right: 20,
      bottom: 18,
      pointerEvents: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "duet-team-name",
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 32,
      lineHeight: 1.1,
      textTransform: 'uppercase',
      color: 'var(--text-white)'
    }
  }, m.name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-s)',
      lineHeight: 'var(--lh-body-s)',
      color: 'var(--text-secondary)'
    }
  }, t.role)), idx > 0 && /*#__PURE__*/React.createElement("button", {
    className: "duet-card-arrow prev",
    "aria-label": "prev photo",
    onClick: e => go(idx - 1, e)
  }, "\u2039"), idx < n - 1 && /*#__PURE__*/React.createElement("button", {
    className: "duet-card-arrow next",
    "aria-label": "next photo",
    onClick: e => go(idx + 1, e)
  }, "\u203A")), /*#__PURE__*/React.createElement("div", {
    className: "duet-card-dots",
    "aria-hidden": "true"
  }, m.photos.map((p, k) => /*#__PURE__*/React.createElement("span", {
    key: p,
    className: k === idx ? 'on' : ''
  }))), /*#__PURE__*/React.createElement("button", {
    className: "duet-profile-link",
    onClick: open,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      alignSelf: 'flex-start',
      padding: 0,
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-s)',
      color: 'var(--accent-gold)'
    }
  }, t.viewProfile, " ", /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "\u2192")));
}
Object.assign(window, {
  Team,
  TeamCard
});
})();
// Pricing.jsx
(function(){
const {
  SectionTitle,
  Button
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
function Pricing({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "cennik",
    style: {
      padding: '0 30px 120px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    title: t.priceTitle,
    kicker: t.priceKicker
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 30px',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh-body-m)',
      color: 'var(--text-secondary)'
    }
  }, t.priceSub), /*#__PURE__*/React.createElement("div", {
    className: "duet-grid-4 duet-subgrid",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gridTemplateRows: 'auto auto auto 1fr auto',
      gap: 24,
      width: '100%',
      alignItems: 'stretch'
    }
  }, t.sessions.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      position: 'relative',
      display: 'grid',
      gridRow: 'span 5',
      gridTemplateRows: 'subgrid',
      rowGap: 14,
      boxSizing: 'border-box',
      padding: '30px 24px 24px',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--surface-card-price)',
      boxShadow: s.featured ? 'inset 0 0 0 2px var(--accent-gold)' : 'var(--ring-1-ink)',
      color: 'var(--text-body-on-light)',
      fontFamily: 'var(--font-sans)'
    }
  }, s.featured && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -13,
      left: '50%',
      transform: 'translateX(-50%)',
      padding: '4px 16px',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--accent-gold)',
      color: '#fff',
      fontSize: 'var(--fs-caption)',
      lineHeight: 'var(--lh-caption)',
      fontWeight: 'var(--fw-medium)',
      textTransform: 'uppercase',
      whiteSpace: 'nowrap'
    }
  }, t.bestseller), /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'start',
      fontSize: 'var(--fs-card-title)',
      lineHeight: 'var(--lh-card-title-light)',
      fontWeight: 'var(--fw-medium)',
      textWrap: 'balance'
    }
  }, s.title), /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'start',
      fontSize: 'var(--fs-body-s)',
      lineHeight: 'var(--lh-body-s)',
      color: '#6B6B6B'
    }
  }, s.time), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6,
      alignSelf: 'start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 48,
      lineHeight: 1,
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--bg-ink)'
    }
  }, s.cost), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-l)'
    }
  }, t.currency)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--fs-body-s)',
      lineHeight: 'var(--lh-body-s)'
    }
  }, s.text), /*#__PURE__*/React.createElement(Button, {
    size: "s",
    href: wa(s.wa),
    target: "_blank",
    rel: "noopener",
    variant: s.featured ? 'primary' : 'outline',
    style: {
      alignSelf: 'end',
      width: '100%',
      marginTop: 'auto',
      ...(s.featured ? {} : {
        color: 'var(--bg-ink)'
      })
    }
  }, t.book))))));
}
Object.assign(window, {
  Pricing
});
})();
// Trust.jsx
(function(){
const {
  SectionTitle,
  Icon
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
function Trust({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "trust",
    style: {
      padding: '0 30px 120px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--measure-wide)',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 60
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    size: "sm",
    title: t.trustTitle
  }), /*#__PURE__*/React.createElement("div", {
    className: "duet-grid-4 duet-subgrid duet-trust",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gridTemplateRows: 'auto auto auto',
      gap: 40,
      width: '100%'
    }
  }, t.trust.map(([icon, title, text], i) => /*#__PURE__*/React.createElement("div", {
    key: title,
    style: {
      display: 'grid',
      gridRow: 'span 3',
      gridTemplateRows: 'subgrid',
      rowGap: 16,
      paddingLeft: i ? 40 : 0,
      boxShadow: i ? 'inset 1px 0 0 0 var(--gold-20)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 56,
      height: 56,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-pill)',
      border: '1px solid var(--gold-40)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 24,
    color: "var(--accent-gold)"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'start',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-card-title)',
      lineHeight: 'var(--lh-card-title-dark)',
      fontWeight: 'var(--fw-medium)',
      color: 'var(--text-white)',
      textWrap: 'balance'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh-body-m)',
      color: 'var(--text-secondary)'
    }
  }, text))))));
}
Object.assign(window, {
  Trust
});
})();
// DuetFooter.jsx
(function(){
const {
  Button,
  Icon,
  Divider
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
function DuetFooter({
  t,
  lang,
  setLang,
  onNav
}) {
  return /*#__PURE__*/React.createElement("footer", {
    id: "contact",
    style: {
      position: 'relative',
      background: 'var(--bg-base)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--black-20)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "duet-footer-grid",
    style: {
      position: 'relative',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '80px 30px',
      display: 'grid',
      gridTemplateColumns: '1fr 360px 200px',
      gap: 60
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: TEL,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-phone-lg)',
      lineHeight: 'var(--lh-phone-lg)',
      color: 'var(--accent-gold)',
      textDecoration: 'none'
    }
  }, "+48 502 855 086"), /*#__PURE__*/React.createElement("a", {
    href: MAPS_URL,
    target: "_blank",
    rel: "noopener",
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 14,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--primary-90)',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      width: 40,
      height: 40,
      borderRadius: 10,
      background: 'var(--accent-gold)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 20,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("span", null, t.address, /*#__PURE__*/React.createElement("br", null), t.parking)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--text-secondary)'
    }
  }, t.hoursBadge)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      borderRadius: 'var(--radius-xl)',
      background: 'var(--cream-10)',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      fontWeight: 'var(--fw-light)',
      textTransform: 'uppercase',
      color: 'var(--text-primary)'
    }
  }, t.hoursCardTitle), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh-body-m)',
      color: 'var(--text-secondary)'
    }
  }, t.hoursCardText), /*#__PURE__*/React.createElement(Button, {
    size: "s",
    href: wa(t.heroWaText),
    target: "_blank",
    rel: "noopener"
  }, t.waCta)), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, t.nav.map(([label, id]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: '#' + id,
    onClick: e => {
      e.preventDefault();
      onNav(id);
    },
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh-body-m)',
      color: 'rgba(255,255,255,.8)',
      textDecoration: 'none'
    }
  }, label)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 8,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-m)',
      fontWeight: 'var(--fw-medium)'
    }
  }, ['pl', 'en'].map((l, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: l
  }, i === 1 && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-tertiary)'
    }
  }, "/"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setLang(l),
    style: {
      background: 'transparent',
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: 'inherit',
      fontWeight: 'inherit',
      color: lang === l ? 'var(--accent-gold)' : 'rgba(255,255,255,.8)'
    }
  }, l.toUpperCase())))))), /*#__PURE__*/React.createElement("div", {
    className: "duet-map-wrap",
    style: {
      position: 'relative',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 30px 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "duet-map",
    style: {
      position: 'relative',
      height: 320,
      borderRadius: 'var(--radius-xl)',
      overflow: 'hidden',
      boxShadow: 'var(--ring-1-gold)',
      background: '#211c18'
    }
  }, window.DUET_MAP_EMBED === false ? /*#__PURE__*/React.createElement(StaticMap, null) : /*#__PURE__*/React.createElement("iframe", {
    title: 'Google Maps: ' + MAP_ADDRESS,
    src: MAP_EMBED,
    loading: "lazy",
    referrerPolicy: "no-referrer-when-downgrade",
    allowFullScreen: true,
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      border: 0
    }
  }), window.DUET_MAP_EMBED === false && /*#__PURE__*/React.createElement("a", {
    href: MAPS_URL,
    target: "_blank",
    rel: "noopener",
    style: {
      position: 'absolute',
      left: 16,
      bottom: 16,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      minHeight: 44,
      padding: '0 16px',
      boxSizing: 'border-box',
      borderRadius: 'var(--radius-md)',
      background: 'var(--base-90)',
      boxShadow: 'var(--ring-1-gold-strong)',
      color: 'var(--text-primary)',
      textDecoration: 'none',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-s)',
      fontWeight: 'var(--fw-medium)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 18,
    color: "var(--accent-gold)"
  }), " ", t.mapCta, " ", /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "\u2197")))), /*#__PURE__*/React.createElement(Divider, {
    width: "100%"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'var(--bg-deepest)',
      minHeight: 80,
      display: 'flex',
      alignItems: 'center',
      padding: '20px 30px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      width: '100%',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      textAlign: 'center',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-s)',
      lineHeight: '28px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,.8)'
    }
  }, t.copyright), /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#FF3333',
      fontWeight: 'var(--fw-medium)'
    }
  }, t.adults), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,.8)'
    }
  }, t.legal))));
}
// Stand-in for the live Google map where embedding is blocked (the claude.ai preview sets window.DUET_MAP_EMBED = false)
function StaticMap() {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 1200 320",
    preserveAspectRatio: "xMidYMid slice",
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("rect", {
    width: "1200",
    height: "320",
    fill: "#211c18"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M-40 250 C 260 220, 420 120, 700 110 S 1080 60, 1260 20",
    fill: "none",
    stroke: "rgba(228,216,199,.10)",
    strokeWidth: "34"
  }), /*#__PURE__*/React.createElement("g", {
    stroke: "rgba(214,162,92,.16)",
    strokeWidth: "2",
    fill: "none",
    transform: "rotate(-7 600 160)"
  }, [60, 180, 300, 430, 560, 680, 800, 930, 1060, 1180].map(x => /*#__PURE__*/React.createElement("line", {
    key: 'v' + x,
    x1: x,
    y1: "-60",
    x2: x + 40,
    y2: "380"
  })), [-10, 70, 150, 230, 310].map(y => /*#__PURE__*/React.createElement("line", {
    key: 'h' + y,
    x1: "-60",
    y1: y,
    x2: "1260",
    y2: y + 20
  }))), /*#__PURE__*/React.createElement("path", {
    d: "M-40 120 L 1260 210",
    stroke: "rgba(214,162,92,.32)",
    strokeWidth: "6",
    fill: "none"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "840",
    y: "190",
    width: "150",
    height: "80",
    rx: "10",
    fill: "rgba(228,216,199,.06)",
    transform: "rotate(-7 600 160)"
  }), /*#__PURE__*/React.createElement("circle", {
    className: "duet-map-pulse",
    cx: "600",
    cy: "160",
    r: "16",
    fill: "none",
    stroke: "#D6A25C",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "600",
    cy: "160",
    r: "14",
    fill: "#D6A25C"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "600",
    cy: "160",
    r: "5",
    fill: "#1C1815"
  }));
}
Object.assign(window, {
  DuetFooter
});
})();
// MasseuseModal.jsx
(function(){
const {
  Button,
  Icon,
  Divider
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
const {
  useState,
  useEffect
} = React;
function MasseuseModal({
  t,
  person,
  onClose
}) {
  const [i, setI] = useState(0);
  const [fit, setFit] = useState('cover');
  useEffect(() => {
    setI(person && person.start ? person.start : 0);
  }, [person]);
  useEffect(() => {
    if (!person) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [person]);
  useEffect(() => {
    if (!person) return;
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [person, onClose]);
  // Phone back button / back swipe closes the profile instead of leaving the page.
  const closeRef = React.useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!person) return;
    let pushed = false;
    try {
      history.pushState({
        duetModal: true
      }, '');
      pushed = true;
    } catch (e) {}
    const onPop = () => {
      pushed = false;
      closeRef.current();
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      if (pushed) {
        try {
          if (history.state && history.state.duetModal) history.back();
        } catch (e) {}
      }
    };
  }, [person]);
  // Swipe left / right on the photo.
  const touch = React.useRef(null);
  if (!person) return null;
  const total = person.photos.length;
  const bio = t.lang === 'pl' ? person.bioPL : person.bioEN;
  const specs = [[t.labels[0], person.age], [t.labels[1], person.height], [t.labels[2], person.weight], [t.labels[3], person.bust]].filter(([, v]) => v);
  return /*#__PURE__*/React.createElement("div", {
    className: "duet-modal-backdrop",
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 60,
      background: 'var(--base-90)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 30,
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "duet-modal-close-m",
    onClick: e => {
      e.stopPropagation();
      onClose();
    },
    "aria-label": t.close
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 22,
    color: "var(--text-white)"
  })), /*#__PURE__*/React.createElement("div", {
    className: "duet-modal",
    onClick: e => e.stopPropagation(),
    style: {
      width: 960,
      maxWidth: '100%',
      padding: 24,
      borderRadius: 'var(--radius-xl)',
      background: 'var(--bg-base)',
      boxShadow: 'var(--ring-1-gold)',
      display: 'grid',
      gridTemplateColumns: '55% 1fr',
      gap: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    onTouchStart: e => {
      touch.current = e.touches[0].clientX;
    },
    onTouchEnd: e => {
      if (touch.current == null) return;
      const dx = e.changedTouches[0].clientX - touch.current;
      touch.current = null;
      if (Math.abs(dx) > 40) setI(v => dx < 0 ? v === total - 1 ? 0 : v + 1 : v === 0 ? total - 1 : v - 1);
    },
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-xl)',
      overflow: 'hidden',
      aspectRatio: '3 / 4',
      background: 'var(--bg-ink)'
    }
  }, fit === 'contain' && /*#__PURE__*/React.createElement("img", {
    src: IMG + person.photos[i],
    alt: "",
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: 'blur(24px) brightness(.45)',
      transform: 'scale(1.15)'
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: IMG + person.photos[i],
    alt: person.name + ' — ' + (i + 1),
    onLoad: e => {
      const im = e.currentTarget;
      setFit(im.naturalWidth / im.naturalHeight > 0.85 ? 'contain' : 'cover');
    },
    style: {
      position: 'relative',
      display: 'block',
      width: '100%',
      height: '100%',
      objectFit: fit
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => setI(v => v === 0 ? total - 1 : v - 1),
    "aria-label": "prev",
    style: navBtn('left')
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-left",
    size: 22,
    color: "var(--accent-gold)"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setI(v => v === total - 1 ? 0 : v + 1),
    "aria-label": "next",
    style: navBtn('right')
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 22,
    color: "var(--accent-gold)"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: 16,
      left: '50%',
      transform: 'translateX(-50%)',
      padding: '5px 14px',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--base-80)',
      boxShadow: 'var(--ring-1-gold)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-caption)',
      color: 'var(--text-primary)'
    }
  }, i + 1, " / ", total)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18,
      paddingTop: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "duet-modal-name",
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 58,
      lineHeight: 1,
      textTransform: 'uppercase',
      color: 'var(--text-white)'
    }
  }, person.name), /*#__PURE__*/React.createElement("button", {
    className: "duet-modal-close",
    onClick: onClose,
    "aria-label": "close",
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 22,
    color: "var(--text-secondary)"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: pill()
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: '#22C55E'
    }
  }), " ", t.modalStatus), person.langs && /*#__PURE__*/React.createElement("span", {
    style: pill()
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "languages",
    size: 14,
    color: "var(--accent-gold)"
  }), " ", person.langs)), /*#__PURE__*/React.createElement(Divider, {
    width: "100%"
  }), specs.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,1fr)',
      gap: 12
    }
  }, specs.map(([k, v]) => /*#__PURE__*/React.createElement("span", {
    key: k,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      padding: '12px 16px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-translucent)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-caption)',
      color: 'var(--text-secondary)'
    }
  }, k, ":"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-l)',
      fontWeight: 'var(--fw-medium)',
      color: 'var(--text-white)'
    }
  }, v)))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--primary-90)'
    }
  }, bio), /*#__PURE__*/React.createElement(Button, {
    href: wa(t.modalWaText(person.name)),
    target: "_blank",
    rel: "noopener",
    style: {
      marginTop: 'auto',
      width: '100%',
      background: 'var(--accent-gold)',
      color: 'var(--bg-ink)',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(WaGlyph, {
    size: 18
  }), " ", t.modalCta))));
}
function navBtn(side) {
  return {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    [side]: 12,
    width: 40,
    height: 40,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--radius-pill)',
    border: 'none',
    cursor: 'pointer',
    background: 'var(--base-80)',
    boxShadow: 'var(--ring-1-gold)'
  };
}
function pill() {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '6px 14px',
    borderRadius: 'var(--radius-pill)',
    background: 'var(--surface-translucent)',
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--fs-caption)',
    lineHeight: 'var(--lh-caption)',
    textTransform: 'uppercase',
    color: 'var(--text-primary)'
  };
}
Object.assign(window, {
  MasseuseModal
});
})();
// MobileBar.jsx
(function(){
const {
  Icon
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
function MobileBar({
  t
}) {
  const item = {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    height: 'var(--control-h)',
    borderRadius: 'var(--radius-md)',
    textDecoration: 'none',
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--fs-btn-s)',
    fontWeight: 'var(--fw-medium)'
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "duet-mobile-bar",
    style: {
      position: 'fixed',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 50,
      display: 'none',
      gap: 12,
      padding: 12,
      background: 'rgba(28,24,21,.95)',
      backdropFilter: 'var(--blur-card)',
      boxShadow: 'inset 0 1px 0 0 var(--gold-20)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: wa(t.heroWaText),
    target: "_blank",
    rel: "noopener",
    style: {
      ...item,
      background: 'var(--accent-gold)',
      color: 'var(--bg-ink)'
    }
  }, /*#__PURE__*/React.createElement(WaGlyph, {
    size: 18
  }), " WhatsApp"), /*#__PURE__*/React.createElement("a", {
    href: TEL,
    style: {
      ...item,
      background: 'var(--accent-gold)',
      color: 'var(--bg-ink)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 18,
    color: "var(--bg-ink)"
  }), " ", t.call));
}
Object.assign(window, {
  MobileBar
});
})();
// page
(function(){
const {
  useState,
  useEffect
} = React;
const {
  IconButton,
  Icon
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
function App() {
  const [lang, setLang] = useState('pl');
  const [person, setPerson] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const t = COPY[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    h();
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  const go = id => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({
      top: id === 'top' ? 0 : el.offsetTop - 100,
      behavior: 'smooth'
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(DuetHeader, {
    t: t,
    lang: lang,
    setLang: setLang,
    onNav: go,
    scrolled: scrolled
  }), /*#__PURE__*/React.createElement(DuetHero, {
    t: t,
    onNav: go
  }), /*#__PURE__*/React.createElement(Team, {
    t: t,
    onOpen: setPerson
  }), /*#__PURE__*/React.createElement(Pricing, {
    t: t
  }), /*#__PURE__*/React.createElement(Trust, {
    t: t
  }), /*#__PURE__*/React.createElement(DuetFooter, {
    t: t,
    lang: lang,
    setLang: setLang,
    onNav: go
  }), /*#__PURE__*/React.createElement(MasseuseModal, {
    t: t,
    person: person,
    onClose: () => setPerson(null)
  }), /*#__PURE__*/React.createElement(MobileBar, {
    t: t
  }), /*#__PURE__*/React.createElement(NewYearSnow, null), /*#__PURE__*/React.createElement(IconButton, {
    label: "top",
    className: "duet-scroll-top",
    ring: "gold",
    size: 46,
    onClick: () => go('top'),
    style: {
      position: 'fixed',
      right: 24,
      bottom: 24,
      zIndex: 45,
      borderRadius: 'var(--radius-md)',
      background: 'var(--bg-base)',
      boxShadow: 'var(--shadow-float), var(--ring-1-gold-strong)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up",
    size: 20,
    color: "var(--accent-gold)"
  })));
}
ReactDOM.hydrateRoot(document.getElementById('root'), /*#__PURE__*/React.createElement(App, null));
})();
