@echo off
REM ====== Iniciar servidor local para Papelería Thony ======
REM Cambia la ruta a la carpeta donde está tu index.html si es necesario.

cd /d "%~dp0"
echo Iniciando servidor local en http://localhost:5500
echo (Presiona CTRL + C para detenerlo)
python -m http.server 5500
