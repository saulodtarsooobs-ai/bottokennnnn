# Bot ZTK PVP - Sistema de Tickets Discord

Bot Discord completo para sistema de tickets do ZTK PVP com todas as funcionalidades baseadas nas screenshots.

## ✨ Funcionalidades

- ✅ Sistema de seleção de categoria (dropdown)
- ✅ Modal para descrição do motivo do contato
- ✅ Criação automática de canal de ticket privado
- ✅ Embed de ticket com informações completas
- ✅ Botões de ação: Sair, Assumir, Renomear, Notificar, Adicionar/Remover Membro, Criar Call, Fechar
- ✅ Mensagem privada quando ticket é criado
- ✅ 5 categorias: Tokens, Suporte, Denúncias, Bugs, Compras

## 📋 Pré-requisitos

- Node.js 16.9.0 ou superior
- Discord Bot Token (obtenha em https://discord.com/developers/applications)

## 🚀 Instalação e Configuração

### 1. Instalar dependências

**Windows PowerShell:**
```powershell
.\install.ps1
```

**Windows CMD:**
```cmd
install.bat
```

**Ou manualmente:**
```bash
npm install
```

### 2. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env`:
```bash
copy .env.example .env
```

Edite o arquivo `.env` e adicione seu token do Discord:
```
DISCORD_TOKEN=seu_token_do_bot_aqui
TICKET_CATEGORY_ID=id_da_categoria_opcional
```

### 3. Configurar o bot no Discord

1. Acesse https://discord.com/developers/applications
2. Crie uma nova aplicação ou selecione uma existente
3. Vá em "Bot" e copie o token
4. Ative as seguintes intents no painel do bot:
   - PRESENCE INTENT
   - SERVER MEMBERS INTENT
   - MESSAGE CONTENT INTENT
5. Em "OAuth2" > "URL Generator", selecione:
   - Scopes: `bot`, `applications.commands`
   - Bot Permissions: `Manage Channels`, `Send Messages`, `Embed Links`, `Read Message History`, `Attach Files`
6. Cole a URL gerada no navegador para adicionar o bot ao servidor

### 4. Iniciar o bot

**Windows PowerShell:**
```powershell
.\start.ps1
```

**Windows CMD:**
```cmd
start.bat
```

**Ou manualmente:**
```bash
npm start
```

### 5. Configurar a mensagem de boas-vindas

No canal onde você quer que apareça a mensagem de seleção de categoria, digite:
```
!setup-tickets
```

Apenas membros com permissão de "Gerenciar Servidor" podem usar este comando.

## 🎮 Como usar

1. **Abrir um ticket:**
   - Usuário clica no dropdown e seleciona uma categoria
   - Preenche o modal com o motivo do contato
   - Um canal privado é criado automaticamente
   - O usuário recebe uma mensagem privada com o link para o ticket

2. **Gerenciar ticket:**
   - Staff pode usar os botões para gerenciar o ticket
   - **Sair do ticket**: Remove acesso do usuário ao canal
   - **Assumir Ticket**: Marca que um staff assumiu o ticket
   - **Renomear Sala**: Altera o nome do canal
   - **Notificar Membro**: Notifica membros da staff
   - **Adicionar/Remover Membro**: Gerencia acesso ao ticket
   - **Criar Call**: Cria um canal de voz vinculado
   - **Fechar Ticket**: Deleta o canal após 5 segundos

## 🔧 Estrutura do Projeto

```
BOT DA ZTK PVP/
├── index.js              # Arquivo principal do bot
├── package.json          # Dependências do projeto
├── .env                  # Variáveis de ambiente (criar você)
├── .env.example          # Exemplo de variáveis de ambiente
├── install.ps1           # Script de instalação (PowerShell)
├── install.bat           # Script de instalação (CMD)
├── start.ps1             # Script de inicialização (PowerShell)
├── start.bat             # Script de inicialização (CMD)
└── README.md             # Este arquivo
```

## 📝 Categorias Disponíveis

- 🔑 **Tokens**: Problemas com token de liberação
- 📁 **Suporte**: Ajuda geral e dúvidas frequentes
- 🚨 **Denúncias**: Reportar comportamentos indevidos
- 🐛 **Bugs**: Reportar erros do servidor
- 💳 **Compras**: Suporte sobre compras e benefícios

## ⚠️ Notas Importantes

- Certifique-se de ter as permissões corretas no servidor
- O bot precisa ter permissão para criar e gerenciar canais
- Membros da staff precisam ter permissão "Gerenciar Canais" para usar algumas funcionalidades
- Os tickets são criados como canais privados, visíveis apenas para o criador e staff

## 🐛 Solução de Problemas

**Bot não responde:**
- Verifique se o token está correto no `.env`
- Certifique-se de que as intents estão ativadas no painel do Discord
- Verifique os logs do console para erros

**Erro ao criar ticket:**
- Verifique se o bot tem permissão para criar canais
- Verifique se o ID da categoria (se configurado) está correto

**Mensagens privadas não funcionam:**
- O usuário precisa ter DMs abertos para receber a mensagem
- Isso não impede a criação do ticket, apenas a notificação privada
