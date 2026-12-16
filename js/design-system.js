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
