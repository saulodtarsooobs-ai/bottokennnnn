@echo off
chcp 65001 >nul
echo 🚀 Iniciando bot ZTK PVP...

if exist package.json (
    echo 📦 Iniciando bot Node.js...
    
    if not exist node_modules (
        echo ⚠️  Dependências não instaladas. Execute install.bat primeiro.
        pause
        exit /b 1
    )
    
    if not exist .env (
        echo ⚠️  Arquivo .env não encontrado. Certifique-se de configurar as variáveis de ambiente.
    )
    
    where npm >nul 2>&1
    if %errorlevel% equ 0 (
        npm start
    ) else if exist index.js (
        node index.js
    ) else if exist bot.js (
        node bot.js
    ) else if exist main.js (
        node main.js
    ) else (
        echo ❌ Nenhum arquivo de entrada encontrado (index.js, bot.js ou main.js)
        pause
        exit /b 1
    )
) else if exist requirements.txt (
    echo 🐍 Iniciando bot Python...
    
    if not exist .env (
        echo ⚠️  Arquivo .env não encontrado. Certifique-se de configurar as variáveis de ambiente.
    )
    
    where python >nul 2>&1
    if %errorlevel% equ 0 (
        if exist bot.py (
            python bot.py
        ) else if exist main.py (
            python main.py
        ) else if exist index.py (
            python index.py
        ) else (
            echo ❌ Nenhum arquivo de entrada encontrado (bot.py, main.py ou index.py)
            pause
            exit /b 1
        )
    ) else (
        echo ❌ Python não encontrado.
        pause
        exit /b 1
    )
) else (
    echo ❌ Projeto não configurado. Arquivos package.json ou requirements.txt não encontrados.
    pause
    exit /b 1
)

pause

