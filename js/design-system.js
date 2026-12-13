/* @ds-bundle: {"format":4,"namespace":"DarkWarmLuxurySpaDesignSystem_73fc37","components":[{"name":"Button","sourcePath":"components/src/actions/Button.jsx"},{"name":"CircleCTA","sourcePath":"components/src/actions/CircleCTA.jsx"},{"name":"IconButton","sourcePath":"components/src/actions/IconButton.jsx"},{"name":"TextLink","sourcePath":"components/src/actions/TextLink.jsx"},{"name":"Accordion","sourcePath":"components/src/disclosure/Accordion.jsx"},{"name":"Checkbox","sourcePath":"components/src/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/src/forms/Input.jsx"},{"name":"Icon","sourcePath":"components/src/icons/Icon.jsx"},{"name":"Divider","sourcePath":"components/src/layout/Divider.jsx"},{"name":"SectionTitle","sourcePath":"components/src/layout/SectionTitle.jsx"},{"name":"IconCircle","sourcePath":"components/src/surfaces/IconCircle.jsx"},{"name":"PhotoTile","sourcePath":"components/src/surfaces/PhotoTile.jsx"},{"name":"PriceCard","sourcePath":"components/src/surfaces/PriceCard.jsx"},{"name":"ServiceRow","sourcePath":"components/src/surfaces/ServiceRow.jsx"}],"sourceHashes":{"components/src/actions/Button.jsx":"58a70116e136","components/src/actions/CircleCTA.jsx":"f4e220179bab","components/src/actions/IconButton.jsx":"67de54e2a94b","components/src/actions/TextLink.jsx":"1c40e78f397e","components/src/disclosure/Accordion.jsx":"ff23033a9b10","components/src/forms/Checkbox.jsx":"52f6156aa8d0","components/src/forms/Input.jsx":"d90909948fa3","components/src/icons/Icon.jsx":"55a34af9b056","components/src/layout/Divider.jsx":"2da8b018ffbe","components/src/layout/SectionTitle.jsx":"cac55f5e90a5","components/src/surfaces/IconCircle.jsx":"7e40ec8c287a","components/src/surfaces/PhotoTile.jsx":"5a9fac02435c","components/src/surfaces/PriceCard.jsx":"9c67637cf4ee","components/src/surfaces/ServiceRow.jsx":"4228d2ff8ce4","ui_kits/duet_massage/DuetFooter.jsx":"17641c616d15","ui_kits/duet_massage/DuetHeader.jsx":"5200f44faaec","ui_kits/duet_massage/DuetHero.jsx":"002280fbd81e","ui_kits/duet_massage/MasseuseModal.jsx":"be74e67b14b2","ui_kits/duet_massage/MobileBar.jsx":"e13ead164f02","ui_kits/duet_massage/Pricing.jsx":"cdeb9ff0dad8","ui_kits/duet_massage/Team.jsx":"892e2bd7c004","ui_kits/duet_massage/Trust.jsx":"6a09eb9c5145","ui_kits/duet_massage/data.jsx":"73e637a65574","ui_kits/duet_massage/doc-page.js":"f52ae9c02fca","ui_kits/spa_site/About.jsx":"daa28ddd2bfd","ui_kits/spa_site/BookingModal.jsx":"cac9ea12c791","ui_kits/spa_site/Contacts.jsx":"8f27f62beabf","ui_kits/spa_site/Faq.jsx":"00f84eafce0b","ui_kits/spa_site/Hero.jsx":"47a8bdcaa6e4","ui_kits/spa_site/Reviews.jsx":"ef80d42256a7","ui_kits/spa_site/Services.jsx":"182ec76321d6","ui_kits/spa_site/SiteFooter.jsx":"1bfbdde4f02b","ui_kits/spa_site/SiteHeader.jsx":"ebb1eacd5717","ui_kits/spa_site/Subscriptions.jsx":"683abc152c1e","ui_kits/spa_site/Welcome.jsx":"8b8d85c3e6a1"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DarkWarmLuxurySpaDesignSystem_73fc37 = window.DarkWarmLuxurySpaDesignSystem_73fc37 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/** Gold-fill primary button; hover inverts to a ghost with a gold ring. */
function Button({
  variant = 'primary',
  size = 'l',
  href,
  children,
  disabled,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const small = size === 's';
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    height: small ? 'var(--control-h-sm)' : 'var(--control-h)',
    padding: small ? '10px 20px' : '12px 24px',
    borderRadius: 'var(--radius-md)',
    border: 'none',
    cursor: disabled ? 'default' : 'pointer',
    fontFamily: 'var(--font-sans)',
    fontSize: small ? 'var(--fs-btn-s)' : 'var(--fs-btn-l)',
    lineHeight: 'var(--lh-btn)',
    fontWeight: 'var(--fw-medium)',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    transition: 'background var(--dur) var(--ease), color var(--dur) var(--ease), box-shadow var(--dur) var(--ease)',
    opacity: disabled ? 0.4 : 1
  };
  const skins = {
    primary: {
      background: hover && !disabled ? 'transparent' : 'var(--accent-gold)',
      color: hover && !disabled ? 'var(--accent-gold)' : 'var(--text-white)',
      boxShadow: hover && !disabled ? 'var(--ring-1-gold-solid)' : 'none'
    },
    ghost: {
      background: hover && !disabled ? 'var(--accent-gold)' : 'var(--gold-10)',
      color: hover && !disabled ? 'var(--text-white)' : 'var(--accent-gold)',
      boxShadow: hover && !disabled ? 'none' : 'var(--ring-1-gold-strong)'
    },
    outline: {
      background: hover && !disabled ? 'var(--accent-gold)' : 'transparent',
      color: hover && !disabled ? 'var(--text-white)' : 'var(--accent-gold)',
      boxShadow: 'var(--ring-1-gold-solid)'
    }
  };
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    onClick: disabled ? undefined : onClick,
    disabled: href ? undefined : disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      ...base,
      ...skins[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/CircleCTA.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/** 144px circular hero CTA — gold-10% fill, gold-40% ring, fill sweeps in on hover. */
function CircleCTA({
  children,
  size = 144,
  href,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      boxSizing: 'border-box',
      width: size,
      height: size,
      padding: 16,
      borderRadius: 'var(--radius-pill)',
      border: 'none',
      cursor: 'pointer',
      background: hover ? 'var(--accent-gold)' : 'var(--gold-10)',
      boxShadow: hover ? 'none' : 'var(--ring-1-gold-strong)',
      color: 'var(--text-white)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-btn-l)',
      lineHeight: 'var(--lh-btn)',
      fontWeight: 'var(--fw-medium)',
      textTransform: 'uppercase',
      textDecoration: 'none',
      transition: 'background var(--dur-slow) var(--ease), box-shadow var(--dur) var(--ease)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { CircleCTA });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/CircleCTA.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/** 36px transparent square with a 1px white-50% ring — header socials. */
function IconButton({
  children,
  size = 36,
  ring = 'light',
  href,
  label,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    onClick: onClick,
    "aria-label": label,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxSizing: 'border-box',
      width: size,
      height: size,
      padding: 0,
      borderRadius: 'var(--radius-sm)',
      border: 'none',
      cursor: 'pointer',
      background: hover ? 'var(--gold-10)' : 'transparent',
      color: ring === 'gold' ? 'var(--accent-gold)' : 'var(--icon-header)',
      boxShadow: ring === 'gold' ? 'var(--ring-1-gold)' : 'var(--ring-1-light)',
      transition: 'background var(--dur) var(--ease)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/actions/TextLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/** Gold text link with a trailing arrow glyph. */
function TextLink({
  children,
  href = '#',
  arrow = true,
  size = 17,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      color: 'var(--accent-gold)',
      textDecoration: 'none',
      fontFamily: 'var(--font-sans)',
      fontSize: size,
      lineHeight: 'var(--lh-body-l)',
      fontWeight: 'var(--fw-regular)',
      opacity: hover ? 0.75 : 1,
      transition: 'opacity var(--dur) var(--ease)',
      ...style
    }
  }, rest), children, arrow && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontSize: Math.max(12, size - 3),
      transform: hover ? 'translateX(3px)' : 'none',
      transition: 'transform var(--dur) var(--ease)'
    }
  }, "\u2192"));
}
Object.assign(__ds_scope, { TextLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/TextLink.jsx", error: String((e && e.message) || e) }); }

// components/disclosure/Accordion.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/** FAQ accordion — cream-10% heads, radius 12, chevron right, 12px gaps. */
function Accordion({
  items = [],
  defaultOpen = -1,
  single = true,
  style,
  ...rest
}) {
  const [open, setOpen] = useState(defaultOpen);
  const toggle = i => setOpen(single ? open === i ? -1 : i : open);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      width: '100%',
      ...style
    }
  }, rest), items.map((it, i) => {
    const isOpen = open === i;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        borderRadius: 'var(--radius-md)',
        background: 'var(--surface-translucent)',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => toggle(i),
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 20,
        width: '100%',
        padding: 20,
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        textAlign: 'left',
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--fs-body-l)',
        lineHeight: 'var(--lh-body-l)',
        fontWeight: 'var(--fw-regular)',
        color: 'var(--text-primary)'
      }
    }, /*#__PURE__*/React.createElement("span", null, it.q), /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        flexShrink: 0,
        color: 'var(--accent-gold)',
        fontSize: 14,
        transform: isOpen ? 'rotate(180deg)' : 'none',
        transition: 'transform var(--dur) var(--ease)'
      }
    }, "\u25BE")), isOpen && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 20px 20px',
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--fs-body-m)',
        lineHeight: 'var(--lh-body-m)',
        color: 'var(--text-secondary)'
      }
    }, it.a));
  }));
}
Object.assign(__ds_scope, { Accordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/disclosure/Accordion.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Consent checkbox: 18px gold-ringed box, 14/22 caption at 85% white. */
function Checkbox({
  checked,
  onChange,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      cursor: 'pointer',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      boxSizing: 'border-box',
      width: 18,
      height: 18,
      marginTop: 2,
      borderRadius: 4,
      background: checked ? 'var(--accent-gold)' : 'transparent',
      boxShadow: checked ? 'none' : 'var(--ring-1-gold-strong)',
      color: 'var(--text-white)',
      fontSize: 12,
      lineHeight: 1,
      transition: 'background var(--dur) var(--ease)'
    }
  }, checked ? '\u2713' : ''), /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: !!checked,
    onChange: onChange,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-caption)',
      lineHeight: 'var(--lh-caption)',
      color: 'var(--white-85)'
    }
  }, children));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/** Dark 50px field with a 1px gold-20% inset ring. */
function Input({
  as = 'input',
  label,
  hint,
  rows = 4,
  style,
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  const Tag = as;
  const field = {
    boxSizing: 'border-box',
    width: '100%',
    height: as === 'textarea' ? 'auto' : 'var(--control-h)',
    padding: as === 'textarea' ? '14px 20px' : '8px 20px',
    borderRadius: 'var(--radius-md)',
    border: 'none',
    outline: 'none',
    background: 'var(--surface-input)',
    color: 'var(--text-white)',
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--fs-body-m)',
    lineHeight: 'var(--lh-body-m)',
    boxShadow: focus ? 'var(--ring-1-gold-strong)' : 'var(--ring-1-gold)',
    transition: 'box-shadow var(--dur) var(--ease)',
    resize: 'vertical'
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: '100%',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-caption)',
      lineHeight: 'var(--lh-caption)',
      textTransform: 'uppercase',
      fontWeight: 'var(--fw-light)',
      color: 'var(--text-secondary)'
    }
  }, label), /*#__PURE__*/React.createElement(Tag, _extends({
    rows: as === 'textarea' ? rows : undefined,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: field
  }, rest)), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-caption)',
      lineHeight: 'var(--lh-caption)',
      color: 'var(--text-muted)'
    }
  }, hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/icons/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Thin single-colour glyph. The brief supplied no icon binaries, so this wraps
 * Lucide (1.5px stroke, no fill) loaded from CDN — the closest match to the
 * reference's thin single-colour glyphs. Load once per page:
 * <script src="https://unpkg.com/lucide@0.454.0/dist/umd/lucide.js"><\/script>
 */
function Icon({
  name,
  size = 20,
  stroke = 1.5,
  color = 'currentColor',
  style,
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const draw = () => {
      const lucide = typeof window !== 'undefined' && window.lucide;
      if (!lucide || !ref.current) return false;
      ref.current.innerHTML = '';
      const el = document.createElement('i');
      el.setAttribute('data-lucide', name);
      ref.current.appendChild(el);
      lucide.createIcons({
        icons: lucide.icons,
        nameAttr: 'data-lucide',
        attrs: {
          width: size,
          height: size,
          stroke: color,
          'stroke-width': stroke
        }
      });
      return true;
    };
    if (!draw()) {
      const t = setInterval(() => {
        if (draw()) clearInterval(t);
      }, 120);
      return () => clearInterval(t);
    }
  }, [name, size, stroke, color]);
  return /*#__PURE__*/React.createElement("span", _extends({
    ref: ref,
    "aria-hidden": "true",
    style: {
      display: 'inline-flex',
      width: size,
      height: size,
      color,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/Icon.jsx", error: String((e && e.message) || e) }); }

// components/layout/Divider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** 1px gold-20% rule; short and centered by default. */
function Divider({
  width = 'var(--divider-w)',
  color = 'var(--border-divider)',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'block',
      width,
      maxWidth: '100%',
      height: 1,
      background: color,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Divider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Divider.jsx", error: String((e && e.message) || e) }); }

// components/layout/SectionTitle.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Centered uppercase serif H2 + grey uppercase kicker + short gold divider. */
function SectionTitle({
  title,
  kicker,
  divider = true,
  align = 'center',
  size = 'md',
  as: Tag = 'h2',
  style,
  ...rest
}) {
  const fs = size === 'lg' ? 'var(--fs-h2-lg)' : size === 'sm' ? 'var(--fs-h3)' : 'var(--fs-h2)';
  const lh = size === 'sm' ? 'var(--lh-h3)' : 'var(--lh-h2)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: align === 'center' ? 'center' : 'flex-start',
      gap: 20,
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(Tag, {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontSize: fs,
      lineHeight: lh,
      fontWeight: 'var(--fw-regular)',
      textTransform: 'uppercase',
      color: 'var(--text-heading)'
    }
  }, title), kicker && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-kicker-sm)',
      lineHeight: 'var(--lh-kicker-sm)',
      fontWeight: 'var(--fw-light)',
      textTransform: 'uppercase',
      color: 'var(--text-kicker)'
    }
  }, kicker), divider && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      width: 'var(--divider-w)',
      maxWidth: '100%',
      height: 1,
      background: 'var(--border-divider)'
    }
  }));
}
Object.assign(__ds_scope, { SectionTitle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/SectionTitle.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/IconCircle.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Round gold-ringed medallion for avatars, quote glyphs and the logo mark. */
function IconCircle({
  size = 202,
  src,
  tint = 'var(--base-80)',
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxSizing: 'border-box',
      width: size,
      height: size,
      overflow: 'hidden',
      borderRadius: 'var(--radius-pill)',
      border: '1px solid var(--gold-20)',
      background: src ? `#241f1b url(${src}) center/cover no-repeat` : 'var(--bg-base)',
      color: 'var(--accent-gold)',
      fontFamily: 'var(--font-display)',
      ...style
    }
  }, rest), src && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      background: tint
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, children));
}
Object.assign(__ds_scope, { IconCircle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/IconCircle.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/PhotoTile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Radius-24 photo tile with the standard black overlay + bottom fade to base.
 * No photography shipped with the brief: without `src` it renders the warm
 * placeholder block described in readme.md.
 */
function PhotoTile({
  src,
  alt = '',
  width = 261,
  height = 288,
  radius = 'var(--radius-xl)',
  fade = false,
  overlay = true,
  caption,
  placeholderLabel = 'фото',
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      overflow: 'hidden',
      boxSizing: 'border-box',
      width,
      height,
      borderRadius: caption ? 'var(--radius-xl) var(--radius-xl) 0 0' : radius,
      background: src ? `#241f1b url(${src}) center/cover no-repeat` : 'linear-gradient(150deg,#3a2f26 0%,#241f1b 60%,#1C1815 100%)',
      ...style
    }
  }, rest), overlay && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--overlay-photo)'
    }
  }), fade && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(rgba(28,24,21,0) 50%, var(--bg-base) 100%)'
    }
  }), !src && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-caption)',
      lineHeight: 'var(--lh-caption)',
      fontWeight: 'var(--fw-light)',
      textTransform: 'uppercase',
      color: 'var(--gold-40)',
      boxShadow: 'var(--ring-1-gold)',
      borderRadius: 'inherit'
    }
  }, placeholderLabel), children && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'block',
      height: '100%'
    }
  }, children), caption && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      padding: 20,
      background: 'var(--bg-base)',
      borderRadius: '0 0 var(--radius-xl) var(--radius-xl)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-s)',
      lineHeight: 'var(--lh-body-s)',
      color: 'var(--text-secondary)'
    }
  }, caption), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
      pointerEvents: 'none'
    },
    "aria-label": alt
  }));
}
Object.assign(__ds_scope, { PhotoTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/PhotoTile.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/PriceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** 309px cream subscription card: uppercase label, price, feature lines. */
function PriceCard({
  label,
  price,
  note,
  features = [],
  cta,
  onCta,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      boxSizing: 'border-box',
      width: 309,
      maxWidth: '100%',
      padding: '30px 24px 24px',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--surface-card-price)',
      boxShadow: 'var(--ring-1-ink)',
      backdropFilter: 'var(--blur-card)',
      color: 'var(--text-body-on-light)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-price-label)',
      lineHeight: '28px',
      fontWeight: 'var(--fw-medium)',
      textTransform: 'uppercase'
    }
  }, label), price && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      fontWeight: 'var(--fw-medium)'
    }
  }, price), features.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, features.map((t, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      fontSize: 'var(--fs-body-m)',
      lineHeight: '24px'
    }
  }, t))), note && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-s)',
      lineHeight: '22px'
    }
  }, note), cta && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "s",
    onClick: onCta,
    style: {
      marginTop: 4,
      alignSelf: 'flex-start'
    }
  }, cta));
}
Object.assign(__ds_scope, { PriceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/PriceCard.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/ServiceRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Full-width cream gradient row: title, description, duration meta, price + small CTA. */
function ServiceRow({
  title,
  description,
  duration,
  price,
  cta = 'Записаться',
  onCta,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 24,
      boxSizing: 'border-box',
      width: '100%',
      padding: 20,
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-card-light)',
      color: 'var(--text-body-on-light)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-card-title)',
      lineHeight: 'var(--lh-card-title-light)',
      fontWeight: 'var(--fw-medium)'
    }
  }, title), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh-body-m)'
    }
  }, description), duration && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh-body-m)'
    }
  }, "\u0414\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C: ", /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 'var(--fw-semibold)'
    }
  }, duration), " \u043C\u0438\u043D\u0443\u0442")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      flexShrink: 0
    }
  }, price && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      whiteSpace: 'nowrap'
    }
  }, price), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "s",
    onClick: onCta
  }, cta)));
}
Object.assign(__ds_scope, { ServiceRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/ServiceRow.jsx", error: String((e && e.message) || e) }); }

// ui_kits/duet_massage/DuetFooter.jsx
try { (() => {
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
  }, "+48 502 855 086"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 14,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--primary-90)'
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
  })), t.address, /*#__PURE__*/React.createElement("br", null), t.parking), /*#__PURE__*/React.createElement("span", {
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
  }, l.toUpperCase())))))), /*#__PURE__*/React.createElement(Divider, {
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
Object.assign(window, {
  DuetFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/duet_massage/DuetFooter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/duet_massage/DuetHeader.jsx
try { (() => {
const {
  Button,
  IconButton,
  Icon
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
function DuetHeader({
  t,
  lang,
  setLang,
  onNav,
  scrolled
}) {
  return /*#__PURE__*/React.createElement("header", {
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
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexShrink: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-s)',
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
      color: lang === l ? 'var(--accent-gold)' : 'var(--text-secondary)'
    }
  }, l.toUpperCase())))), /*#__PURE__*/React.createElement(IconButton, {
    label: "WhatsApp",
    href: wa(t.heroWaText),
    target: "_blank",
    rel: "noopener"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "message-circle",
    size: 18,
    color: "var(--icon-header)"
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
  }, t.call));
}
Object.assign(window, {
  DuetHeader
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/duet_massage/DuetHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/duet_massage/DuetHero.jsx
try { (() => {
const {
  CircleCTA,
  TextLink,
  Icon,
  Button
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
  }, /*#__PURE__*/React.createElement("span", {
    className: "duet-hero-kicker",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-kicker-m)',
      lineHeight: 'var(--lh-kicker-m)',
      fontWeight: 'var(--fw-light)',
      textTransform: 'uppercase',
      color: 'var(--accent-gold)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 18,
    color: "var(--accent-gold)"
  }), " ", t.heroKicker), /*#__PURE__*/React.createElement("h1", {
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
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 36,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(CircleCTA, {
    href: wa(t.heroWaText),
    target: "_blank",
    rel: "noopener"
  }, t.heroCta), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    href: wa(t.heroWaText),
    target: "_blank",
    rel: "noopener",
    style: {
      background: '#25D366',
      color: '#fff',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "message-circle",
    size: 18,
    color: "#fff"
  }), " ", t.heroWa), /*#__PURE__*/React.createElement(TextLink, {
    onClick: e => {
      e.preventDefault();
      onNav('cennik');
    }
  }, t.heroPrices)))), /*#__PURE__*/React.createElement("p", {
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
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/duet_massage/DuetHero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/duet_massage/MasseuseModal.jsx
try { (() => {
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
  useEffect(() => {
    setI(0);
  }, [person]);
  useEffect(() => {
    if (!person) return;
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [person, onClose]);
  if (!person) return null;
  const total = person.photos.length;
  const bio = t.lang === 'pl' ? person.bioPL : person.bioEN;
  const specs = [[t.labels[0], person.age], [t.labels[1], person.height], [t.labels[2], person.weight], [t.labels[3], person.bust]];
  return /*#__PURE__*/React.createElement("div", {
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
  }, /*#__PURE__*/React.createElement("div", {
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
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-xl)',
      overflow: 'hidden',
      aspectRatio: '3 / 4',
      background: 'var(--bg-ink)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + person.photos[i],
    alt: person.name + ' — ' + (i + 1),
    style: {
      display: 'block',
      width: '100%',
      height: '100%',
      objectFit: 'cover'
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
  }), " ", t.modalStatus), /*#__PURE__*/React.createElement("span", {
    style: pill()
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "languages",
    size: 14,
    color: "var(--accent-gold)"
  }), " ", person.langs)), /*#__PURE__*/React.createElement(Divider, {
    width: "100%"
  }), /*#__PURE__*/React.createElement("div", {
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
      background: '#25D366',
      color: '#fff',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "message-circle",
    size: 18,
    color: "#fff"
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
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/duet_massage/MasseuseModal.jsx", error: String((e && e.message) || e) }); }

// ui_kits/duet_massage/MobileBar.jsx
try { (() => {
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
      background: '#25D366',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "message-circle",
    size: 18,
    color: "#fff"
  }), " WhatsApp"), /*#__PURE__*/React.createElement("a", {
    href: TEL,
    style: {
      ...item,
      background: 'var(--accent-gold)',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 18,
    color: "#fff"
  }), " ", t.call));
}
Object.assign(window, {
  MobileBar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/duet_massage/MobileBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/duet_massage/Pricing.jsx
try { (() => {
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
      width: '100%'
    }
  }, t.book))))));
}
Object.assign(window, {
  Pricing
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/duet_massage/Pricing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/duet_massage/Team.jsx
try { (() => {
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
    className: "duet-grid-4",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 24,
      width: '100%'
    }
  }, MASSEUSES.map(m => /*#__PURE__*/React.createElement("div", {
    key: m.key,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onOpen(m),
    style: {
      position: 'relative',
      padding: 0,
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      borderRadius: 'var(--radius-xl)',
      overflow: 'hidden',
      aspectRatio: '3 / 4'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + m.photos[0],
    alt: m.name,
    style: {
      display: 'block',
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(rgba(0,0,0,.15) 0%, rgba(0,0,0,0) 40%, rgba(28,24,21,.85) 100%)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 16,
      left: 16,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '6px 14px',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--surface-translucent)',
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
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("span", {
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
  }, t.role))), /*#__PURE__*/React.createElement("button", {
    onClick: () => onOpen(m),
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
  }, "\u2192")))))));
}
Object.assign(window, {
  Team
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/duet_massage/Team.jsx", error: String((e && e.message) || e) }); }

// ui_kits/duet_massage/Trust.jsx
try { (() => {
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
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/duet_massage/Trust.jsx", error: String((e && e.message) || e) }); }

// ui_kits/duet_massage/data.jsx
try { (() => {
const WA = 'https://wa.me/48502855086?text=';
const TEL = 'tel:+48502855086';
const IMG = 'img/';
const LOGO = 'img/duet-logo.jpg';
const SILHOUETTE = 'img/duet-silhouette.png';
const MASSEUSES = [{
  key: 'eliza',
  name: 'Eliza',
  langs: 'PL, EN, RU, UA',
  age: '24',
  height: '160 cm',
  weight: '49 kg',
  bust: '3',
  bioPL: 'Masaż relaksacyjny, tantryczny oraz rytuały body-to-body w pełnej dyskrecji.',
  bioEN: 'Relaxation massage, tantric sessions, and body-to-body rituals with complete discretion.',
  photos: ['eliza-1.jpg', 'eliza-2.jpg', 'eliza-3.jpg', 'eliza-4.jpg', 'eliza-5.jpg']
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
  photos: ['lucja-1.jpg', 'lucja-2.jpg', 'lucja-3.jpg']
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
  photos: ['alina-1.jpg', 'alina-2.jpg', 'alina-3.jpg', 'alina-4.jpg']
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
  photos: ['dagmara-1.jpg', 'dagmara-2.jpg', 'dagmara-3.jpg', 'dagmara-4.jpg']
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
    legal: 'Nie świadczymy żadnych usług o charakterze seksualnym.'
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
    legal: 'We do not provide any sexual services.'
  }
};
const wa = text => WA + encodeURIComponent(text);
Object.assign(window, {
  WA,
  TEL,
  IMG,
  LOGO,
  SILHOUETTE,
  MASSEUSES,
  COPY,
  wa
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/duet_massage/data.jsx", error: String((e && e.message) || e) }); }

// ui_kits/duet_massage/doc-page.js
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
// Copied omelette starter. Re-running copy_starter_component with this kind overwrites this file with the latest version (page content is unaffected).
/* BEGIN USAGE */
/**
 * <doc-page> — paged-document shell for printable HTML.
 *
 * FIRST, decide how the document paginates — up front, before building:
 *
 * - FLOWING document (the default): write the whole document as one
 *   normal HTML flow inside <doc-page>; the browser's print engine
 *   splits it onto pages at export. Use for long-form documents with a
 *   single text flow: reports, memos, letters, essays.
 * - EXPLICIT pagination: a fixed set of pre-paginated pages, one
 *   <section class="page"> child per page. Use when the user asks for a
 *   specific page count, or the design implies one: a one-page resume, a
 *   two-sided flier, a poster, a certificate, a brochure — any richly
 *   laid-out document without a single text flow.
 * - If in doubt, ask the user as part of the build.
 *
 * PAGE SIZING — paper differs by country (letter vs A4), so the printed
 * sheet is not one fixed truth:
 * - FLOWING documents pin NO paper size: the print engine paginates
 *   onto the user's real paper, and the content reflows to it.
 * - EXPLICITLY PAGINATED documents print each page at a FIXED page box
 *   with overflow hidden — letter by default, size="a4" for a clearly
 *   metric user, the user's chosen paper when they export. Design each
 *   page to FILL that box, fitting letter and A4 alike without overlap.
 * - width/height pin an explicit fixed size, ONLY when the user gives
 *   one.
 * Never write your own @page rule or hard-code paper dimensions in the
 * content.
 *
 * Sizing modes (attributes):
 *   (none)                      — portrait: flowing docs use the user's
 *           paper; explicitly paginated pages use the named size box
 *           (letter unless size="a4")
 *   orientation="landscape"     — the same, landscape
 *   width / height              — explicit fixed size, ONLY when the user
 *           gives one (e.g. width="22in" height="30in" for a 22×30
 *           poster): the page IS the design's size, printed at true
 *           dimensions (or scaled onto the user's paper at print time).
 *           Any absolute CSS length: px/in/mm/cm/pt/pc.
 * The component announces the chosen mode to the host app at runtime (a
 * meta tag it injects), so the print path can inject the user's true
 * paper size.
 *
 * On screen the document renders on a desk background: a flowing
 * document as one tall scrolling sheet (Google Docs' pageless view);
 * explicitly paginated documents as one card per page.
 *
 * EXPLICIT pagination usage:
 *   <style>doc-page:not(:defined){visibility:hidden}</style>
 *   <doc-page>
 *     <section class="page" id="p1">…one page's design…</section>
 *     <section class="page" id="p2">…</section>
 *   </doc-page>
 *   <script src="doc-page.js"><\/script>
 * How the page box works, concretely: each .page prints as ONE full-bleed
 * sheet at a FIXED physical size — letter by default (set size="a4" for
 * a clearly metric user), the user's chosen paper when they export —
 * with overflow hidden. Nothing scrolls and nothing reflows onto a next
 * sheet: content that misses the box is CLIPPED. Design each page to
 * FILL that page box, and to fit it — letter and A4 alike — without
 * overlap. Each page is a size container; don't size anything in
 * viewport units (they track the window, not the page), and never set
 * width or height on the .page section itself (the component sizes the
 * page box; an authored height like 100% is meaningless at print and is
 * overridden). The component owns the page box, the screen card chrome,
 * and the page breaks (never add your own break-before/after). Don't mix
 * .page sections with flowing content or header/footer slots in the same
 * document.
 *
 * FLOWING usage:
 *   <style>doc-page:not(:defined){visibility:hidden}</style>
 *   <doc-page margin="0.75in">
 *     <h1>Title</h1>
 *     <p>…body…</p>
 *   </doc-page>
 *   <script src="doc-page.js"><\/script>
 * There is no manual page-splitting — the browser's print engine
 * paginates at export. Standard break-hygiene rules (`break-inside:
 * avoid` on figures, code blocks, images and table rows; `orphans/
 * widows: 3`) are applied so paragraphs and groups split cleanly. On
 * screen and at print, headings default to `text-wrap: balance` and
 * body text to `text-wrap: pretty`; the defaults have zero specificity,
 * so any text-wrap you declare wins.
 *
 * Other attributes:
 *   size    — letter | a4 | legal (default letter). Flowing documents:
 *           preview proportion only — it does NOT pin their printed
 *           paper (the print dialog's paper governs); leave it alone
 *           there. Explicitly paginated documents: it sets the page box
 *           the cards and the pinned @page share (the export dialog's
 *           choice overrides both at print) — set size="a4" for a
 *           clearly metric user. Scaled-fit: names the sheet the fit is
 *           computed against, same a4-for-metric-users advice.
 *   content-width / content-height — the design's own fixed dimensions
 *           (CSS lengths), for scaling a fixed-size design ONTO the
 *           named sheet: content lays out at exactly this size, and the
 *           component scales it to fit that sheet's printable area
 *           (centered horizontally, top-aligned; the export dialog
 *           re-fits to the user's actual paper choice where available).
 *           Both must be set; they do not change the page box. For pages
 *           WITHOUT running header/footer slots.
 *   margin  — printable inset on every page of a FLOWING document
 *           (default 0.75in); margin="0" makes pages full-bleed.
 *           Explicitly paginated pages are always full-bleed.
 *
 * Running header/footer (flowing documents only): give an element
 * `slot="header"` or `slot="footer"` and it repeats on every printed
 * page via `position: fixed`. To keep body text from sliding under it,
 * the component prints inside a single-cell table whose <thead>/<tfoot>
 * are spacers sized to the header/footer height — browsers repeat
 * thead/tfoot on every page, so each sheet's content starts below the
 * header and ends above the footer. On screen the header/footer render
 * once at the top/bottom of the sheet.
 *
 * At print the component injects `@page { margin: 0 }` (which leaves
 * Chrome no margin box to draw its date/URL/page-count header in) and
 * moves the visual margin onto the sheet's own padding. It also marks
 * the document as owning its print CSS (a
 * `meta[name="omelette-owns-print"]` it injects at runtime), so the
 * PDF export never injects page-geometry CSS of its own on top.
 *
 * Print best practices for the content you author:
 * - Multi-column text: use CSS columns (`column-count` +
 *   `column-gap`), never side-by-side flex/grid columns — only real
 *   CSS columns flow and break across pages. `column-span: all` lets
 *   a heading span the columns; `hyphens: auto` (needs `lang` on
 *   the html element) keeps narrow columns readable.
 * - Page breaks in flowing documents: `break-before: page` on an
 *   element that must start a new page (a chapter, an appendix). Add
 *   your own kept-together blocks (callouts, stat tiles, cards) to a
 *   `break-inside: avoid` rule, and keep each one shorter than a page.
 * - Extend `orphans: 3; widows: 3` to any custom text blocks you add
 *   (p and li are covered by default).
 * - Give long tables a <thead> — browsers repeat it on every printed
 *   page.
 * - No `position: fixed`/`sticky` and no viewport units in content:
 *   fixed elements stamp every printed page (running headers/footers go
 *   in the component's slots) and `100vh` mis-sizes at print.
 *
 * Author content as static HTML so the user can click-to-edit any text
 * directly. Do not set width/padding/background on the document body —
 * the component owns the sheet box.
 */
/* END USAGE */

(() => {
  const PAPER = {
    letter: ['8.5in', '11in'],
    a4: ['210mm', '297mm'],
    legal: ['8.5in', '14in']
  };
  const CSS_LENGTH = /^\d+(\.\d+)?(px|in|mm|cm|pt|pc)$/;
  // Unitless "0" is a valid CSS length and the natural way to write
  // margin="0"; normalise it to 0px so max()/calc() (which reject a bare
  // number) keep working.
  const safeLen = (v, fb) => {
    v = (v || '').trim();
    return v === '0' ? '0px' : CSS_LENGTH.test(v) ? v : fb;
  };
  // WebKit (Safari and every iOS browser shell) never repeats a table's
  // thead/tfoot on printed pages (WebKit bug 17205), so the spacer-borne
  // vertical margins of a FLOWING document reach only the first page
  // there. Engine check, not browser check: vendor is 'Apple Computer,
  // Inc.' exactly for WebKit and 'Google Inc.' for Blink.
  const WK_PRINT = /apple/i.test(navigator.vendor || '');
  // CSS length → px number (CSS absolute units are exact: 1in = 96px).
  // Returns NaN for anything safeLen would reject — callers gate on it.
  const PX_PER = {
    px: 1,
    in: 96,
    mm: 96 / 25.4,
    cm: 96 / 2.54,
    pt: 96 / 72,
    pc: 16
  };
  const toPx = v => {
    const m = /^(\d+(?:\.\d+)?)(px|in|mm|cm|pt|pc)$/.exec((v || '').trim());
    return m ? parseFloat(m[1]) * PX_PER[m[2]] : NaN;
  };
  const stylesheet = `
    :host {
      position: relative;
      display: block;
      /* When the viewport is narrower than the page, grow to wrap the
       * sheet (plus this padding) instead of staying viewport-width, so
       * the desk background and right margin reach the sheet's far edge
       * in the horizontal scroll. */
      min-width: max-content;
      min-height: 100vh;
      background: #f5f5f4;
      padding: 48px 24px;
      box-sizing: border-box;
      font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
      --doc-page-w: 8.5in;
      --doc-page-h: 11in;
      --doc-page-margin: 0.75in;
      --doc-hdr-h: 0px;
      --doc-ftr-h: 0px;
      --doc-hdr-pad: 0px;
      --doc-ftr-pad: 0px;
    }
    .sheet {
      width: var(--doc-page-w);
      margin: 0 auto;
      background: #fff;
      box-shadow: 0 2px 10px rgba(20, 20, 19, 0.12);
      border-radius: 7px;
      box-sizing: border-box;
      padding: var(--doc-page-margin);
    }
    .frame { width: 100%; border-collapse: collapse; }
    /* Scaled-fit mode (content-width/content-height): the inner .fit box
     * lays the content out at its authored fixed size and scales it onto
     * the printable area; .fit-box reserves the scaled footprint in flow
     * (transforms don't affect layout) and centers it. Without the mode,
     * both divs are unstyled block pass-throughs. */
    /* Explicit pagination: direct .page children are the pages. The sheet
     * becomes a transparent stack and each page carries the card look on
     * screen; at print each page is exactly one full-bleed sheet. The
     * ::slotted defaults are deliberately weak (document CSS wins), so
     * authored page styling can override any of this. */
    .sheet.paginated {
      background: transparent;
      box-shadow: none;
      border-radius: 0;
      padding: 0;
    }
    .paginated ::slotted(.page) {
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: var(--doc-page-ar);
      container-type: size;
      overflow: hidden;
      box-sizing: border-box;
      background: #fff;
      border-radius: 7px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
      break-inside: avoid;
    }
    .paginated ::slotted(.page:not(:first-child)) { margin-top: 1rem; }
    @media print {
      .sheet.paginated { padding: 0; }
      /* The flowing-document vertical inset lives on the repeating
       * thead/tfoot spacers, not the sheet padding — they must go too,
       * or each full-sheet .page is pushed ~margin down and spills onto
       * a second sheet. Paginated pages are full-bleed by definition
       * (content owns its insets). */
      .sheet.paginated .hdr-space,
      .sheet.paginated .ftr-space { height: 0; }
      .paginated ::slotted(.page) {
        border-radius: 0 !important;
        box-shadow: none !important;
        margin: 0 !important;
        /* Physical page-box sizing, no viewport units: Safari resolves
         * 100vh against the window, not the page box, so a vh-sized card
         * paginates wrong there. --doc-page-w/h are the named size by
         * default and are overridden to the user's chosen paper by the
         * export path, so every card is exactly one sheet either way.
         * Width + height (same source values as @page size) rather than
         * width + aspect-ratio: the ratio is a 6-decimal rounding of the
         * same division, and a few millionths of overflow would spill a
         * blank sheet after every page. The screen-only aspect-ratio
         * (preview proportions) must not leak into print. cqh typography
         * tracks the same box.
         *
         * Every declaration is !important: per CSS Scoping, unimportant
         * shadow ::slotted rules LOSE to the document context, so a page
         * section's authored inline style would silently beat this print
         * geometry. A model-authored height:100% did exactly that — the
         * percentage resolves as auto in the all-auto print ancestry, the
         * base rule's size containment turns auto into ZERO, and
         * overflow:hidden then paints nothing: a blank PDF with perfect
         * page boxes. At print the component's geometry is the design's
         * whole contract, so it must win over any authored sizing. */
        aspect-ratio: auto !important;
        width: var(--doc-page-w) !important;
        height: var(--doc-page-h) !important;
        overflow: hidden !important;
      }
      .paginated ::slotted(.page:not(:first-child)) {
        break-before: page !important;
        margin-top: 0 !important;
      }
    }
    .fit-mode .fit-box {
      width: calc(var(--doc-fit-w) * var(--doc-fit-scale));
      height: calc(var(--doc-fit-h) * var(--doc-fit-scale));
      margin: 0 auto;
      break-inside: avoid;
    }
    /* Monolithic at print: Blink slices a transform-scaled child at
     * fragmentainer boundaries mapped in UNSCALED layout coordinates
     * (transforms are paint-time), so the .fit box (authored size, e.g.
     * 1400x990) gets cut at the page's free block space and spills onto
     * a second sheet even though its SCALED footprint fits the page by
     * construction. overflow:hidden makes .fit-box a scroll container —
     * monolithic under fragmentation (css-break-3) — so the scaled
     * content prints atomically on one sheet. No clipping for content
     * within the authored box: .fit-box is calc-sized to exactly the
     * scaled footprint. (Content that bleeds past content-width/height
     * is clipped at the footprint — fit mode's contract; it previously
     * painted beyond it at print.) Print-only, so the screen rendering
     * keeps visible overflow for editor affordances.
     * The export path injects the same rule into frozen copies
     * (print-eval.ts om-print-fit-contain). The .fit-mode scope is
     * load-bearing: .fit-box wraps slotted content in EVERY mode, and an
     * unscoped overflow:hidden would make whole flowing documents
     * monolithic (one truncated sheet). overflow:hidden, never clip —
     * clip is not a scroll container, so not monolithic. */
    @media print {
      .fit-mode .fit-box { overflow: hidden; }
    }
    .fit-mode .fit {
      width: var(--doc-fit-w);
      height: var(--doc-fit-h);
      transform: scale(var(--doc-fit-scale));
      transform-origin: top left;
    }
    .frame td, .frame th { padding: 0; text-align: left; font-weight: inherit; }
    .hdr-space { height: var(--doc-hdr-h); }
    .ftr-space { height: var(--doc-ftr-h); }
    ::slotted([slot="header"]),
    ::slotted([slot="footer"]) { display: block; box-sizing: border-box; }
    @media print {
      :host { background: none; padding: 0; min-width: 0; min-height: 0; }
      .sheet {
        width: auto; margin: 0; box-shadow: none; border-radius: 0;
        padding: 0 var(--doc-page-margin);
      }
      /* The thead/tfoot spacers repeat on every page, so they carry the
       * vertical page margin (which the sheet's own padding cannot, since
       * that padding is consumed once on the first/last page). The running
       * header/footer are fixed inside that band. */
      /* The 0.35in is breathing room between a running header/footer and
       * the body; without one the spacer is exactly the page margin, so a
       * margin="0" full-bleed document gets truly full-bleed pages. */
      .hdr-space { height: max(var(--doc-page-margin), calc(var(--doc-hdr-h) + var(--doc-hdr-pad))); }
      .ftr-space { height: max(var(--doc-page-margin), calc(var(--doc-ftr-h) + var(--doc-ftr-pad))); }
      /* WebKit flowing documents: @page carries the vertical margin (see
       * _syncPrintPageRule), so the spacers keep only whatever a running
       * header/footer needs BEYOND it — page 1 would otherwise double its
       * top inset. Paginated sheets already zero their spacers above. */
      .sheet.wk-print:not(.paginated) .hdr-space { height: max(0px, calc(max(var(--doc-page-margin), calc(var(--doc-hdr-h) + var(--doc-hdr-pad))) - var(--doc-page-margin))); }
      .sheet.wk-print:not(.paginated) .ftr-space { height: max(0px, calc(max(var(--doc-page-margin), calc(var(--doc-ftr-h) + var(--doc-ftr-pad))) - var(--doc-page-margin))); }
      ::slotted([slot="header"]) {
        position: fixed; top: 0; left: 0; right: 0; margin: 0;
        padding: calc(var(--doc-page-margin) * 0.45) var(--doc-page-margin) 0;
      }
      ::slotted([slot="footer"]) {
        position: fixed; bottom: 0; left: 0; right: 0; margin: 0;
        padding: 0 var(--doc-page-margin) calc(var(--doc-page-margin) * 0.45);
      }
    }
  `;
  class DocPage extends HTMLElement {
    static get observedAttributes() {
      return ['size', 'width', 'height', 'margin', 'orientation', 'content-width', 'content-height'];
    }
    constructor() {
      super();
      this._root = this.attachShadow({
        mode: 'open'
      });
      this._mo = typeof MutationObserver === 'function' ? new MutationObserver(() => this._scheduleMeasure()) : null;
    }

    /** The named paper's [w, h], swapped when orientation="landscape".
     *  Only the named size swaps — explicit width/height are exact values
     *  the author already oriented. */
    _paperSize() {
      const named = PAPER[(this.getAttribute('size') || '').toLowerCase()] || PAPER.letter;
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      return landscape ? [named[1], named[0]] : named;
    }
    get pageWidth() {
      return safeLen(this.getAttribute('width'), this._paperSize()[0]);
    }
    get pageHeight() {
      return safeLen(this.getAttribute('height'), this._paperSize()[1]);
    }
    get pageMargin() {
      return safeLen(this.getAttribute('margin'), '0.75in');
    }

    /** Scaled-fit mode's content box [w, h] as CSS lengths, or null when
     *  the mode is off (either attribute missing/invalid/zero — a partial
     *  declaration falls back to normal flow rather than guessing). */
    _contentFit() {
      const w = safeLen(this.getAttribute('content-width'), null);
      const h = safeLen(this.getAttribute('content-height'), null);
      if (!w || !h) return null;
      const wPx = toPx(w),
        hPx = toPx(h);
      return wPx > 0 && hPx > 0 ? [w, h, wPx, hPx] : null;
    }
    connectedCallback() {
      if (!this._sheet) this._render();
      this._syncSize();
      this._syncPrintPageRule();
      this._ensureTextWrapDefaults();
      this._ensureOwnsPrintMeta();
      this._syncFixedSizeMeta();
      this._syncPrintSizingMeta();
      if (this._mo) this._mo.observe(this, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true
      });
      this._onResize = () => this._scheduleMeasure();
      window.addEventListener('resize', this._onResize);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => this._scheduleMeasure());
      }
      this._scheduleMeasure();
    }
    disconnectedCallback() {
      window.removeEventListener('resize', this._onResize);
      if (this._mo) this._mo.disconnect();
      if (this._raf) {
        cancelAnimationFrame(this._raf);
        this._raf = null;
      }
      // Drop the head rules when the last doc-page leaves, so a deleted
      // document's @page geometry and text-wrap defaults can't apply to
      // whatever replaces it.
      const survivor = document.querySelector('doc-page');
      if (!survivor) {
        ['doc-page-print', 'doc-page-text-wrap', 'doc-page-owns-print', 'doc-page-fixed-size', 'doc-page-print-sizing'].forEach(id => {
          const tag = document.getElementById(id);
          if (tag) tag.remove();
        });
        // A live deck-stage deferred its own print-sizing meta to ours —
        // hand the page-global meta over so the deck isn't left unmarked.
        const deck = document.querySelector('deck-stage');
        if (deck && typeof deck._ensurePrintSizingMeta === 'function') {
          deck._ensurePrintSizingMeta();
        }
      } else {
        // A departed owner hands each page-global meta to whatever
        // doc-page remains (or it's removed).
        if (typeof survivor._syncFixedSizeMeta === 'function') {
          survivor._syncFixedSizeMeta();
        }
        if (typeof survivor._syncPrintSizingMeta === 'function') {
          survivor._syncPrintSizingMeta();
        }
      }
    }
    attributeChangedCallback() {
      if (!this._sheet) return;
      this._syncSize();
      this._syncPrintPageRule();
      this._syncFixedSizeMeta();
      this._syncPrintSizingMeta();
      this._scheduleMeasure();
    }
    _render() {
      this._root.innerHTML = `
        <style>${stylesheet}</style>
        <style id="vars"></style>
        <div class="sheet" data-screen-label="Document">
          <table class="frame" role="presentation">
            <thead><tr><th><div class="hdr-space"><slot name="header"></slot></div></th></tr></thead>
            <tbody><tr><td class="body"><div class="fit-box"><div class="fit"><slot></slot></div></div></td></tr></tbody>
            <tfoot><tr><td><div class="ftr-space"><slot name="footer"></slot></div></td></tr></tfoot>
          </table>
        </div>`;
      this._sheet = this._root.querySelector('.sheet');
      this._vars = this._root.getElementById('vars');
    }

    /** Runtime sizing lives in a shadow <style> :host rule, never on the
     *  light-DOM host element, so serialize-persist can't write it back. */
    _syncSize(hdrH, ftrH) {
      // Scaled-fit mode: content at its authored size, scaled onto the
      // printable area (page minus margins on both axes). The factor is a
      // plain number var so calc(length * number) stays valid; 4 decimals
      // keeps the shadow style stable across re-measures. Upscaling is
      // allowed — print transforms are vector, so text and CSS stay crisp
      // (raster images soften, which the catalog bullet warns about).
      const fit = this._contentFit();
      let fitVars = '';
      if (fit) {
        const marginPx = toPx(this.pageMargin) || 0;
        const availW = toPx(this.pageWidth) - 2 * marginPx;
        const availH = toPx(this.pageHeight) - 2 * marginPx;
        const scale = Math.min(availW / fit[2], availH / fit[3]);
        if (scale > 0 && Number.isFinite(scale)) {
          fitVars = '--doc-fit-w:' + fit[0] + ';' + '--doc-fit-h:' + fit[1] + ';' + '--doc-fit-scale:' + scale.toFixed(4) + ';';
        }
      }
      this._sheet.classList.toggle('fit-mode', !!fitVars);
      // Numeric w/h ratio for the paginated page cards' aspect-ratio —
      // aspect-ratio takes a number, not a length ratio, so compute it
      // here (CSS length division isn't portable). 6 decimals keeps the
      // shadow style stable across re-syncs.
      const arW = toPx(this.pageWidth);
      const arH = toPx(this.pageHeight);
      const ar = arW > 0 && arH > 0 ? (arW / arH).toFixed(6) : '0.772727';
      this._vars.textContent = ':host{' + fitVars + '--doc-page-ar:' + ar + ';' + '--doc-page-w:' + this.pageWidth + ';' + '--doc-page-h:' + this.pageHeight + ';' + '--doc-page-margin:' + this.pageMargin + ';' + '--doc-hdr-h:' + (hdrH || 0) + 'px;' + '--doc-ftr-h:' + (ftrH || 0) + 'px;' + '--doc-hdr-pad:' + (hdrH ? '0.35in' : '0px') + ';' + '--doc-ftr-pad:' + (ftrH ? '0.35in' : '0px') + '}';
    }

    /** @page is a no-op inside shadow DOM, so the rule lives in <head>.
     *  Re-appended on every sync so it stays last in source order — the
     *  @page cascade is source-order per descriptor, so this rule wins
     *  over any other @page rule in the document.
     *
     *  The @page SIZE is pinned where the page box IS part of the design:
     *  explicit-fixed-size mode (width + height authored), scaled-fit
     *  mode (the named sheet the fit targets), and explicit pagination
     *  (the named size the cards share — so card and sheet agree on
     *  every print path, and the export path's chosen paper overrides
     *  BOTH with one later rule). For FLOWING documents no paper size is
     *  emitted at all — the true size comes from the user's preference,
     *  injected by the export path or chosen in the print dialog — so a
     *  flowing document never fights the paper it lands on.
     *  margin: 0 is emitted in every mode: it leaves Chrome no margin box
     *  to draw its date/URL/page-count header in, and the visual margin
     *  lives on the sheet's own padding. */
    _syncPrintPageRule() {
      const id = 'doc-page-print';
      let tag = document.getElementById(id);
      if (!tag) {
        tag = document.createElement('style');
        tag.id = id;
      }
      document.head.appendChild(tag);
      // Three print-geometry regimes:
      // - true-size: the page IS the design — pin its exact size.
      // - scaled-fit (content-width/height): the fit factor is computed
      //   against the NAMED paper's printable area, so that paper must
      //   stay pinned or the scaled content overflows a smaller sheet
      //   (the export path re-fits and re-pins at print time on top).
      // - default modes: no paper size — but landscape still needs the
      //   paper-agnostic 'size: landscape' keyword, because the size
      //   descriptor is what carries orientation; without it a landscape
      //   document prints portrait whenever nothing injects a size.
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      // Explicit pagination pins the page box to the SAME values that
      // size the cards (the named size by default, the export path's
      // chosen paper when its later rule overrides both) — card and
      // sheet agree on every print path, and a mismatched real paper
      // shrinks-to-fit in the dialog instead of clipping a Letter card
      // on A4. Declared before the paginated read below so both derive
      // from one check.
      const paginatedNow = this.querySelector(':scope > .page') !== null;
      const sizeDescriptor = this._trueSizePx() ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : this._contentFit() ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : paginatedNow ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : landscape ? 'size: landscape; ' : '';
      // WebKit never repeats the thead/tfoot spacers that carry a flowing
      // document's vertical page margins (see WK_PRINT above), so pages
      // after the first print edge-to-edge there. Carry the VERTICAL
      // margins on @page for WebKit instead, and the shadow print CSS
      // trims the first-page spacers by the same amount (.sheet.wk-print
      // rules). Horizontal inset stays on the sheet's own padding in
      // every engine. Blink keeps margin: 0 (a nonzero margin there
      // re-opens the box Chrome draws its header furniture in). One cost,
      // learned in testing: Safari's own date/URL headers are a USER
      // dialog setting ("Print headers and footers") that renders in the
      // margin area when room exists — margin: 0 only suppressed it by
      // leaving no room, and no CSS controls it. The export dialog's
      // Safari guide teaches turning the setting off for flowing
      // documents. Explicitly paginated and fixed-size documents keep
      // margin: 0 everywhere: their pages ARE the sheet.
      const wkFlowing = WK_PRINT && !paginatedNow && !this._trueSizePx() && !this._contentFit();
      const marginDescriptor = wkFlowing ? 'margin: ' + this.pageMargin + ' 0; ' : 'margin: 0; ';
      // Shadow-internal marker (never serialized), kept in lockstep with
      // the @page decision above: the print CSS trims the first-page
      // spacers ONLY while @page actually carries the margins — a
      // true-size or scaled-fit sheet keeps margin: 0 and must keep its
      // spacers too. Re-synced here so attribute changes and pagination
      // flips move both together.
      if (this._sheet) this._sheet.classList.toggle('wk-print', wkFlowing);
      tag.textContent = '@page { ' + sizeDescriptor + marginDescriptor + '} ' + '@media print { html, body { margin: 0 !important; padding: 0 !important; background: none !important; height: auto !important; overflow: visible !important; } ' + 'h1,h2,h3,h4,h5,h6 { break-after: avoid; } ' + 'figure,pre,blockquote,img,svg,tr { break-inside: avoid; } ' + 'p,li { orphans: 3; widows: 3; } ' + '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; ' + 'backdrop-filter: none !important; -webkit-backdrop-filter: none !important; } ' + '*, *::before, *::after { animation-delay: -99s !important; animation-duration: .001s !important; ' + 'animation-iteration-count: 1 !important; animation-fill-mode: both !important; ' + 'animation-play-state: running !important; transition-duration: 0s !important; } }';
    }

    /** Typographic defaults for document text: balance headings, avoid
     *  widowed/orphaned words in body copy (browsers without text-wrap
     *  support drop the declarations). Zero-specificity via :where() so
     *  any text-wrap authored on those elements wins; document-level so the
     *  rules reach the slotted (light DOM) content — shadow styles can't.
     *  data-omelette-injected marks the tag for the host editor to strip
     *  at serialize, so it is never written back as authored source. */
    _ensureTextWrapDefaults() {
      if (document.getElementById('doc-page-text-wrap')) return;
      const tag = document.createElement('style');
      tag.id = 'doc-page-text-wrap';
      tag.setAttribute('data-omelette-injected', '');
      tag.textContent = ':where(h1,h2,h3,h4,h5,h6){text-wrap:balance}' + ':where(p,li,blockquote,figcaption){text-wrap:pretty}';
      document.head.appendChild(tag);
    }

    /** Declares that this document owns its print CSS. The instant-PDF
     *  export checks for the meta by NAME PRESENCE alone (content is
     *  ignored) and skips its automatic print-CSS injections, so the
     *  component's @page geometry is never overridden by a heuristic.
     *  data-omelette-injected keeps it out of serialized source. */
    _ensureOwnsPrintMeta() {
      if (document.getElementById('doc-page-owns-print')) return;
      const tag = document.createElement('meta');
      tag.id = 'doc-page-owns-print';
      tag.name = 'omelette-owns-print';
      tag.content = 'true';
      tag.setAttribute('data-omelette-injected', '');
      document.head.appendChild(tag);
    }

    /** This page's valid true-size page box (explicit width AND height)
     *  as [w, h] px ints, or null when the mode is off. */
    _trueSizePx() {
      if (!safeLen(this.getAttribute('width'), null) || !safeLen(this.getAttribute('height'), null)) return null;
      const w = Math.round(toPx(this.pageWidth));
      const h = Math.round(toPx(this.pageHeight));
      return w > 0 && h > 0 ? [w, h] : null;
    }

    /** True-size pages (explicit width AND height) also declare the page
     *  box as the preview size: the in-app preview reads
     *  meta[name="omelette-fixed-size"] (content "W,H" in px ints) and
     *  scales the sheet into view — without it an 18in poster previews at
     *  true size with scrollbars. Never overrides an author-set meta
     *  (only the component's own id is managed). The meta is page-global
     *  while doc-page instances are not, so every sync recomputes the
     *  page-wide owner — the first connected true-size doc-page — and a
     *  non-true-size sibling's sync can never delete the owner's meta.
     *  Removed when no true-size page remains (the owner's disconnect
     *  re-syncs via any survivor) or when an author-set meta exists. */
    _syncFixedSizeMeta() {
      const id = 'doc-page-fixed-size';
      const own = document.getElementById(id);
      const authored = document.querySelector('meta[name="omelette-fixed-size"]:not([data-omelette-injected])');
      // The page-wide owner, not this instance: an upgraded true-size page
      // anywhere in the document keeps the meta alive and sized.
      let box = null;
      for (const el of document.querySelectorAll('doc-page')) {
        box = typeof el._trueSizePx === 'function' ? el._trueSizePx() : null;
        if (box) break;
      }
      if (!box || authored) {
        if (own) own.remove();
        return;
      }
      const tag = own || document.createElement('meta');
      tag.id = id;
      tag.name = 'omelette-fixed-size';
      tag.content = box[0] + ',' + box[1];
      tag.setAttribute('data-omelette-injected', '');
      if (!own) document.head.appendChild(tag);
    }

    /** This page's print-sizing mode: 'fixed' when an explicit width AND
     *  height are authored (the page is the design's own size), else the
     *  default paper in the authored orientation. */
    _printSizingMode() {
      if (this._trueSizePx()) return 'fixed';
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      return landscape ? 'default-landscape' : 'default-portrait';
    }

    /** Announces the print-sizing mode to the host app:
     *  meta[name="omelette-print-sizing"] with content 'default-portrait',
     *  'default-landscape', or 'fixed' (fixed pages also carry the
     *  omelette-fixed-size meta with the page box in px). The export path
     *  probes it to decide what true paper size to inject at print time —
     *  in the default modes the component emits no paper size of its own.
     *  Same page-global ownership rules as the fixed-size meta above:
     *  first connected doc-page owns it, an authored meta is never
     *  overridden, removed when no doc-page remains. */
    _syncPrintSizingMeta() {
      const id = 'doc-page-print-sizing';
      const own = document.getElementById(id);
      const authored = document.querySelector('meta[name="omelette-print-sizing"]:not([data-omelette-injected])');
      // A fixed page wins outright (mirroring the fixed-size loop above,
      // so the two metas can never contradict each other in a mixed
      // multi-page document); otherwise the first page's mode holds.
      let mode = null;
      for (const el of document.querySelectorAll('doc-page')) {
        if (typeof el._printSizingMode !== 'function') continue;
        const m = el._printSizingMode();
        if (m === 'fixed') {
          mode = m;
          break;
        }
        if (mode === null) mode = m;
      }
      if (!mode || authored) {
        if (own) own.remove();
        return;
      }
      // A deck-stage that connected first injected its own meta and
      // defers to any existing one — take it over, or the document ends
      // up with two conflicting injected metas (a doc-page page is the
      // document; the deck re-ensures its meta if every doc-page leaves).
      const deckMeta = document.getElementById('deck-stage-print-sizing');
      if (deckMeta) deckMeta.remove();
      const tag = own || document.createElement('meta');
      tag.id = id;
      tag.name = 'omelette-print-sizing';
      tag.content = mode;
      tag.setAttribute('data-omelette-injected', '');
      if (!own) document.head.appendChild(tag);
    }
    _scheduleMeasure() {
      if (this._raf) return;
      this._raf = requestAnimationFrame(() => {
        this._raf = null;
        this._measure();
      });
    }

    /** Slot heights feed the print spacers (--doc-hdr-h / --doc-ftr-h), so
     *  they re-measure on content mutation, resize, and font load. The
     *  same pass detects explicit pagination (direct .page children) and
     *  toggles the sheet between the flowing-document card and the
     *  page-per-card stack — content edits can add or remove pages at any
     *  time, so this tracks the same mutations the measurement does. */
    _measure() {
      const hdr = this.querySelector(':scope > [slot="header"]');
      const ftr = this.querySelector(':scope > [slot="footer"]');
      const wasPaginated = this._sheet.classList.contains('paginated');
      this._sheet.classList.toggle('paginated', this.querySelector(':scope > .page') !== null);
      // The WebKit @page margin is flowing-only, so a pagination flip
      // must re-emit the rule (content edits can add or remove .page
      // sections at any time).
      if (this._sheet.classList.contains('paginated') !== wasPaginated) {
        this._syncPrintPageRule();
      }
      this._syncSize(hdr ? hdr.offsetHeight : 0, ftr ? ftr.offsetHeight : 0);
    }
  }
  if (!customElements.get('doc-page')) {
    customElements.define('doc-page', DocPage);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/duet_massage/doc-page.js", error: String((e && e.message) || e) }); }

// ui_kits/spa_site/About.jsx
try { (() => {
const {
  SectionTitle,
  Button,
  IconCircle,
  PhotoTile
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
function About({
  onBook
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "about",
    style: {
      padding: '120px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 30px',
      display: 'grid',
      gridTemplateColumns: '1fr 260px',
      gap: 60,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 28,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    align: "left",
    title: "\u041E \u0441\u0430\u043B\u043E\u043D\u0435",
    divider: false
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: 640,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--primary-90)'
    }
  }, "\u041C\u044B \u043E\u0442\u043A\u0440\u044B\u043B\u0438\u0441\u044C \u0432 2014 \u0433\u043E\u0434\u0443 \u0438 \u0441 \u0442\u0435\u0445 \u043F\u043E\u0440 \u0434\u0435\u0440\u0436\u0438\u043C \u043E\u0434\u043D\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u043E: \u043E\u0434\u0438\u043D \u0433\u043E\u0441\u0442\u044C \u0432 \u0447\u0430\u0441 \u043D\u0430 \u043E\u0434\u043D\u043E\u0433\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0430. \u0412\u043E\u0441\u0435\u043C\u044C \u043C\u0430\u0441\u0442\u0435\u0440\u043E\u0432 \u0441 \u043C\u0435\u0434\u0438\u0446\u0438\u043D\u0441\u043A\u0438\u043C \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043D\u0438\u0435\u043C, \u0441\u0432\u043E\u0438 \u043C\u0430\u0441\u043B\u0430 \u0438 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0431\u0435\u0441\u0435\u0434\u0430 \u043F\u0435\u0440\u0435\u0434 \u043F\u0435\u0440\u0432\u044B\u043C \u0441\u0435\u0430\u043D\u0441\u043E\u043C."), /*#__PURE__*/React.createElement(Button, {
    onClick: onBook
  }, "\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u0441\u0435\u0430\u043D\u0441")), /*#__PURE__*/React.createElement(IconCircle, {
    size: 202,
    style: {
      justifySelf: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 34,
      textTransform: 'uppercase',
      color: 'var(--accent-gold)',
      textAlign: 'center',
      lineHeight: 1.1
    }
  }, "SPA"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      overflowX: 'auto',
      padding: '60px 30px 0'
    }
  }, Array.from({
    length: 8
  }).map((_, i) => /*#__PURE__*/React.createElement(PhotoTile, {
    key: i,
    width: 261,
    height: 288,
    style: {
      flexShrink: 0
    }
  }))));
}
Object.assign(window, {
  About
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/spa_site/About.jsx", error: String((e && e.message) || e) }); }

// ui_kits/spa_site/BookingModal.jsx
try { (() => {
const {
  Input,
  Checkbox,
  Button,
  TextLink,
  Icon
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
const {
  useState
} = React;
function BookingModal({
  open,
  onClose
}) {
  const [ok, setOk] = useState(false);
  const [sent, setSent] = useState(false);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 60,
      background: 'var(--base-90)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: 520,
      maxWidth: '100%',
      padding: 40,
      borderRadius: 'var(--radius-lg)',
      background: 'var(--bg-base)',
      boxShadow: 'var(--ring-1-gold-strong)',
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 43,
      lineHeight: '50px',
      textTransform: 'uppercase',
      color: 'var(--text-white)'
    }
  }, "\u0417\u0430\u043F\u0438\u0441\u044C"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      color: 'var(--text-secondary)',
      padding: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 22,
    color: "var(--text-secondary)"
  }))), sent ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--primary-90)'
    }
  }, "\u0421\u043F\u0430\u0441\u0438\u0431\u043E. \u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u043F\u043E\u0437\u0432\u043E\u043D\u0438\u0442 \u0432 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 15 \u043C\u0438\u043D\u0443\u0442 \u0438 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442 \u0432\u0440\u0435\u043C\u044F."), /*#__PURE__*/React.createElement(Button, {
    onClick: onClose
  }, "\u0425\u043E\u0440\u043E\u0448\u043E")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh-body-m)',
      color: 'var(--text-secondary)'
    }
  }, "\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0438\u043C\u044F \u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u2014 \u043F\u043E\u0434\u0431\u0435\u0440\u0451\u043C \u043C\u0430\u0441\u0442\u0435\u0440\u0430 \u0438 \u0443\u0434\u043E\u0431\u043D\u043E\u0435 \u0432\u0440\u0435\u043C\u044F."), /*#__PURE__*/React.createElement(Input, {
    placeholder: "\u0412\u0430\u0448\u0435 \u0438\u043C\u044F"
  }), /*#__PURE__*/React.createElement(Input, {
    placeholder: "+7 (___) ___-__-__"
  }), /*#__PURE__*/React.createElement(Input, {
    as: "textarea",
    rows: 2,
    placeholder: "\u041F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0430 \u0438\u043B\u0438 \u043F\u043E\u0436\u0435\u043B\u0430\u043D\u0438\u044F"
  }), /*#__PURE__*/React.createElement(Checkbox, {
    checked: ok,
    onChange: e => setOk(e.target.checked)
  }, "\u0421\u043E\u0433\u043B\u0430\u0441\u0435\u043D \u0441 \u043F\u043E\u043B\u0438\u0442\u0438\u043A\u043E\u0439 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(Button, {
    disabled: !ok,
    onClick: () => setSent(true),
    style: {
      width: 242
    }
  }, "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C"), /*#__PURE__*/React.createElement(TextLink, {
    size: 15,
    arrow: false,
    href: "tel:+74950000000"
  }, "+7 (495) 000-00-00")))));
}
Object.assign(window, {
  BookingModal
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/spa_site/BookingModal.jsx", error: String((e && e.message) || e) }); }

// ui_kits/spa_site/Contacts.jsx
try { (() => {
const {
  SectionTitle,
  Icon,
  TextLink,
  Input,
  Checkbox,
  Button
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
const {
  useState
} = React;
function Contacts() {
  const [ok, setOk] = useState(false);
  const [sent, setSent] = useState(false);
  return /*#__PURE__*/React.createElement("section", {
    id: "contacts",
    style: {
      padding: '120px 30px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 50
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    title: "\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B",
    kicker: "\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u043E \u0441 10:00 \u0434\u043E 22:00"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 60,
      width: '100%',
      maxWidth: 'var(--measure-wide)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "tel:+74950000000",
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-phone-lg)',
      lineHeight: 'var(--lh-phone-lg)',
      color: 'var(--accent-gold)',
      textDecoration: 'none'
    }
  }, "+7 (495) 000-00-00"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 14,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--primary-90)'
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
  })), "\u041C\u043E\u0441\u043A\u0432\u0430, \u0443\u043B. \u041F\u0440\u0435\u0447\u0438\u0441\u0442\u0435\u043D\u043A\u0430, 12", /*#__PURE__*/React.createElement("br", null), "\u0432\u0445\u043E\u0434 \u0441\u043E \u0434\u0432\u043E\u0440\u0430, 2 \u044D\u0442\u0430\u0436"), /*#__PURE__*/React.createElement(TextLink, {
    href: "#"
  }, "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u0440\u0442\u0443"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      height: 200,
      borderRadius: 'var(--radius-xl)',
      background: 'linear-gradient(150deg,#2b241e,#1C1815)',
      boxShadow: 'var(--ring-1-gold)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-caption)',
      textTransform: 'uppercase',
      fontWeight: 300,
      color: 'var(--gold-40)'
    }
  }, "\u043A\u0430\u0440\u0442\u0430")), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      borderRadius: 'var(--radius-md)',
      background: 'var(--cream-10)',
      boxShadow: 'var(--ring-1-gold)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--text-primary)'
    }
  }, "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430. \u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u043F\u043E\u0437\u0432\u043E\u043D\u0438\u0442 \u0432 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 15 \u043C\u0438\u043D\u0443\u0442.") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Input, {
    placeholder: "\u0412\u0430\u0448\u0435 \u0438\u043C\u044F",
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    placeholder: "+7 (___) ___-__-__",
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    as: "textarea",
    rows: 3,
    placeholder: "\u0427\u0442\u043E \u0432\u0430\u0441 \u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0438\u0442?"
  }), /*#__PURE__*/React.createElement(Checkbox, {
    checked: ok,
    onChange: e => setOk(e.target.checked)
  }, "\u0421\u043E\u0433\u043B\u0430\u0441\u0435\u043D \u0441 \u043F\u043E\u043B\u0438\u0442\u0438\u043A\u043E\u0439 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445"), /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    disabled: !ok,
    style: {
      width: 242
    }
  }, "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C"))))));
}
Object.assign(window, {
  Contacts
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/spa_site/Contacts.jsx", error: String((e && e.message) || e) }); }

// ui_kits/spa_site/Faq.jsx
try { (() => {
const {
  SectionTitle,
  Accordion,
  TextLink
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
const ITEMS = [{
  q: 'Как записаться на сеанс?',
  a: 'Оставьте заявку на сайте или позвоните — администратор подтвердит визит в течение 15 минут.'
}, {
  q: 'Нужна ли подготовка перед массажем?',
  a: 'Достаточно прийти за 10 минут до сеанса и не есть плотно за час.'
}, {
  q: 'Можно ли перенести визит?',
  a: 'Да, до 12 часов до начала — без потери сеанса в абонементе.'
}, {
  q: 'Есть ли противопоказания?',
  a: 'Острые воспаления, температура, обострение хронических заболеваний. Перед первым сеансом мастер задаст несколько вопросов.'
}];
function Faq({
  onAsk
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "faq",
    style: {
      padding: '120px 30px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--measure)',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    title: "\u0412\u043E\u043F\u0440\u043E\u0441\u044B",
    kicker: "\u041A\u043E\u0440\u043E\u0442\u043A\u043E \u043E \u0433\u043B\u0430\u0432\u043D\u043E\u043C"
  }), /*#__PURE__*/React.createElement(Accordion, {
    defaultOpen: 0,
    items: ITEMS
  }), /*#__PURE__*/React.createElement(TextLink, {
    onClick: e => {
      e.preventDefault();
      onAsk();
    }
  }, "\u0417\u0430\u0434\u0430\u0442\u044C \u0432\u043E\u043F\u0440\u043E\u0441")));
}
Object.assign(window, {
  Faq
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/spa_site/Faq.jsx", error: String((e && e.message) || e) }); }

// ui_kits/spa_site/Hero.jsx
try { (() => {
const {
  CircleCTA,
  TextLink,
  Icon
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
function Hero({
  onBook,
  onNav
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "top",
    style: {
      position: 'relative',
      minHeight: 960,
      display: 'flex',
      alignItems: 'flex-end',
      overflow: 'hidden',
      background: 'linear-gradient(150deg,#4a3a2c 0%,#2b241e 45%,#1C1815 100%)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--black-20)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(rgba(28,24,21,0) 45%, var(--bg-base) 100%)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 300,
      right: 120,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-caption)',
      textTransform: 'uppercase',
      fontWeight: 300,
      color: 'var(--gold-40)'
    }
  }, "\u0444\u043E\u0442\u043E \xB7 \u0441\u0432\u0435\u0447\u0438, \u043F\u043E\u043B\u043E\u0442\u0435\u043D\u0446\u0430, \u0442\u0451\u043F\u043B\u044B\u0439 \u0441\u0432\u0435\u0442"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '100%',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 30px 90px',
      display: 'grid',
      gridTemplateColumns: '1.1fr .8fr',
      gap: 60,
      alignItems: 'end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-hero)',
      lineHeight: 'var(--lh-hero)',
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--text-primary)'
    }
  }, "\u0422\u0438\u0448\u0438\u043D\u0430", /*#__PURE__*/React.createElement("br", null), "\u0438 \u0442\u0451\u043F\u043B\u044B\u0435 \u0440\u0443\u043A\u0438"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-kicker)',
      lineHeight: 'var(--lh-kicker)',
      fontWeight: 'var(--fw-light)',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, "\u0421\u0430\u043B\u043E\u043D \u043C\u0430\u0441\u0441\u0430\u0436\u0430 \u0432 \u0446\u0435\u043D\u0442\u0440\u0435 \u0433\u043E\u0440\u043E\u0434\u0430"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement(CircleCTA, {
    onClick: onBook
  }, "\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--primary-90)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 20,
    color: "var(--accent-gold)"
  }), " \u0443\u043B. \u041F\u0440\u0435\u0447\u0438\u0441\u0442\u0435\u043D\u043A\u0430, 12"), /*#__PURE__*/React.createElement(TextLink, {
    onClick: e => {
      e.preventDefault();
      onNav('contacts');
    }
  }, "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u0440\u0442\u0443")))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--primary-90)'
    }
  }, "\u0414\u0435\u0441\u044F\u0442\u044C \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C \u043C\u0430\u0441\u0441\u0430\u0436\u0430, \u0441\u0432\u043E\u0439 \u0447\u0430\u0439\u043D\u044B\u0439 \u0440\u0438\u0442\u0443\u0430\u043B \u0438 \u043E\u0434\u0438\u043D \u0441\u0435\u0430\u043D\u0441 \u0432 \u0447\u0430\u0441 \u2014 \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043B\u0435 \u0432\u0430\u0441 \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u0442\u043E\u0440\u043E\u043F\u0438\u043B. \u0420\u0430\u0431\u043E\u0442\u0430\u0435\u043C \u0435\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u043E \u0441 10:00 \u0434\u043E 22:00, \u0437\u0430 \u0447\u0430\u0441 \u0434\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u043C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u0433\u043E\u0441\u0442\u044F.")));
}
Object.assign(window, {
  Hero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/spa_site/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/spa_site/Reviews.jsx
try { (() => {
const {
  SectionTitle,
  IconCircle,
  PhotoTile,
  TextLink
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
const REVIEWS = [['Анна, 34 года', 'Пришла с зажатой шеей после переезда. Мастер не стал обещать чудо — просто расписал курс из пяти сеансов. После третьего я перестала просыпаться ночью.'], ['Дмитрий, 41 год', 'Беру абонемент на десять сеансов второй год. Удобно, что время закреплено и никто не звонит с переносами.']];
function Reviews() {
  return /*#__PURE__*/React.createElement("section", {
    id: "reviews",
    style: {
      padding: '120px 30px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--measure-wide)',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 50
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    title: "\u041E\u0442\u0437\u044B\u0432\u044B",
    kicker: "700+ \u043E\u0446\u0435\u043D\u043E\u043A \u043D\u0430 \u043A\u0430\u0440\u0442\u0430\u0445"
  }), /*#__PURE__*/React.createElement(IconCircle, {
    size: 202
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 110,
      lineHeight: 1,
      marginTop: 48,
      color: 'var(--accent-gold)'
    }
  }, "\u201C")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 40,
      width: '100%'
    }
  }, REVIEWS.map(([name, text], i) => /*#__PURE__*/React.createElement("div", {
    key: name,
    style: {
      display: 'grid',
      gridTemplateColumns: i % 2 ? '1fr 335px' : '335px 1fr',
      gap: 40,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      order: i % 2 ? 2 : 1
    }
  }, /*#__PURE__*/React.createElement(PhotoTile, {
    width: 335,
    height: 400,
    caption: name
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      order: i % 2 ? 1 : 2,
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-h3)',
      lineHeight: 'var(--lh-h3)',
      textTransform: 'uppercase',
      color: 'var(--cream-text-accent)'
    }
  }, name.split(',')[0]), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--text-secondary)'
    }
  }, text))))), /*#__PURE__*/React.createElement(TextLink, {
    href: "#"
  }, "\u0412\u0441\u0435 \u043E\u0442\u0437\u044B\u0432\u044B")));
}
Object.assign(window, {
  Reviews
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/spa_site/Reviews.jsx", error: String((e && e.message) || e) }); }

// ui_kits/spa_site/Services.jsx
try { (() => {
const {
  SectionTitle,
  ServiceRow
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
const SERVICES = [['Классический массаж', 'Расслабляющая работа со всем телом, среднее давление.', '60 / 90', 'от 2 500 руб.'], ['Стоун-терапия', 'Массаж горячими вулканическими камнями.', '60 / 90', 'от 3 200 руб.'], ['Ароматерапия', 'Масла подбираем под запрос: сон, тонус, спокойствие.', '60', 'от 2 900 руб.'], ['Спортивный массаж', 'Глубокая проработка после нагрузок.', '60 / 90', 'от 3 400 руб.'], ['Антицеллюлитный', 'Курсовая программа, 10 сеансов.', '45', 'от 2 200 руб.'], ['Массаж лица', 'Лимфодренаж и работа с мышцами лица.', '45', 'от 2 400 руб.'], ['Массаж для двоих', 'Два мастера, один кабинет, чайный ритуал.', '90', 'от 6 800 руб.'], ['Тайский массаж', 'На мате, без масел, с растяжкой.', '90 / 120', 'от 3 900 руб.'], ['Лимфодренажный', 'Мягкая техника при отёках и тяжести.', '60', 'от 2 700 руб.'], ['Массаж головы', 'Короткая программа перед сном.', '30', 'от 1 500 руб.']];
function Services({
  onBook
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "services"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      minHeight: 420,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(150deg,#3a2f26,#241f1b 60%,#1C1815)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--black-30)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(rgba(28,24,21,0) 55%, var(--bg-base) 100%)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 40,
      left: 40,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-caption)',
      textTransform: 'uppercase',
      fontWeight: 300,
      color: 'var(--gold-40)'
    }
  }, "\u0444\u043E\u0442\u043E \xB7 \u043A\u0430\u0431\u0438\u043D\u0435\u0442"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    size: "lg",
    title: "\u0423\u0441\u043B\u0443\u0433\u0438",
    kicker: "10 \u0432\u0438\u0434\u043E\u0432 \u043C\u0430\u0441\u0441\u0430\u0436\u0430"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '60px 30px 120px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--measure)',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, SERVICES.map(([t, d, dur, p]) => /*#__PURE__*/React.createElement(ServiceRow, {
    key: t,
    title: t,
    description: d,
    duration: dur,
    price: p,
    onCta: onBook
  })))));
}
Object.assign(window, {
  Services
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/spa_site/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/spa_site/SiteFooter.jsx
try { (() => {
const {
  Button,
  IconButton,
  Icon,
  Divider
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
function SiteFooter({
  onBook
}) {
  const nav = [['Услуги', 'services'], ['Абонементы', 'subs'], ['О нас', 'about'], ['Отзывы', 'reviews'], ['Вопросы', 'faq']];
  return /*#__PURE__*/React.createElement("footer", {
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
    style: {
      position: 'relative',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '80px 30px',
      display: 'grid',
      gridTemplateColumns: '1fr 340px 200px',
      gap: 60
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--text-primary)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "mailto:hello@example.ru",
    style: {
      color: 'var(--accent-gold)',
      textDecoration: 'none'
    }
  }, "hello@example.ru"), /*#__PURE__*/React.createElement("span", null, "\u041C\u043E\u0441\u043A\u0432\u0430, \u0443\u043B. \u041F\u0440\u0435\u0447\u0438\u0441\u0442\u0435\u043D\u043A\u0430, 12"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-secondary)'
    }
  }, "\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u043E 10:00 \u2014 22:00"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 8
    }
  }, ['send', 'message-circle', 'instagram', 'youtube'].map(n => /*#__PURE__*/React.createElement(IconButton, {
    key: n,
    label: n,
    href: "#"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: n,
    size: 18,
    color: "var(--icon-header)"
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      borderRadius: 'var(--radius-xl)',
      background: 'var(--cream-10)',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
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
  }, "Happy hours", /*#__PURE__*/React.createElement("br", null), "\u0441 10:00 \u0434\u043E 13:00"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh-body-m)',
      color: 'var(--text-secondary)'
    }
  }, "\u0421\u043A\u0438\u0434\u043A\u0430 15% \u043D\u0430 \u0432\u0441\u0435 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B \u0432 \u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0447\u0430\u0441\u044B \u043F\u043E \u0431\u0443\u0434\u043D\u044F\u043C."), /*#__PURE__*/React.createElement(Button, {
    size: "s",
    onClick: onBook
  }, "\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, nav.map(([label, id]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: '#' + id,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-m)',
      lineHeight: 'var(--lh-body-m)',
      color: 'rgba(255,255,255,.8)',
      textDecoration: 'none'
    }
  }, label)))), /*#__PURE__*/React.createElement(Divider, {
    width: "100%"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'var(--bg-deepest)',
      height: 80,
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      width: '100%',
      margin: '0 auto',
      padding: '0 30px',
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-s)',
      lineHeight: '28px',
      color: 'var(--text-primary)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2014\u20142026 \u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0441\u0430\u043B\u043E\u043D\u0430"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--text-primary)',
      textDecoration: 'none'
    }
  }, "\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438"))));
}
Object.assign(window, {
  SiteFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/spa_site/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/spa_site/SiteHeader.jsx
try { (() => {
const {
  Button,
  IconButton,
  Icon
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
function SiteHeader({
  onBook,
  onNav
}) {
  const nav = [['Услуги', 'services'], ['Абонементы', 'subs'], ['О нас', 'about'], ['Отзывы', 'reviews'], ['Вопросы', 'faq'], ['Контакты', 'contacts']];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 20,
      height: 'var(--header-h)',
      display: 'flex',
      alignItems: 'center',
      gap: 40,
      padding: '0 30px'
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
      gap: 14,
      textDecoration: 'none',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 60,
      height: 60,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--gold-10)',
      boxShadow: 'var(--ring-1-gold-strong)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-display)',
      fontSize: 24,
      color: 'var(--accent-gold)'
    }
  }, "SPA"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 24,
      lineHeight: '28px',
      textTransform: 'uppercase',
      color: 'var(--text-primary)'
    }
  }, "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435", /*#__PURE__*/React.createElement("br", null), "\u0441\u0430\u043B\u043E\u043D\u0430")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      marginRight: 'auto'
    }
  }, nav.map(([label, id]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: '#' + id,
    onClick: e => {
      e.preventDefault();
      onNav(id);
    },
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-nav)',
      lineHeight: 'var(--lh-nav)',
      fontWeight: 'var(--fw-medium)',
      color: 'var(--text-primary)',
      textDecoration: 'none'
    }
  }, label))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, ['send', 'message-circle', 'instagram', 'youtube'].map(n => /*#__PURE__*/React.createElement(IconButton, {
    key: n,
    label: n,
    href: "#"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: n,
    size: 18,
    color: "var(--icon-header)"
  })))), /*#__PURE__*/React.createElement("a", {
    href: "tel:+74950000000",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-phone)',
      lineHeight: 'var(--lh-phone)',
      fontWeight: 'var(--fw-semibold)',
      color: '#fff',
      textDecoration: 'none',
      whiteSpace: 'nowrap'
    }
  }, "+7 (495) 000-00-00 ", /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontSize: 12,
      color: 'var(--accent-gold)'
    }
  }, "\u25BE")), /*#__PURE__*/React.createElement(Button, {
    size: "s",
    onClick: onBook
  }, "\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F"));
}
Object.assign(window, {
  SiteHeader
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/spa_site/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/spa_site/Subscriptions.jsx
try { (() => {
const {
  SectionTitle,
  PriceCard
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
const PLANS = [['Абонемент 3', 'от 6 900 руб.', ['3 сеанса по 60 минут', 'Действует 2 месяца']], ['Абонемент 5', 'от 11 000 руб.', ['5 сеансов по 60 минут', 'Действует 3 месяца', 'Чайный ритуал в подарок']], ['Абонемент 10', 'от 20 500 руб.', ['10 сеансов по 60 минут', 'Действует 6 месяцев', 'Перенос без ограничений']], ['Курс спины', 'от 14 800 руб.', ['5 сеансов по 90 минут', 'Диагностика перед курсом']], ['Курс лица', 'от 9 600 руб.', ['4 сеанса по 45 минут', 'Домашний уход в подарок']], ['Сертификат', 'на любую сумму', ['Печатный или электронный', 'Действует 12 месяцев']]];
function Subscriptions({
  onBook
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "subs",
    style: {
      padding: '120px 30px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement(SectionTitle, {
    title: "\u0410\u0431\u043E\u043D\u0435\u043C\u0435\u043D\u0442\u044B",
    kicker: "\u0414\u0435\u0448\u0435\u0432\u043B\u0435, \u0447\u0435\u043C \u043F\u043E\u0448\u0442\u0443\u0447\u043D\u043E"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: 'var(--measure)',
      textAlign: 'center',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-l)',
      lineHeight: 'var(--lh-body-l)',
      color: 'var(--primary-90)'
    }
  }, "\u0410\u0431\u043E\u043D\u0435\u043C\u0435\u043D\u0442 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u044F\u0435\u0442 \u0437\u0430 \u0432\u0430\u043C\u0438 \u043C\u0430\u0441\u0442\u0435\u0440\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F. \u0421\u0435\u0430\u043D\u0441\u044B \u043C\u043E\u0436\u043D\u043E \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0442\u044C, \u0430 \u043E\u0441\u0442\u0430\u0442\u043E\u043A \u2014 \u043F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0431\u043B\u0438\u0437\u043A\u043E\u043C\u0443 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0443."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      overflowX: 'auto',
      width: '100%',
      paddingBottom: 8
    }
  }, PLANS.map(([label, price, features]) => /*#__PURE__*/React.createElement(PriceCard, {
    key: label,
    label: label,
    price: price,
    features: features,
    cta: "\u041A\u0443\u043F\u0438\u0442\u044C",
    onCta: onBook,
    style: {
      flexShrink: 0
    }
  })))));
}
Object.assign(window, {
  Subscriptions
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/spa_site/Subscriptions.jsx", error: String((e && e.message) || e) }); }

// ui_kits/spa_site/Welcome.jsx
try { (() => {
const {
  SectionTitle,
  Icon,
  Divider
} = window.DarkWarmLuxurySpaDesignSystem_73fc37;
function Welcome() {
  const cols = [['star', 'Рейтинг 5,0', 'Более 700 отзывов на картах и в социальных сетях.'], ['flame', 'Атмосфера', 'Свечи, тёплый свет, чай и полная тишина в кабинетах.'], ['calendar-check', 'Простая запись', 'Подтверждаем визит за 15 минут, переносим без вопросов.']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '140px 30px 90px'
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
    title: "\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C",
    kicker: "\u0421\u0430\u043B\u043E\u043D \u043C\u0430\u0441\u0441\u0430\u0436\u0430 \u0438 spa"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 40,
      width: '100%'
    }
  }, cols.map(([icon, title, text]) => /*#__PURE__*/React.createElement("div", {
    key: title,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 32,
    color: "var(--accent-gold)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-h3)',
      lineHeight: 'var(--lh-h3)',
      textTransform: 'uppercase',
      color: 'var(--text-white)'
    }
  }, title), /*#__PURE__*/React.createElement(Divider, {
    width: "100%"
  }), /*#__PURE__*/React.createElement("p", {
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
  Welcome
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/spa_site/Welcome.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.CircleCTA = __ds_scope.CircleCTA;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.TextLink = __ds_scope.TextLink;

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Divider = __ds_scope.Divider;

__ds_ns.SectionTitle = __ds_scope.SectionTitle;

__ds_ns.IconCircle = __ds_scope.IconCircle;

__ds_ns.PhotoTile = __ds_scope.PhotoTile;

__ds_ns.PriceCard = __ds_scope.PriceCard;

__ds_ns.ServiceRow = __ds_scope.ServiceRow;

})();
