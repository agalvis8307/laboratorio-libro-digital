# Pronósticos con series de tiempo

Capítulo experimental de Andrés Alejandro Galvis Correa. Se utilizan datos ilustrativos. El gráfico se calcula localmente. Los botones de R y Python descargan webR y Pyodide desde sus servidores públicos al utilizarlos por primera vez.

## Lectura local

Con Python 3 instalado, ejecuta desde esta carpeta `python3 -m http.server 8000 --bind 127.0.0.1 --directory _book` y abre http://127.0.0.1:8000/ en un navegador actualizado. El PDF se puede abrir directamente. Para reconstruir la carpeta usa `quarto render` con Quarto 1.11.9.

## Publicación

[Leer el libro](https://agalvis8307.github.io/laboratorio-libro-digital/) · [Abrir el capítulo](https://agalvis8307.github.io/laboratorio-libro-digital/persistencia.html) · [Descargar el PDF](https://agalvis8307.github.io/laboratorio-libro-digital/pronosticos.pdf)

GitHub Actions compila el libro con Quarto y publica el contenido de `_book` en GitHub Pages con cada actualización de la rama `main`.

## Prueba de referencia

Con φ = 0,70 el pronóstico a un mes es 114 y a seis meses es 102,35. Con φ = −0,70 los resultados correspondientes son 86 y 102,35. El selector modifica el gráfico, y cada botón ejecuta el cálculo para el coeficiente seleccionado.
