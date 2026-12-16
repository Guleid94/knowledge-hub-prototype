@echo off
cd /d "%~dp0"
echo Serving Knowledge Hub at http://localhost:4173/
echo LAN: http://192.168.1.141:4173/
echo Press Ctrl+C to stop.
python server.py --host 0.0.0.0 --port 4173
pause
