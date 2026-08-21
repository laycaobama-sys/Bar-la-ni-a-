#import "report-theme.typ": report-theme

#show: report-theme.with(title: "La Niña Bar de Tapas · QR de mesa", author: "La Niña Bar de Tapas", rhythm: "report", running-header: false)

#let ink = rgb("#241E22")
#let cream = rgb("#FFF9EF")
#let sangria = rgb("#8F1E2D")
#let soft = rgb("#625957")
#let serif = "Libertinus Serif"
#let sans = "DejaVu Sans"

#set page(width: 148mm, height: 210mm, margin: 10mm, fill: ink, header: none, footer: none, numbering: none)
#set text(font: sans, fill: cream, lang: "es")
#set par(first-line-indent: 0pt)

#align(center)[
  #image("la-nina-logo-oficial-circular.png", width: 27mm)
  #v(3mm)
  #text(font: sans, size: 6.5pt, weight: "bold", tracking: 1.5pt, fill: rgb("#ECA0A7"))[C. CERRAJEROS, 6 · ALCALÁ DE HENARES]
  #v(5mm)
  #text(font: serif, size: 31pt)[La Niña]
  #v(-1pt)
  #text(font: sans, size: 7pt, weight: "bold", tracking: 2.5pt)[BAR · TAPAS]
  #v(8mm)
  #rect(width: 45mm, height: 1pt, fill: rgb("#ECA0A7"))
  #v(7mm)
  #rect(fill: cream, inset: 7mm, radius: 2pt)[#image("qr-carta-mesa.png", width: 67mm)]
  #v(6mm)
  #text(font: sans, size: 8.5pt, weight: "bold", tracking: 1pt, fill: rgb("#ECA0A7"))[ESCANEA PARA VER LA CARTA]
  #v(4mm)
  #text(font: serif, size: 16pt, style: "italic")[La barra también cabe en el bolsillo.]
]
