#!/usr/bin/env python3
"""Genera las páginas HTML de HazTuQR a partir de los textos de content/.

Uso (desde la raíz del repositorio):   python3 tools/build.py

Cada archivo de content/ empieza con una línea de datos entre <!--{ ... }-->
(título, descripción, tipo de página…) y sigue con el HTML del cuerpo.
Dentro del cuerpo, la marca <!--AD--> coloca un anuncio dentro del texto.
La cabecera, el pie, los anuncios laterales y los enlaces entre páginas los
pone este script, así que no hace falta copiarlos a mano en cada página.
"""
import json, re, html
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
SITE = "https://haztuqr.es"
BRAND = "HazTuQR"
UPDATED = "14 de diciembre de 2026"
UPDATED_ISO = "2026-12-14"

# Páginas de cada tipo de QR: (archivo, clave del generador, nombre corto, resumen)
TYPES = [
    ("qr-wifi.html", "wifi", "QR para WiFi", "Que tus invitados se conecten sin teclear la contraseña."),
    ("qr-whatsapp.html", "wa", "QR para WhatsApp", "Abre un chat contigo con un mensaje ya escrito."),
    ("qr-enlace.html", "url", "QR para un enlace", "Lleva a tu web, carta, formulario o perfil."),
    ("qr-email.html", "mail", "QR para email", "Prepara un correo con destinatario y asunto."),
    ("qr-telefono.html", "tel", "QR para llamar", "Una llamada a tu número con un solo toque."),
    ("qr-texto.html", "text", "QR de texto", "Un mensaje que se lee sin conexión a internet."),
]
# Guías: (archivo, título corto, resumen)
GUIDES = [
    ("guia-tamano-qr-imprimir.html", "Qué tamaño debe tener un QR para imprimirlo", "Medidas mínimas, margen, contraste y formato de archivo."),
    ("guia-qr-estatico-vs-dinamico.html", "QR estático o dinámico: diferencias", "Por qué algunos QR dejan de funcionar al dejar de pagar."),
    ("guia-qr-restaurante.html", "Cómo poner la carta de tu restaurante en un QR", "Paso a paso, con errores habituales que conviene evitar."),
    ("guia-qr-tarjeta-visita.html", "Cómo añadir un QR a tu tarjeta de visita", "Qué enlazar, dónde colocarlo y a qué tamaño."),
    ("guia-escanear-qr.html", "Cómo escanear un código QR en iPhone y Android", "Con la cámara, desde una foto y desde el ordenador."),
    ("guia-estafas-qr.html", "Estafas con códigos QR: cómo detectarlas", "Qué es el quishing y cómo protegerte."),
]
NAV = [("index.html", "Generador"), ("index.html#tipos", "Tipos de QR"), ("guias.html", "Guías"), ("sobre-nosotros.html", "Sobre nosotros")]

LOGO = '<a class="logo" href="index.html"><i><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b></i>%s</a>' % BRAND
AD_INLINE = '<aside class="ad in" data-slot="inline" aria-label="Publicidad"><small>Publicidad</small><div class="slot">Espacio publicitario</div></aside>'
AD_SIDE = '<aside class="ad v" data-slot="{k}" aria-label="Publicidad"><small>Publicidad</small><div class="slot">Espacio publicitario<br>160 × 600</div></aside>'
EN_NOTE = '<p class="note-en" data-only="en">This guide is currently available in Spanish only. The QR generator and menus are fully translated.</p>'
QR_LIB = '<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"></script>'

TOOL = (CONTENT / "_tool.html").read_text(encoding="utf-8")


def head(meta, path):
    url = SITE + "/" + ("" if path == "index.html" else path)
    t, d = html.escape(meta["title"]), html.escape(meta["description"])
    return f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t}</title>
<meta name="description" content="{d}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="{'article' if meta['layout'] == 'article' else 'website'}">
<meta property="og:site_name" content="{BRAND}">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/marca/haztuqr-icono-1024.png">
<meta property="og:locale" content="es_ES">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#ecedef">
<link rel="stylesheet" href="styles.css">
<script src="i18n.js"></script>
"""


def header(current):
    cur = ' aria-current="page"'
    links = "".join(f'<a href="{h}"{cur if h == current else ""}>{n}</a>' for h, n in NAV)
    return f"<header>\n  {LOGO}\n  <nav>{links}</nav>\n</header>\n"


def footer():
    types = "".join(f'<li><a href="{f}">{n}</a></li>' for f, _, n, _ in TYPES)
    guides = "".join(f'<li><a href="{f}">{n}</a></li>' for f, n, _ in GUIDES[:5])
    return f"""<footer class="site-foot">
  <div class="cols">
    <div>{LOGO}<p>Generador de códigos QR gratuito, sin registro y sin caducidad. Hecho en Málaga.</p></div>
    <div><h3>Generadores</h3><ul>{types}</ul></div>
    <div><h3>Guías</h3><ul>{guides}<li><a href="guias.html">Ver todas las guías</a></li></ul></div>
    <div><h3>{BRAND}</h3><ul><li><a href="sobre-nosotros.html">Sobre nosotros</a></li><li><a href="aviso-legal.html">Aviso legal</a></li><li><a href="privacidad.html">Privacidad y cookies</a></li></ul></div>
  </div>
  <p class="copy">© 2026 {BRAND} · haztuqr.es</p>
</footer>
"""


def cards(items):
    return '<div class="cards">' + "".join(
        f'<a href="{f}"><strong>{t}</strong><span>{s}</span></a>' for f, t, s in items
    ) + "</div>"


def type_cards():
    return cards([(f, n, s) for f, _, n, s in TYPES])


def guide_cards(exclude=None, limit=None):
    items = [g for g in GUIDES if g[0] != exclude]
    return cards(items[:limit] if limit else items)


def expand(body, path):
    body = body.replace("<!--AD-->", AD_INLINE)
    body = body.replace("<!--TYPE_CARDS-->", type_cards())
    body = body.replace("<!--GUIDE_CARDS-->", guide_cards(exclude=path))
    body = body.replace("<!--UPDATED-->", UPDATED)
    return body


def article_jsonld(meta, path):
    data = {
        "@context": "https://schema.org", "@type": "Article",
        "headline": meta["h1"], "description": meta["description"],
        "author": {"@type": "Person", "name": "Hugo Macías Jiménez", "url": SITE + "/sobre-nosotros.html"},
        "publisher": {"@type": "Organization", "name": BRAND, "logo": {"@type": "ImageObject", "url": SITE + "/marca/haztuqr-icono-1024.png"}},
        "datePublished": UPDATED_ISO, "dateModified": UPDATED_ISO,
        "mainEntityOfPage": SITE + "/" + path, "inLanguage": "es",
    }
    return '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False) + "</script>\n"


def build(path, meta, body):
    lay = meta["layout"]
    body = expand(body, path)
    out = [head(meta, path)]
    if lay == "article":
        out.append(article_jsonld(meta, path))
    out.append("</head>\n")
    out.append(f'<body data-qr-type="{meta["type"]}">\n' if meta.get("type") else "<body>\n")
    current = "index.html" if path == "index.html" else ("guias.html" if path.startswith("guia") else path)
    out.append(header(current))

    if lay == "tool":
        tags = '<div class="tags"><span>100% gratis</span><span>Sin registro</span><span>No caduca nunca</span><span>Sin marca de agua</span><span>Con tu logo</span><span>PNG y SVG</span></div>'
        crumbs = "" if path == "index.html" else f'<nav class="crumbs" aria-label="Migas de pan"><a href="index.html">Inicio</a><span>›</span><a href="index.html#tipos">Tipos de QR</a><span>›</span><span>{meta["short"]}</span></nav>'
        out.append(f"""
<div class="shell solo">
  <main>
    {crumbs}
    <h1>{meta['h1']}</h1>
    <p class="lead">{meta['lead']}</p>
    {tags}
{TOOL}
{body if path == 'index.html' else '    <div class="prose">' + EN_NOTE + body + '</div>'}
{'' if path == 'index.html' else '    <section class="related"><h2>Guías relacionadas</h2>' + guide_cards(limit=3) + '</section>'}
  </main>
</div>
""")
    elif lay == "article":
        crumbs = f'<nav class="crumbs" aria-label="Migas de pan"><a href="index.html">Inicio</a><span>›</span><a href="guias.html">Guías</a><span>›</span><span>{meta["short"]}</span></nav>'
        cta_file = meta.get("cta", "index.html")
        out.append(f"""
<div class="shell">
  {AD_SIDE.format(k='left')}
  <main>
    {crumbs}
    <h1>{meta['h1']}</h1>
    <p class="lead">{meta['lead']}</p>
    <p class="byline">Por <a href="sobre-nosotros.html">Hugo Macías</a> · Actualizado el {UPDATED} · {meta['minutes']} min de lectura</p>
    {EN_NOTE}
    <article class="prose">
{body}
    </article>
    <div class="cta"><p>{meta.get('cta_text', 'Crea tu código QR gratis, sin registro')}</p><a href="{cta_file}">Ir al generador</a></div>
    <section class="related"><h2>Sigue leyendo</h2>{guide_cards(exclude=path, limit=3)}</section>
  </main>
  {AD_SIDE.format(k='right')}
</div>
""")
    elif lay == "hub":
        out.append(f"""
<div class="shell solo">
  <main>
    <h1>{meta['h1']}</h1>
    <p class="lead">{meta['lead']}</p>
{body}
  </main>
</div>
""")
    elif lay == "legal":
        h1 = f"<h1>{meta['h1']}</h1>" if meta.get("h1") else ""
        out.append(f"""
<div class="page legal">
  <a class="back" href="index.html">← Volver al generador</a>
  {h1}
{body}
</div>
""")
    out.append(footer())
    if lay == "tool":
        out.append('<div class="toast" id="toast"></div>\n')
    out.append('<script src="ads.js"></script>\n')
    if lay == "tool":
        out.append(QR_LIB + '\n<script src="generator.js"></script>\n')
    out.append(meta.get("extra_js", ""))
    out.append("</body>\n</html>\n")
    (ROOT / path).write_text("".join(out), encoding="utf-8")
    return path


def main():
    built = []
    for src in sorted(CONTENT.glob("*.html")):
        if src.name.startswith("_"):
            continue
        text = src.read_text(encoding="utf-8")
        m = re.match(r"<!--(\{.*?\})-->\n", text, re.S)
        if not m:
            raise SystemExit(f"{src.name}: falta la línea de datos <!--{{...}}-->")
        meta = json.loads(m.group(1))
        body = text[m.end():]
        if "extra_js_file" in meta:
            meta["extra_js"] = (CONTENT / meta["extra_js_file"]).read_text(encoding="utf-8")
        built.append(build(src.name, meta, body))
    # sitemap.xml con todas las páginas generadas
    urls = sorted(built, key=lambda p: (p != "index.html", p))
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for p in urls:
        loc = SITE + "/" + ("" if p == "index.html" else p)
        sm.append(f"  <url><loc>{loc}</loc><lastmod>{UPDATED_ISO}</lastmod></url>")
    sm.append("</urlset>")
    (ROOT / "sitemap.xml").write_text("\n".join(sm) + "\n", encoding="utf-8")
    print(f"{len(built)} páginas generadas + sitemap.xml")


if __name__ == "__main__":
    main()
