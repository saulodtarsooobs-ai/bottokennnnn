@echo off
chcp 65001 >nul
echo 🔧 Instalando dependências do bot ZTK PVP...

if exist package.json (
    echo 📦 Detectado projeto Node.js - Instalando dependências npm...
    where npm >nul 2>&1
    if %errorlevel% equ 0 (
        call npm install
        echo ✅ Dependências Node.js instaladas com sucesso!
    ) else (
        echo ❌ npm não encontrado. Por favor, instale o Node.js primeiro.
        exit /b 1
    )
) else if exist requirements.txt (
    echo 🐍 Detectado projeto Python - Instalando dependências pip...
    where python >nul 2>&1
    if %errorlevel% equ 0 (
        python -m pip install --upgrade pip
        python -m pip install -r requirements.txt
        echo ✅ Dependências Python instaladas com sucesso!
    ) else (
        echo ❌ Python não encontrado. Por favor, instale o Python primeiro.
        exit /b 1
    )
) else (
    echo ⚠️  Nenhum arquivo de dependências encontrado (package.json ou requirements.txt)
    echo    O projeto pode não estar configurado ainda.
    exit /b 1
)

echo.
echo ✨ Instalação concluída!
pause

