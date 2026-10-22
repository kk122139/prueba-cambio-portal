@echo off
title GESSOF Academy - Portal Git & GitHub
color 0A

echo.
echo  =====================================================
echo   GESSOF Academy - Portal Git ^& GitHub
echo  =====================================================
echo.

:: Buscar Python disponible
where python >nul 2>&1
if %errorlevel% == 0 (
    set PYTHON_CMD=python
    goto :run_server
)

where python3 >nul 2>&1
if %errorlevel% == 0 (
    set PYTHON_CMD=python3
    goto :run_server
)

echo  [ERROR] Python no esta instalado o no esta en el PATH.
echo  Descarga Python desde: https://www.python.org/downloads/
echo.
pause
exit /b 1

:run_server
echo  [OK] Python encontrado: %PYTHON_CMD%
echo  [..] Iniciando servidor local en http://localhost:8080
echo.
echo  Presiona Ctrl+C para detener el servidor.
echo  =====================================================
echo.

:: Esperar 1.5 segundos y abrir el navegador
start "" cmd /c "timeout /t 2 >nul && start http://localhost:8080"

:: Iniciar el servidor HTTP de Python en el directorio actual
%PYTHON_CMD% -m http.server 8080
