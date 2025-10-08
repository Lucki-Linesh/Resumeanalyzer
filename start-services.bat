@echo off
echo ========================================
echo GUIDORA Local Development Setup
echo ========================================

echo Setting up data directories...
if not exist "data\mongodb" mkdir "data\mongodb"
if not exist "data\redis" mkdir "data\redis"

echo.
echo Starting MongoDB...
mongod --dbpath "data\mongodb" --port 27017 --logpath "data\mongodb\mongod.log"

echo.
echo MongoDB started. Open a new terminal and run start-redis.bat
echo.
pause