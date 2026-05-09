# Script para iniciar o bot
Write-Host "🚀 Iniciando bot ZTK PVP..." -ForegroundColor Cyan

# Verifica se existe package.json (Node.js)
if (Test-Path "package.json") {
    Write-Host "📦 Iniciando bot Node.js..." -ForegroundColor Yellow
    
    # Verifica se node_modules existe
    if (-not (Test-Path "node_modules")) {
        Write-Host "⚠️  Dependências não instaladas. Execute install.ps1 primeiro." -ForegroundColor Yellow
        $install = Read-Host "Deseja instalar agora? (S/N)"
        if ($install -eq "S" -or $install -eq "s") {
            .\install.ps1
        } else {
            exit 1
        }
    }
    
    # Verifica se existe .env
    if (-not (Test-Path ".env")) {
        Write-Host "⚠️  Arquivo .env não encontrado. Certifique-se de configurar as variáveis de ambiente." -ForegroundColor Yellow
    }
    
    # Verifica package.json para script de start
    $packageJson = Get-Content "package.json" | ConvertFrom-Json
    if ($packageJson.scripts.start) {
        npm start
    } elseif (Test-Path "index.js") {
        node index.js
    } elseif (Test-Path "bot.js") {
        node bot.js
    } elseif (Test-Path "main.js") {
        node main.js
    } else {
        Write-Host "❌ Nenhum arquivo de entrada encontrado (index.js, bot.js ou main.js)" -ForegroundColor Red
        exit 1
    }
}
# Verifica se existe requirements.txt (Python)
elseif (Test-Path "requirements.txt") {
    Write-Host "🐍 Iniciando bot Python..." -ForegroundColor Yellow
    
    # Verifica se .env existe
    if (-not (Test-Path ".env")) {
        Write-Host "⚠️  Arquivo .env não encontrado. Certifique-se de configurar as variáveis de ambiente." -ForegroundColor Yellow
    }
    
    # Procura arquivo principal
    if (Test-Path "bot.py") {
        python bot.py
    } elseif (Test-Path "main.py") {
        python main.py
    } elseif (Test-Path "index.py") {
        python index.py
    } else {
        Write-Host "❌ Nenhum arquivo de entrada encontrado (bot.py, main.py ou index.py)" -ForegroundColor Red
        exit 1
    }
}
else {
    Write-Host "❌ Projeto não configurado. Arquivos package.json ou requirements.txt não encontrados." -ForegroundColor Red
    exit 1
}

