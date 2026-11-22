
@echo off
setlocal
chcp 65001 >nul
title Deploy - StudyFlow Landing Page

color 9
cls
cd /d "%~dp0"

echo ========================================
echo       DEPLOY - STUDYFLOW LANDING PAGE
echo ========================================
echo.

set "commit_msg="
set /p "commit_msg=Nome do commit (ENTER para padrao): "

if not defined commit_msg set "commit_msg=Atualizacao da landing page"

echo.
echo [1/3] Adicionando arquivos...
git add .
if errorlevel 1 goto error

echo.
echo [2/3] Criando commit...
git diff --cached --quiet
if not errorlevel 1 (
    echo Nenhuma alteracao encontrada.
    goto fim
)

git commit -m "%commit_msg%"
if errorlevel 1 goto error

echo.
echo [3/3] Enviando para o GitHub...
git push origin main
if errorlevel 1 goto error

echo.
echo ========================================
echo       DEPLOY CONCLUIDO!
echo ========================================
goto fim

:error
echo.
echo [ERRO] O processo falhou.
echo Verifique as mensagens acima.

:fim
echo.
pause
endlocal
