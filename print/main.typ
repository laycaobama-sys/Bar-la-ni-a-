// Cerrajeros, capítulo uno — carta A4 lista para revisar e imprimir.
// Propuesta comercial: validar precios, alérgenos y disponibilidad antes de impresión final.
#import "report-theme.typ": report-theme

#show: report-theme.with(title: "La Niña Bar de Tapas", author: "La Niña Bar de Tapas", rhythm: "report", running-header: false)

#let paper = rgb("#F4EFE5")
#let paper-deep = rgb("#E7DDCE")
#let ink = rgb("#241E22")
#let soft = rgb("#625957")
#let sangria = rgb("#8F1E2D")
#let olive = rgb("#6F7455")
#let cream = rgb("#FFF9EF")
#let serif = "Libertinus Serif"
#let sans = "DejaVu Sans"
#let official-logo = "la-nina-logo-oficial-circular.png"

#set page(paper: "a4", margin: (top: 15mm, bottom: 14mm, x: 16mm), fill: paper, header: none, footer: none)
#set text(font: (serif, "DejaVu Serif"), size: 9pt, fill: ink)
#set par(first-line-indent: 0pt, leading: 0.9em)

#let eyebrow(chapter, label) = {
  grid(columns: (auto, 1fr, auto), column-gutter: 7pt,
    text(font: sans, size: 6.2pt, weight: "bold", fill: sangria)[#chapter],
    line(length: 100%, stroke: 0.65pt + sangria),
    text(font: sans, size: 6.2pt, weight: "bold", tracking: 1.1pt, fill: sangria)[#label],
  )
}

#let brandline(light: false) = {
  let color = if light { cream } else { ink }
  grid(columns: (auto, 1fr, auto), column-gutter: 8pt,
    [#image(official-logo, width: 9mm)],
    [#text(font: sans, size: 7pt, weight: "bold", tracking: 1.4pt, fill: color)[LA NIÑA] #text(font: sans, size: 5.4pt, tracking: 1.15pt, fill: color)[BAR · TAPAS]],
    [#text(font: sans, size: 5.5pt, weight: "bold", tracking: .6pt, fill: color)[C. CERRAJEROS, 6 · ALCALÁ DE HENARES]],
  )
}

#let menu-item(name, price, note: none) = block(breakable: false)[
  #grid(columns: (1fr, auto), column-gutter: 7pt,
    [#text(size: 10.1pt, weight: "bold")[#name]],
    [#text(size: 10.1pt, weight: "bold", fill: sangria)[#price]],
  )
  #if note != none [#text(font: sans, size: 6.4pt, fill: soft)[#note]]
  #v(3.2pt)
  #line(length: 100%, stroke: 0.35pt + rgb("#C6BCB0"))
  #v(5.1pt)
]

#let drink-item(name, price, note: none) = block(breakable: false)[
  #grid(columns: (1fr, auto), column-gutter: 6pt,
    [#text(size: 9.3pt, weight: "bold")[#name] #if note != none [#text(font: sans, size: 5.5pt, fill: soft)[#note]]],
    [#text(size: 9.3pt, weight: "bold", fill: sangria)[#price]],
  )
  #v(3.4pt)
]

#let menu-footer(number) = {
  v(1fr)
  line(length: 100%, stroke: .45pt + rgb("#BCAFA0"))
  v(5pt)
  grid(columns: (1fr, auto),
    text(font: sans, size: 5.4pt, fill: soft)[Consulta al equipo por alérgenos y disponibilidad del día.],
    text(font: sans, size: 5.4pt, fill: soft)[#number · LA NIÑA BAR DE TAPAS],
  )
}

// PLIEGO 1 — PORTADA
#page(fill: ink, margin: 0mm, header: none, footer: none)[
  #set text(fill: cream)
  #block(width: 100%, height: 100%)[
    #align(right + top)[
      #pad(top: 14mm, right: 16mm)[#text(font: sans, size: 6pt, weight: "bold", tracking: 1.1pt, fill: rgb("#ECA0A7"))[ALCALÁ DE HENARES · DESDE LA BARRA]]
    ]
    #align(left + top)[
      #pad(top: 13mm, left: 16mm)[#image(official-logo, width: 20mm)]
    ]
    #align(center + horizon)[
      #text(font: serif, size: 56pt, weight: "regular", tracking: -1.7pt)[La Niña]
      #v(-2pt)
      #text(font: sans, size: 8pt, weight: "bold", tracking: 3.2pt)[BAR · TAPAS]
      #v(24pt)
      #rect(width: 52mm, height: 1.2pt, fill: rgb("#ECA0A7"))
      #v(14pt)
      #text(font: serif, size: 19pt, style: "italic")[La barra no se visita.]
      #text(font: serif, size: 19pt, style: "italic")[Se vuelve.]
    ]
    #align(left + bottom)[
      #pad(left: 16mm, bottom: 15mm)[
        #text(font: sans, size: 6.4pt, tracking: 1pt)[C. CERRAJEROS, 6 · 28801 ALCALÁ DE HENARES]
        #v(4pt)
        #text(font: sans, size: 6.4pt, tracking: 1pt)[+34 624 86 25 98]
      ]
    ]
    #align(right + bottom)[
      #pad(right: 16mm, bottom: 15mm)[#text(font: sans, size: 6pt, fill: rgb("#ECA0A7"), tracking: .8pt)[CARTA · PROPUESTA DE DISEÑO]]
    ]
  ]
]

// PLIEGO 2 — MAÑANAS / FRESQUITO / TOSTAS
#page[
  #brandline()
  #v(12pt)
  #eyebrow("01", "Desde primera hora")
  #v(9pt)
  #text(font: serif, size: 31pt, tracking: -1pt)[Desayunos]
  #v(3pt)
  #text(font: serif, size: 12pt, style: "italic", fill: soft)[Café o infusión. La mañana también tiene barra.]
  #v(12pt)
  #grid(columns: (1fr, 1fr), column-gutter: 16pt,
    [
      #menu-item([Barrita con tomate], [2,90 €])
      #menu-item([Croissant a la plancha], [3,20 €], note: [Mantequilla y mermelada])
      #menu-item([Media barrita de jamón ibérico], [4,50 €])
      #menu-item([Media barrita de aguacate], [4,50 €])
      #menu-item([Pincho de tortilla], [4,50 €])
    ],
    [
      #menu-item([Revuelto de la casa], [4,90 €])
      #menu-item([Bocata], [5,50 €])
      #menu-item([Sándwich], [5,50 €])
      #menu-item([Zumo de naranja natural], [2,20 €], note: [Complemento])
      #v(7pt)
      #rect(width: 100%, fill: olive, inset: 10pt, radius: 2pt)[
        #set text(fill: cream)
        #text(font: serif, size: 16pt, style: "italic")[Mañanas con oficio.]
        #v(3pt)
        #text(font: sans, size: 6pt, tracking: .65pt)[DEL PRIMER CAFÉ A LA PRIMERA CONVERSACIÓN]
      ]
    ],
  )
  #v(19pt)
  #eyebrow("02", "Algo fresquito")
  #v(8pt)
  #grid(columns: (1fr, 1fr), column-gutter: 16pt,
    [#menu-item([Ensaladilla], [9,00 €]) #menu-item([Burrata de la casa], [14,00 €])],
    [#menu-item([Ensalada mixta], [12,00 €]) #menu-item([Ensalada de la casa], [14,00 €])],
  )
  #v(9pt)
  #eyebrow("03", "Tostas")
  #v(8pt)
  #grid(columns: (1fr, 1fr), column-gutter: 16pt,
    [#menu-item([Atún y pimientos asados], [8,00 €], note: [Sobre queso crema]) #menu-item([Rulo de cabra], [8,00 €], note: [Cebolla caramelizada y balsámico]) #menu-item([Jamón de bodega], [8,00 €], note: [Tomate rallado y AOVE])],
    [#menu-item([Salmón], [9,00 €], note: [Queso crema, eneldo y alcaparras]) #menu-item([Solomillo], [9,00 €], note: [Brie, cebolla caramelizada y miel mostaza])],
  )
  #menu-footer("02")
]

// PLIEGO 3 — RACIONES
#page[
  #brandline()
  #v(12pt)
  #eyebrow("04", "La mesa pide")
  #v(9pt)
  #text(font: serif, size: 33pt, tracking: -1.1pt)[Para compartir]
  #v(2pt)
  #text(font: serif, size: 12pt, style: "italic", fill: soft)[Raciones que piden otra ronda.]
  #v(13pt)
  #grid(columns: (1fr, 1fr), column-gutter: 16pt,
    [
      #menu-item([Pincho de tortilla], [4,50 €])
      #menu-item([Patatas Braviolis], [9,00 €])
      #menu-item([Provolone], [9,00 €])
      #menu-item([Pimientos del Padrón], [9,00 €])
      #menu-item([Callos con garbanzos], [10,00 €])
      #menu-item([Migas alcalaínas], [12,00 €])
      #menu-item([Alitas de pollo BBQ], [12,00 €])
      #menu-item([Huevos rotos con jamón], [12,00 €])
      #menu-item([Champiñones con jamón], [12,00 €])
    ],
    [
      #menu-item([Croquetas de jamón ibérico], [12,00 €], note: [6 unidades])
      #menu-item([Croquetas de la abuela], [14,00 €], note: [6 unidades])
      #menu-item([Gambas al ajillo], [14,00 €])
      #menu-item([Lacón a la gallega], [14,00 €])
      #menu-item([Torreznos de Soria], [14,90 €])
      #menu-item([Tortilla completa], [15,00 €])
      #menu-item([Tortilla de queso de cabra], [18,00 €])
      #menu-item([Pulpo a la gallega], [21,00 €])
      #menu-item([Postres del día], [6,50 €])
    ],
  )
  #v(10pt)
  #rect(width: 100%, fill: sangria, inset: (x: 11pt, y: 8pt), radius: 2pt)[
    #set text(fill: cream)
    #grid(columns: (auto, 1fr), column-gutter: 10pt,
      text(font: serif, size: 20pt, style: "italic")[La mesa se sirve al centro.],
      align(right + horizon)[text(font: sans, size: 5.7pt, tracking: .8pt)[TAPAS · RACIONES · SOBREMESA]],
    )
  ]
  #menu-footer("03")
]

// PLIEGO 4 — COPAS Y CIERRE
#page[
  #brandline()
  #v(12pt)
  #eyebrow("05", "Cuando se alarga la conversación")
  #v(9pt)
  #text(font: serif, size: 33pt, tracking: -1.1pt)[Cócteles & copas]
  #v(2pt)
  #text(font: serif, size: 12pt, style: "italic", fill: soft)[La última palabra también se sirve fría.]
  #v(14pt)
  #grid(columns: (1fr, 1fr), column-gutter: 18pt,
    [
      #drink-item([Mojito], [10,00 €])
      #drink-item([Daiquiri], [10,00 €])
      #drink-item([Porn Star Martini], [11,00 €])
      #drink-item([Piña Colada], [10,00 €])
      #drink-item([Espresso Martini], [9,00 €])
      #drink-item([Sex on the Beach], [10,00 €])
      #drink-item([Aperol Spritz], [8,00 €])
      #drink-item([Negroni], [10,00 €])
    ],
    [
      #drink-item([Caipiriña], [10,00 €])
      #drink-item([Caipiroska], [10,00 €])
      #drink-item([Bloody Mary], [12,00 €])
      #drink-item([Margarita], [12,00 €])
      #drink-item([Cosmopolitan], [12,00 €])
      #drink-item([San Francisco], [9,00 €], note: [Sin alcohol])
      #drink-item([Jarra de sangría], [17,00 €])
      #drink-item([Degustación La Pinta], [20,00 €])
    ],
  )
  #v(20pt)
  #rect(width: 100%, fill: ink, inset: 15pt, radius: 2pt)[
    #set text(fill: cream)
    #align(center)[
      #text(font: serif, size: 25pt, style: "italic")[La mesa está puesta.]
      #v(1pt)
      #text(font: serif, size: 25pt, style: "italic")[Solo falta la historia.]
      #v(12pt)
      #text(font: sans, size: 6.1pt, tracking: 1.1pt, fill: rgb("#ECA0A7"))[C. CERRAJEROS, 6 · ALCALÁ DE HENARES · +34 624 86 25 98]
    ]
  ]
  #v(13pt)
  #align(center)[#text(font: sans, size: 5.4pt, fill: soft)[Horario de referencia: miércoles cerrado. Consulte los horarios del día, reservas y pedidos antes de su visita.]]
  #menu-footer("04")
]

// PLIEGO 5 — ACCESO DIGITAL Y CONSULTA DE ALÉRGENOS
#page[
  #brandline()
  #v(16pt)
  #eyebrow("06", "La carta sigue en tu móvil")
  #v(12pt)
  #grid(columns: (1.05fr, .95fr), column-gutter: 18pt,
    [
      #text(font: serif, size: 33pt, tracking: -1pt)[La carta, #linebreak() #text(style: "italic")[sin papel.]]
      #v(10pt)
      #text(size: 9pt, fill: soft)[Escanea el código para abrir la carta pública y el pedido del establecimiento. Allí podrás consultar la disponibilidad más reciente antes de venir.]
      #v(17pt)
      #rect(width: 100%, fill: ink, inset: 13pt, radius: 2pt)[
        #set text(fill: cream)
        #text(font: serif, size: 18pt, style: "italic")[La barra también cabe en el bolsillo.]
        #v(6pt)
        #text(font: sans, size: 5.8pt, tracking: .7pt, fill: rgb("#ECA0A7"))[ESCANEA · MIRA LA CARTA · ELIGE TU MESA]
      ]
    ],
    [
      #align(center)[
        #rect(fill: cream, inset: 7pt, stroke: .6pt + rgb("#BCAFA0"))[
          #image("qr-carta-mesa.png", width: 52mm)
        ]
        #v(7pt)
        #text(font: sans, size: 5.6pt, weight: "bold", tracking: .75pt, fill: sangria)[CARTA DIGITAL]
      ]
    ],
  )
  #v(24pt)
  #eyebrow("CONSULTA", "Alérgenos")
  #v(8pt)
  #text(font: serif, size: 21pt)[Cada plato, con la información correcta.]
  #v(7pt)
  #grid(columns: (auto, 1fr), column-gutter: 9pt,
    text(font: sans, size: 15pt, fill: sangria)[!],
    [#text(size: 8.2pt, fill: soft)[La información de alérgenos debe ser confirmada por cocina antes de la impresión final. En la carta web, cada plato incorpora un indicador de consulta para dirigir al cliente al equipo del local. No se han asignado alérgenos por inferencia.]],
  )
  #v(14pt)
  #text(font: sans, size: 5.9pt, fill: soft)[Carta diseñada con el logotipo oficial facilitado por La Niña Bar de Tapas. Antes de impresión comercial, confirma precios, disponibilidad, horarios y fichas de alérgenos con el restaurante.]
  #menu-footer("05")
]
