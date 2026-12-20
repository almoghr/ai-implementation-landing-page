#!/usr/bin/env python3
"""Landing Page Scaffolder — Generate landing pages as HTML or Vite + React TSX from config.

Creates production-ready landing pages with hero sections, features,
testimonials, pricing, CTAs, and responsive design.

Usage:
    python landing_page_scaffolder.py config.json --format html --lang en --output page.html
    python landing_page_scaffolder.py config.json --format tsx --lang he --output LandingPage.tsx
    python landing_page_scaffolder.py config.json --format json
"""

import argparse
import re
import json
import sys
from typing import Dict, List, Any, Optional
from datetime import datetime
import html as html_module
from pathlib import Path
from urllib.parse import urlsplit


def safe_user_path(path_value, base_dir="."):
    """Resolve a CLI path under the current workspace."""
    if base_dir != ".":
        raise ValueError("Custom base directories are not supported for CLI paths")
    base_path = Path.cwd().resolve()
    resolved_path = Path(path_value).expanduser().resolve()
    try:
        resolved_path.relative_to(base_path)
    except ValueError as exc:
        raise ValueError(f"Path escapes allowed directory: {path_value}") from exc
    return resolved_path


def escape(text: str) -> str:
    """HTML-escape text."""
    return html_module.escape(str(text))


def tsx_string(value: object) -> str:
    """Encode config-derived text as a JavaScript string literal (preserving UTF-8 for Hebrew)."""
    encoded = json.dumps(str(value), ensure_ascii=False)
    return encoded.replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")


def tsx_value(value: object) -> str:
    """Encode config-derived text as an inert JSX expression."""
    return "{" + tsx_string(value) + "}"


def safe_href(value: object) -> str:
    raw = str(value).strip()
    if not raw or any(ord(c) < 32 or ord(c) == 127 for c in raw):
        return "#"
    try:
        scheme = urlsplit(raw).scheme.lower()
    except ValueError:
        return "#"
    return raw if not scheme or scheme in {"http", "https", "mailto", "tel"} else "#"


def html_href(value: object) -> str:
    return escape(safe_href(value))


def tsx_href(value: object) -> str:
    return tsx_value(safe_href(value))


# ---------------------------------------------------------------------------
# Locale defaults (English LTR & Hebrew RTL)
# ---------------------------------------------------------------------------

LOCALES: Dict[str, Dict[str, str]] = {
    "en": {
        "lang": "en",
        "dir": "ltr",
        "og_locale": "en_US",
        "font": "Inter, system-ui, -apple-system, sans-serif",
        "currency": "$",
        "period": "/mo",
        "page_title": "Landing Page",
        "brand": "Brand",
        "company": "Company",
        "nav_cta": "Get Started",
        "hero_headline": "Your Headline Here",
        "learn_more": "Learn More",
        "features_title": "Features",
        "testimonials_title": "What Our Customers Say",
        "pricing_title": "Pricing",
        "featured_badge": "Featured plan",
        "custom_price": "Custom",
        "choose_plan": "Choose Plan",
        "cta_headline": "Ready to get started?",
        "cta_button": "Start Free Trial",
        "footer_rights": "All rights reserved.",
    },
    "he": {
        "lang": "he",
        "dir": "rtl",
        "og_locale": "he_IL",
        "font": "Heebo, Assistant, system-ui, -apple-system, sans-serif",
        "currency": "₪",
        "period": "/חודש",
        "page_title": "דף נחיתה",
        "brand": "מותג",
        "company": "החברה",
        "nav_cta": "בואו נתחיל",
        "hero_headline": "הכותרת הראשית שלכם כאן",
        "learn_more": "למידע נוסף",
        "features_title": "יכולות ויתרונות",
        "testimonials_title": "מה הלקוחות שלנו אומרים",
        "pricing_title": "מסלולים ותמחור",
        "featured_badge": "המסלול המומלץ",
        "custom_price": "בהתאמה אישית",
        "choose_plan": "בחרו מסלול",
        "cta_headline": "מוכנים להתחיל?",
        "cta_button": "התחילו תקופת ניסיון בחינם",
        "footer_rights": "כל הזכויות שמורות.",
    },
}


def get_locale(config: Dict[str, Any], lang_override: Optional[str] = None) -> Dict[str, str]:
    """Resolve locale config from CLI override or page config JSON."""
    raw = lang_override or config.get("language") or config.get("lang") or "en"
    lang = str(raw).strip().lower()
    if lang not in LOCALES:
        raise ValueError(f"Unsupported language '{raw}'. Supported values: {', '.join(LOCALES)}")
    return LOCALES[lang]


# ---------------------------------------------------------------------------
# Tailwind style mappings for TSX output
# ---------------------------------------------------------------------------

DESIGN_STYLES = {
    "dark-saas": {
        "bg": "bg-gray-950", "text": "text-white",
        "accent": "violet", "card_bg": "bg-gray-900 border border-gray-800",
        "btn": "bg-violet-600 hover:bg-violet-500 text-white",
        "btn_secondary": "border border-gray-700 text-gray-300 hover:bg-gray-800",
        "section_alt": "bg-gray-900/50", "muted": "text-gray-400",
        "border": "border-gray-800",
    },
    "clean-minimal": {
        "bg": "bg-white", "text": "text-gray-900",
        "accent": "blue", "card_bg": "bg-gray-50 border border-gray-200 rounded-2xl",
        "btn": "bg-blue-600 hover:bg-blue-700 text-white",
        "btn_secondary": "border border-gray-300 text-gray-700 hover:bg-gray-50",
        "section_alt": "bg-gray-50", "muted": "text-gray-500",
        "border": "border-gray-200",
    },
    "bold-startup": {
        "bg": "bg-white", "text": "text-gray-900",
        "accent": "orange", "card_bg": "shadow-xl rounded-3xl bg-white",
        "btn": "bg-orange-500 hover:bg-orange-600 text-white",
        "btn_secondary": "border-2 border-orange-500 text-orange-600 hover:bg-orange-50",
        "section_alt": "bg-orange-50/30", "muted": "text-gray-500",
        "border": "border-gray-200",
    },
    "enterprise": {
        "bg": "bg-slate-50", "text": "text-slate-900",
        "accent": "slate", "card_bg": "bg-white border border-slate-200 shadow-sm",
        "btn": "bg-slate-900 hover:bg-slate-800 text-white",
        "btn_secondary": "border border-slate-300 text-slate-700 hover:bg-slate-100",
        "section_alt": "bg-white", "muted": "text-slate-500",
        "border": "border-slate-200",
    },
}


# ---------------------------------------------------------------------------
# TSX generators
# ---------------------------------------------------------------------------

def tsx_nav(config: Dict[str, Any], style: Dict[str, str], loc: Dict[str, str]) -> str:
    brand = config.get("brand", loc["brand"])
    nav_links = config.get("nav_links", [])
    cta = config.get("nav_cta", {"text": loc["nav_cta"], "url": "#"})
    links_jsx = "\n          ".join(
        f'<a href={tsx_href(l.get("url", "#"))} className="{style["muted"]} hover:{style["text"]} font-medium transition-colors">{tsx_value(l.get("text", ""))}</a>'
        for l in nav_links
    )
    return f'''function Navbar() {{
  return (
    <nav className="sticky top-0 z-50 {style["bg"]} border-b {style["border"]} backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="text-xl font-bold {style["text"]}">{tsx_value(brand)}</a>
        <div className="hidden items-center gap-8 md:flex">
          {links_jsx}
          <a href={tsx_href(cta.get("url", "#"))} className="rounded-lg {style["btn"]} px-5 py-2.5 text-sm font-semibold transition-colors">
            {tsx_value(cta.get("text", loc["nav_cta"]))}
          </a>
        </div>
      </div>
    </nav>
  );
}}'''


def tsx_hero(hero: Dict[str, Any], style: Dict[str, str], loc: Dict[str, str]) -> str:
    h1 = hero.get("headline", loc["hero_headline"])
    sub = hero.get("subheadline", "")
    primary_cta = hero.get("primary_cta", {"text": loc["nav_cta"], "url": "#"})
    secondary_cta = hero.get("secondary_cta", None)
    secondary_jsx = ""
    if secondary_cta:
        secondary_jsx = f'''
          <a href={tsx_href(secondary_cta.get("url", "#"))} className="rounded-lg {style["btn_secondary"]} px-8 py-3 text-lg font-semibold transition-colors">
            {tsx_value(secondary_cta.get("text", loc["learn_more"]))}
          </a>'''
    return f'''function Hero() {{
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 py-24 text-center {style["bg"]}">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-5xl font-bold ltr:tracking-tight rtl:tracking-normal {style["text"]} md:text-7xl">
          {tsx_value(h1)}
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-xl {style["muted"]}">
          {tsx_value(sub)}
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a href={tsx_href(primary_cta.get("url", "#"))} className="rounded-lg {style["btn"]} px-8 py-3 text-lg font-semibold transition-colors">
            {tsx_value(primary_cta.get("text", loc["nav_cta"]))}
          </a>{secondary_jsx}
        </div>
      </div>
    </section>
  );
}}'''


def tsx_features(features: Dict[str, Any], style: Dict[str, str], loc: Dict[str, str]) -> str:
    title = features.get("title", loc["features_title"])
    subtitle = features.get("subtitle", "")
    items = features.get("items", [])
    cards_jsx = "\n        ".join(
        f'''<div className="{style["card_bg"]} rounded-xl p-8">
          <div className="mb-4 text-3xl">{tsx_value(f.get("icon", ""))}</div>
          <h3 className="mb-3 text-xl font-semibold {style["text"]}">{tsx_value(f.get("title", ""))}</h3>
          <p className="{style["muted"]}">{tsx_value(f.get("description", ""))}</p>
        </div>'''
        for f in items
    )
    return f'''function Features() {{
  return (
    <section className="{style["section_alt"]} px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-4 text-center text-4xl font-bold {style["text"]}">{tsx_value(title)}</h2>
        <p className="mx-auto mb-16 max-w-2xl text-center text-lg {style["muted"]}">{tsx_value(subtitle)}</p>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {cards_jsx}
        </div>
      </div>
    </section>
  );
}}'''


def tsx_testimonials(testimonials: Dict[str, Any], style: Dict[str, str], loc: Dict[str, str]) -> str:
    title = testimonials.get("title", loc["testimonials_title"])
    items = testimonials.get("items", [])
    if not items:
        return ""
    cards_jsx = "\n        ".join(
        f'''<div className="rounded-xl border {style["border"]} p-8">
          <p className="mb-6 text-lg italic {style["muted"]}">{tsx_value('"' + str(t.get("quote", "")) + '"')}</p>
          <div>
            <p className="font-semibold {style["text"]}">{tsx_value(t.get("name", ""))}</p>
            <p className="text-sm {style["muted"]}">{tsx_value(t.get("title", ""))}, {tsx_value(t.get("company", ""))}</p>
          </div>
        </div>'''
        for t in items
    )
    return f'''function Testimonials() {{
  return (
    <section className="px-6 py-24 {style["bg"]}">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-16 text-center text-4xl font-bold {style["text"]}">{tsx_value(title)}</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {cards_jsx}
        </div>
      </div>
    </section>
  );
}}'''


def tsx_pricing(pricing: Dict[str, Any], style: Dict[str, str], loc: Dict[str, str]) -> str:
    title = pricing.get("title", loc["pricing_title"])
    plans = pricing.get("plans", [])
    if not plans:
        return ""
    default_currency = pricing.get("currency", loc["currency"])
    default_period = pricing.get("period", loc["period"])
    featured_label = pricing.get("featured_badge", loc["featured_badge"])
    custom_label = pricing.get("custom_price_label", loc["custom_price"])
    accent = style["accent"]
    cards = []
    for p in plans:
        featured = p.get("featured", False)
        border_cls = f"border-2 border-{accent}-500 ring-4 ring-{accent}-500/20" if featured else f"border {style['border']}"
        badge = f'\n            <div className="absolute -top-3 start-1/2 ltr:-translate-x-1/2 rtl:translate-x-1/2 rounded-full bg-{accent}-600 px-4 py-1 text-xs font-semibold text-white">{tsx_value(featured_label)}</div>' if featured else ""
        price_val = p.get("price", "0")
        if price_val is None:
            price_jsx = tsx_value(custom_label)
        else:
            currency = p.get("currency", default_currency)
            period = p.get("period", default_period)
            price_jsx = f'{tsx_value(currency)}{tsx_value(price_val)}<span className="text-base font-normal {style["muted"]}">{tsx_value(period)}</span>'
        features_jsx = "\n              ".join(
            f'<li className="flex items-center gap-2 py-2"><span className="text-{accent}-500 font-bold">&#10003;</span> {tsx_value(feat)}</li>'
            for feat in p.get("features", [])
        )
        cards.append(f'''<div className="relative rounded-2xl {border_cls} {style["card_bg"]} p-8 text-center">{badge}
            <h3 className="mb-2 text-xl font-semibold {style["text"]}">{tsx_value(p.get("name", ""))}</h3>
            <div className="my-6 text-5xl font-extrabold {style["text"]}">{price_jsx}</div>
            <p className="{style["muted"]} mb-6">{tsx_value(p.get("description", ""))}</p>
            <ul className="mb-8 space-y-1 text-start {style["muted"]}">
              {features_jsx}
            </ul>
            <a href={tsx_href(p.get("cta_url", "#"))} className="block w-full rounded-lg {style["btn"]} py-3 text-center font-semibold transition-colors">
              {tsx_value(p.get("cta_text", loc["choose_plan"]))}
            </a>
          </div>''')
    cards_jsx = "\n        ".join(cards)
    return f'''function Pricing() {{
  return (
    <section className="{style["section_alt"]} px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-16 text-center text-4xl font-bold {style["text"]}">{tsx_value(title)}</h2>
        <div className="grid gap-8 lg:grid-cols-{min(len(plans), 3)}">
        {cards_jsx}
        </div>
      </div>
    </section>
  );
}}'''


def tsx_cta(cta: Dict[str, Any], style: Dict[str, str], loc: Dict[str, str]) -> str:
    accent = style["accent"]
    return f'''function CTASection() {{
  return (
    <section className="bg-{accent}-600 px-6 py-24 text-center text-white">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-4 text-4xl font-bold">{tsx_value(cta.get("headline", loc["cta_headline"]))}</h2>
        <p className="mb-10 text-xl opacity-90">{tsx_value(cta.get("subheadline", ""))}</p>
        <a href={tsx_href(cta.get("url", "#"))} className="rounded-lg bg-white px-8 py-3 text-lg font-semibold text-{accent}-600 transition-colors hover:bg-gray-100">
          {tsx_value(cta.get("text", loc["cta_button"]))}
        </a>
      </div>
    </section>
  );
}}'''


def tsx_footer(config: Dict[str, Any], style: Dict[str, str], loc: Dict[str, str]) -> str:
    brand = config.get("brand", loc["company"])
    year = datetime.now().year
    footer_text = config.get("footer_text", f"{year} {brand}. {loc['footer_rights']}")
    return f'''function Footer() {{
  return (
    <footer className="border-t {style["border"]} {style["bg"]} px-6 py-10 text-center {style["muted"]}">
      <p>&copy; {tsx_value(footer_text)}</p>
    </footer>
  );
}}'''


def generate_tsx(config: Dict[str, Any], lang_override: Optional[str] = None) -> str:
    """Generate complete Vite + React TSX landing page with Tailwind CSS."""
    loc = get_locale(config, lang_override)
    requested_style = config.get("design_style", "clean-minimal")
    style_name = requested_style if requested_style in DESIGN_STYLES else "clean-minimal"
    style = DESIGN_STYLES[style_name]

    components = []
    component_names = []

    components.append(tsx_nav(config, style, loc))
    component_names.append("Navbar")

    if config.get("hero"):
        components.append(tsx_hero(config["hero"], style, loc))
        component_names.append("Hero")

    if config.get("features"):
        components.append(tsx_features(config["features"], style, loc))
        component_names.append("Features")

    if config.get("testimonials") and config["testimonials"].get("items"):
        components.append(tsx_testimonials(config["testimonials"], style, loc))
        component_names.append("Testimonials")

    if config.get("pricing") and config["pricing"].get("plans"):
        components.append(tsx_pricing(config["pricing"], style, loc))
        component_names.append("Pricing")

    if config.get("cta"):
        components.append(tsx_cta(config["cta"], style, loc))
        component_names.append("CTASection")

    components.append(tsx_footer(config, style, loc))
    component_names.append("Footer")

    title = config.get("title", loc["page_title"])
    meta_desc = config.get("meta_description", "")

    page_body = "\n      ".join(f"<{name} />" for name in component_names)
    all_components = "\n\n".join(components)

    return f'''// Generated by Landing Page Scaffolder — {datetime.now().strftime("%Y-%m-%d")}
// Stack: Vite + React + TypeScript, Tailwind CSS
// Design style: {style_name} | Language: {loc["lang"]} ({loc["dir"]})

export const pageMeta = {{
  title: {tsx_string(title)},
  description: {tsx_string(meta_desc)},
  lang: {tsx_string(loc["lang"])},
  dir: {tsx_string(loc["dir"])},
  ogLocale: {tsx_string(loc["og_locale"])},
}} as const;

{all_components}

export default function LandingPage() {{
  return (
    <main lang="{loc["lang"]}" dir="{loc["dir"]}">
      {page_body}
    </main>
  );
}}
'''


# ---------------------------------------------------------------------------
# HTML generators (existing)
# ---------------------------------------------------------------------------

def generate_css(config: Dict[str, Any], loc: Dict[str, str]) -> str:
    """Generate responsive CSS from config theme."""
    theme = config.get("theme", {})
    primary = theme.get("primary_color", "#2563eb")
    secondary = theme.get("secondary_color", "#1e40af")
    bg = theme.get("background", "#ffffff")
    text_color = theme.get("text_color", "#1f2937")
    font = theme.get("font", loc["font"])

    for color in (primary, secondary, bg, text_color):
        if not re.fullmatch(r"#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?", str(color)):
            raise ValueError("Theme colors must be 3- or 6-digit hex colors")
    if not re.fullmatch(r"[A-Za-z0-9 ,_'\"-]{1,200}", str(font)):
        raise ValueError("Unsupported font-family syntax")

    featured_label_css = json.dumps(loc["featured_badge"], ensure_ascii=False)

    return f"""
    * {{ margin: 0; padding: 0; box-sizing: border-box; }}
    body {{ font-family: {font}; color: {text_color}; background: {bg}; line-height: 1.6; }}
    .container {{ max-width: 1200px; margin: 0 auto; padding: 0 24px; }}
    nav {{ padding: 16px 0; border-bottom: 1px solid #e5e7eb; position: sticky; top: 0; background: {bg}; z-index: 100; }}
    nav .container {{ display: flex; justify-content: space-between; align-items: center; }}
    .nav-logo {{ font-size: 1.5rem; font-weight: 700; color: {primary}; text-decoration: none; }}
    .nav-links {{ display: flex; gap: 24px; list-style: none; }}
    .nav-links a {{ text-decoration: none; color: {text_color}; font-weight: 500; }}
    .nav-cta {{ background: {primary}; color: white; padding: 8px 20px; border-radius: 6px; text-decoration: none; font-weight: 600; }}
    .hero {{ padding: 80px 0; text-align: center; }}
    .hero h1 {{ font-size: 3.5rem; font-weight: 800; line-height: 1.15; margin-bottom: 24px; max-width: 800px; margin-inline: auto; }}
    .hero p {{ font-size: 1.25rem; color: #6b7280; max-width: 600px; margin: 0 auto 32px; }}
    .hero-cta {{ display: inline-flex; gap: 16px; }}
    .btn-primary {{ background: {primary}; color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 1.1rem; }}
    .btn-secondary {{ background: transparent; color: {primary}; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 1.1rem; border: 2px solid {primary}; }}
    .features {{ padding: 80px 0; background: #f9fafb; }}
    .section-title {{ text-align: center; font-size: 2.5rem; font-weight: 700; margin-bottom: 16px; }}
    .section-subtitle {{ text-align: center; color: #6b7280; font-size: 1.1rem; margin-bottom: 48px; max-width: 600px; margin-inline: auto; }}
    .features-grid {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 32px; }}
    .feature-card {{ background: white; padding: 32px; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }}
    .feature-icon {{ font-size: 2rem; margin-bottom: 16px; }}
    .feature-card h3 {{ font-size: 1.25rem; margin-bottom: 12px; }}
    .feature-card p {{ color: #6b7280; }}
    .testimonials {{ padding: 80px 0; }}
    .testimonials-grid {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(min(350px, 100%), 1fr)); gap: 24px; }}
    .testimonial-card {{ padding: 32px; border: 1px solid #e5e7eb; border-radius: 12px; }}
    .testimonial-text {{ font-size: 1.1rem; font-style: italic; margin-bottom: 20px; }}
    .testimonial-author {{ display: flex; align-items: center; gap: 12px; }}
    .author-info strong {{ display: block; }}
    .author-info span {{ color: #6b7280; font-size: 0.9rem; }}
    .pricing {{ padding: 80px 0; background: #f9fafb; }}
    .pricing-grid {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; max-width: 900px; margin: 0 auto; }}
    .pricing-card {{ background: white; padding: 32px; border-radius: 12px; border: 2px solid #e5e7eb; text-align: center; }}
    .pricing-card.featured {{ border-color: {primary}; position: relative; }}
    .pricing-card.featured::before {{ content: {featured_label_css}; position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: {primary}; color: white; padding: 4px 16px; border-radius: 20px; font-size: 0.8rem; font-weight: 600; }}
    .pricing-name {{ font-size: 1.25rem; font-weight: 600; margin-bottom: 8px; }}
    .pricing-price {{ font-size: 3rem; font-weight: 800; margin: 16px 0; }}
    .pricing-price span {{ font-size: 1rem; font-weight: 400; color: #6b7280; }}
    .pricing-features {{ list-style: none; text-align: start; margin: 24px 0; }}
    .pricing-features li {{ padding: 8px 0; border-bottom: 1px solid #f3f4f6; }}
    .pricing-features li::before {{ content: "\\2713 "; color: {primary}; font-weight: 700; }}
    .cta-section {{ padding: 80px 0; text-align: center; background: {primary}; color: white; }}
    .cta-section h2 {{ font-size: 2.5rem; margin-bottom: 16px; }}
    .cta-section p {{ font-size: 1.1rem; opacity: 0.9; margin-bottom: 32px; }}
    .btn-white {{ background: white; color: {primary}; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 1.1rem; }}
    footer {{ padding: 40px 0; border-top: 1px solid #e5e7eb; color: #6b7280; text-align: center; }}
    @media (max-width: 768px) {{
        .hero h1 {{ font-size: 2.25rem; }}
        .hero-cta {{ flex-direction: column; align-items: center; }}
        .nav-links {{ display: none; }}
        .features-grid {{ grid-template-columns: 1fr; }}
        .pricing-grid {{ grid-template-columns: 1fr; }}
    }}
    """


def render_nav(config: Dict[str, Any], loc: Dict[str, str]) -> str:
    brand = escape(config.get("brand", loc["brand"]))
    nav_links = config.get("nav_links", [])
    cta = config.get("nav_cta", {"text": loc["nav_cta"], "url": "#"})
    links = "\n".join(
        f'<li><a href="{html_href(l.get("url", "#"))}">{escape(l.get("text", ""))}</a></li>'
        for l in nav_links
    )
    return f"""
    <nav><div class="container">
        <a href="#" class="nav-logo">{brand}</a>
        <ul class="nav-links">{links}</ul>
        <a href="{html_href(cta.get('url', '#'))}" class="nav-cta">{escape(cta.get('text', loc['nav_cta']))}</a>
    </div></nav>"""


def render_hero(hero: Dict[str, Any], loc: Dict[str, str]) -> str:
    h1 = escape(hero.get("headline", loc["hero_headline"]))
    sub = escape(hero.get("subheadline", ""))
    primary_cta = hero.get("primary_cta", {"text": loc["nav_cta"], "url": "#"})
    secondary_cta = hero.get("secondary_cta", None)
    cta_html = f'<a href="{html_href(primary_cta.get("url", "#"))}" class="btn-primary">{escape(primary_cta.get("text", loc["nav_cta"]))}</a>'
    if secondary_cta:
        cta_html += f'\n<a href="{html_href(secondary_cta.get("url", "#"))}" class="btn-secondary">{escape(secondary_cta.get("text", loc["learn_more"]))}</a>'
    return f"""
    <section class="hero"><div class="container">
        <h1>{h1}</h1>
        <p>{sub}</p>
        <div class="hero-cta">{cta_html}</div>
    </div></section>"""


def render_features(features: Dict[str, Any], loc: Dict[str, str]) -> str:
    title = escape(features.get("title", loc["features_title"]))
    subtitle = escape(features.get("subtitle", ""))
    items = features.get("items", [])
    cards = "\n".join(f"""
        <div class="feature-card">
            <div class="feature-icon">{escape(f.get('icon', ''))}</div>
            <h3>{escape(f.get('title', ''))}</h3>
            <p>{escape(f.get('description', ''))}</p>
        </div>""" for f in items)
    return f"""
    <section class="features"><div class="container">
        <h2 class="section-title">{title}</h2>
        <p class="section-subtitle">{subtitle}</p>
        <div class="features-grid">{cards}</div>
    </div></section>"""


def render_testimonials(testimonials: Dict[str, Any], loc: Dict[str, str]) -> str:
    title = escape(testimonials.get("title", loc["testimonials_title"]))
    items = testimonials.get("items", [])
    if not items:
        return ""
    cards = "\n".join(f"""
        <div class="testimonial-card">
            <p class="testimonial-text">"{escape(t.get('quote', ''))}"</p>
            <div class="testimonial-author">
                <div class="author-info">
                    <strong>{escape(t.get('name', ''))}</strong>
                    <span>{escape(t.get('title', ''))}, {escape(t.get('company', ''))}</span>
                </div>
            </div>
        </div>""" for t in items)
    return f"""
    <section class="testimonials"><div class="container">
        <h2 class="section-title">{title}</h2>
        <div class="testimonials-grid">{cards}</div>
    </div></section>"""


def render_pricing(pricing: Dict[str, Any], loc: Dict[str, str]) -> str:
    title = escape(pricing.get("title", loc["pricing_title"]))
    plans = pricing.get("plans", [])
    if not plans:
        return ""
    default_currency = pricing.get("currency", loc["currency"])
    default_period = pricing.get("period", loc["period"])
    custom_label = pricing.get("custom_price_label", loc["custom_price"])
    rendered_cards = []
    for p in plans:
        price_val = p.get("price", "0")
        if price_val is None:
            price_html = escape(custom_label)
        else:
            currency = escape(p.get("currency", default_currency))
            period = escape(p.get("period", default_period))
            price_html = f'{currency}{escape(str(price_val))}<span>{period}</span>'
        rendered_cards.append(f"""
        <div class="pricing-card {'featured' if p.get('featured') else ''}">
            <div class="pricing-name">{escape(p.get('name', ''))}</div>
            <div class="pricing-price">{price_html}</div>
            <p>{escape(p.get('description', ''))}</p>
            <ul class="pricing-features">
                {"".join(f'<li>{escape(f)}</li>' for f in p.get('features', []))}
            </ul>
            <a href="{html_href(p.get('cta_url', '#'))}" class="btn-primary">{escape(p.get('cta_text', loc['choose_plan']))}</a>
        </div>""")
    cards = "\n".join(rendered_cards)
    return f"""
    <section class="pricing"><div class="container">
        <h2 class="section-title">{title}</h2>
        <div class="pricing-grid">{cards}</div>
    </div></section>"""


def render_cta(cta: Dict[str, Any], loc: Dict[str, str]) -> str:
    return f"""
    <section class="cta-section"><div class="container">
        <h2>{escape(cta.get('headline', loc['cta_headline']))}</h2>
        <p>{escape(cta.get('subheadline', ''))}</p>
        <a href="{html_href(cta.get('url', '#'))}" class="btn-white">{escape(cta.get('text', loc['cta_button']))}</a>
    </div></section>"""


def generate_html(config: Dict[str, Any], lang_override: Optional[str] = None) -> str:
    """Generate complete HTML landing page."""
    loc = get_locale(config, lang_override)
    title = escape(config.get("title", loc["page_title"]))
    css = generate_css(config, loc)
    sections = []
    sections.append(render_nav(config, loc))
    if config.get("hero"):
        sections.append(render_hero(config["hero"], loc))
    if config.get("features"):
        sections.append(render_features(config["features"], loc))
    if config.get("testimonials"):
        sections.append(render_testimonials(config["testimonials"], loc))
    if config.get("pricing"):
        sections.append(render_pricing(config["pricing"], loc))
    if config.get("cta"):
        sections.append(render_cta(config["cta"], loc))
    default_footer = f'{datetime.now().year} {config.get("brand", loc["company"])}. {loc["footer_rights"]}'
    sections.append(f"""
    <footer><div class="container">
        <p>{escape(config.get('footer_text', default_footer))}</p>
    </div></footer>""")
    return f"""<!DOCTYPE html>
<html lang="{loc['lang']}" dir="{loc['dir']}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <meta name="description" content="{escape(config.get('meta_description', ''))}">
    <meta property="og:locale" content="{loc['og_locale']}">
    <style>{css}</style>
</head>
<body>
{"".join(sections)}
</body>
</html>"""


def main():
    parser = argparse.ArgumentParser(
        description="Generate landing pages as HTML or Vite + React TSX with Tailwind CSS (English LTR / Hebrew RTL)"
    )
    parser.add_argument("input", help="Path to page config JSON")
    parser.add_argument(
        "--format", choices=["html", "tsx", "json"], default="tsx",
        help="Output format: tsx (Vite + React + Tailwind), html (standalone), json (metadata)"
    )
    parser.add_argument(
        "--lang", choices=list(LOCALES.keys()), default=None,
        help="Output language and directionality: en (LTR) or he (RTL). Overrides config 'language'."
    )
    parser.add_argument("--output", type=str, default=None, help="Output file path")

    args = parser.parse_args()

    with safe_user_path(args.input).open(encoding="utf-8") as f:
        config = json.load(f)

    loc = get_locale(config, args.lang)

    if args.format == "json":
        output = json.dumps({
            "generated_at": datetime.now().isoformat(),
            "language": loc["lang"],
            "dir": loc["dir"],
            "og_locale": loc["og_locale"],
            "config": config,
            "formats_available": ["html", "tsx"],
            "sections": [k for k in ["nav", "hero", "features", "testimonials", "pricing", "cta", "footer"]
                         if config.get(k) or k in ("nav", "footer")]
        }, indent=2, ensure_ascii=False)
    elif args.format == "tsx":
        output = generate_tsx(config, args.lang)
    else:
        output = generate_html(config, args.lang)

    if args.output:
        with safe_user_path(args.output).open("x", encoding="utf-8") as f:
            f.write(output)
        print(f"Landing page written to {args.output}")
    else:
        print(output)


if __name__ == "__main__":
    main()
