#import "@preview/orange-book:0.7.1": book, part, chapter, appendices
#let gold = rgb("#efc783")
#let front = block(width: 210mm, height: 297mm, fill: rgb("#083f46"))[
  #set text(fill: rgb("#fffaf0"), font: "Libertinus Serif")
  #place(dx: 17mm, dy: 18mm, text(size: 12pt, tracking: 2pt, fill: gold)[ECONOMETRÍA  /  01])
  #place(dx: 17mm, dy: 31mm, line(length: 176mm, stroke: 0.65pt + gold))
  #place(dx: 17mm, dy: 50mm, text(size: 54pt)[Pronósticos con])
  #place(dx: 17mm, dy: 73mm, text(size: 54pt)[series de tiempo])
  #place(dx: 17mm, dy: 109mm, text(size: 21pt, fill: gold)[Modelos y aplicaciones en R y Python])
  #place(dy: 125mm, image("curvas.svg", width: 210mm, height: 140mm))
  #place(dx: 17mm, dy: 264mm, line(length: 176mm, stroke: 0.65pt + gold))
  #place(dx: 17mm, dy: 274mm, text(size: 17pt)[$for(by-author)$$it.name.literal$$sep$, $endfor$])
  #place(right, dx: -17mm, dy: 274mm, text(size: 15pt, fill: gold)[2026])
]
#show: book.with(
  cover: front,
  author: "",
  cover-background: none,
  main-color: rgb("#075f5d"),
  lang: "es",
  supplement-chapter: "Capítulo",
)
