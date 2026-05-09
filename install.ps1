# Script para instalar dependências do bot
Write-Host "🔧 Instalando dependências do bot ZTK PVP..." -ForegroundColor Cyan

# Verifica se existe package.json (Node.js)
if (Test-Path "package.json") {
    Write-Host "📦 Detectado projeto Node.js - Instalando dependências npm..." -ForegroundColor Yellow
    if (Get-Command npm -ErrorAction SilentlyContinue) {
        npm install
        Write-Host "✅ Dependências Node.js instaladas com sucesso!" -ForegroundColor Green
    } else {
        Write-Host "❌ npm não encontrado. Por favor, instale o Node.js primeiro." -ForegroundColor Red
        exit 1
    }
}
# Verifica se existe requirements.txt (Python)
elseif (Test-Path "requirements.txt") {
    Write-Host "🐍 Detectado projeto Python - Instalando dependências pip..." -ForegroundColor Yellow
    if (Get-Command python -ErrorAction SilentlyContinue) {
        python -m pip install --upgrade pip
        python -m pip install -r requirements.txt
        Write-Host "✅ Dependências Python instaladas com sucesso!" -ForegroundColor Green
    } elseif (Get-Command python3 -ErrorAction SilentlyContinue) {
        python3 -m pip install --upgrade pip
        python3 -m pip install -r requirements.txt
        Write-Host "✅ Dependências Python instaladas com sucesso!" -ForegroundColor Green
    } else {
        Write-Host "❌ Python não encontrado. Por favor, instale o Python primeiro." -ForegroundColor Red
        exit 1
    }
}
else {
    Write-Host "⚠️  Nenhum arquivo de dependências encontrado (package.json ou requirements.txt)" -ForegroundColor Yellow
    Write-Host "   O projeto pode não estar configurado ainda." -ForegroundColor Yellow
    exit 1
}

Write-Host "`n✨ Instalação concluída!" -ForegroundColor Green

