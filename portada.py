"""Publica la portada independiente una vez que Quarto genera el lector."""
from pathlib import Path
from shutil import copyfile
import os
destino = Path(os.environ.get('QUARTO_PROJECT_OUTPUT_DIR') or '_book')
if (destino/'persistencia.html').exists():
    copyfile('portada.html', destino/'index.html')
