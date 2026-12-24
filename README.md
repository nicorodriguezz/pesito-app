# Pesito

App para llevar gastos y vencimientos, con un calendario que muestra qué hay que pagar cada día.

- Se instala en iPhone y Android desde el navegador y abre sin internet.
- Los datos se guardan solo en el teléfono de quien la usa.

## Carpetas

- `docs/`: la app lista, que es lo que publica GitHub Pages.
- `codigo/`: el código con el que se arma.

## Armarla de nuevo

Los íconos salen de los paquetes de npm `lucide-static` y `simple-icons`.

```bash
cd codigo
python3 iconos-app.py CARPETA_CON_LOS_PAQUETES
python3 armar.py
node iconos.js
```
