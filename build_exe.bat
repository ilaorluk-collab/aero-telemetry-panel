@echo off
cd /d "%~dp0"
set "LOG=%~dp0build_log.txt"
echo ==== build start %DATE% %TIME% ==== > "%LOG%"
echo Building. Do not close this window. >> "%LOG%"
echo Building. Do not close this window.

if not exist "%~dp0wt_proxy.py" goto :no_script

set "PY="
where python >> "%LOG%" 2>&1
where python >nul 2>&1 && set "PY=python"
if not defined PY where py >nul 2>&1 && set "PY=py -3"
if not defined PY goto :no_python

echo Using %PY%
echo Using %PY%>> "%LOG%"
echo Installing PyInstaller...
echo Installing PyInstaller...>> "%LOG%"
%PY% -m pip install --upgrade pyinstaller >> "%LOG%" 2>&1
if errorlevel 1 goto :pip_fail

echo Building wt_proxy.exe...
echo Building wt_proxy.exe...>> "%LOG%"
%PY% -m PyInstaller --noconfirm --clean --onefile --console --name wt_proxy "%~dp0wt_proxy.py" >> "%LOG%" 2>&1
if errorlevel 1 goto :build_fail

echo.>> "%LOG%"
echo OK %~dp0dist\wt_proxy.exe>> "%LOG%"
echo.
echo OK. EXE is here:
echo %~dp0dist\wt_proxy.exe
echo Leave the black proxy window open.
echo If Windows asks, allow it on private networks.
echo.
start "" "%~dp0dist\wt_proxy.exe"
goto :stay

:no_script
echo wt_proxy.py is not in this folder.>> "%LOG%"
echo wt_proxy.py is not in this folder.
echo Put wt_proxy.py next to this bat file and run again.
goto :stay

:no_python
echo Python 3 not found.>> "%LOG%"
echo Python 3 not found.
echo Install it from https://www.python.org/downloads/
echo Tick Add python.exe to PATH, then run this file again.
goto :stay

:pip_fail
echo Could not install PyInstaller. See build_log.txt>> "%LOG%"
echo Could not install PyInstaller.
echo Open build_log.txt in this folder.
goto :stay

:build_fail
echo Build failed. See build_log.txt>> "%LOG%"
echo Build failed.
echo Open build_log.txt in this folder.
goto :stay

:stay
echo.
echo This window stays open. Read the text above.
echo Close it yourself with the X button.
cmd /k
