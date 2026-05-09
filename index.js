const {
    Client,
    GatewayIntentBits,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    StringSelectMenuBuilder,
    StringSelectMenuOptionBuilder,
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle,
    PermissionFlagsBits,
    ChannelType
} = require('discord.js');

require('dotenv').config();

if (!process.env.DISCORD_TOKEN) {
    console.error('ERRO: coloque o token do bot no arquivo .env em DISCORD_TOKEN.');
    process.exit(1);
}

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages,
        GatewayIntentBits.GuildMembers
    ]
});

// =====================
// CONFIGURACOES
// =====================

const SERVER_NAME = 'PMESP Administrativo';
const PANEL_TITLE = 'PMESP | TICKET';
const PANEL_DESCRIPTION = 'Seja bem-vindo(a) ao sistema de atendimento da PMESP. Para obter suporte, selecione uma categoria no menu abaixo.';
const PANEL_COLOR = 0xFF0000;

// Troque pela URL do seu banner.
// Exemplo: https://i.imgur.com/abc123.png
const PANEL_IMAGE = 'https://i.ytimg.com/vi/LgkmoqxyWpQ/maxresdefault.jpg';

const CATEGORIES = {
    promocao: {
    label: 'Promoção',
    description: 'Ajuda sobre promoção e patentes.',
    emoji: '📈',
    color: 0x3498DB
    },
    suporte: {
        label: 'Suporte geral',
        description: 'Tem dúvidas gerais, abra esse ticket',
        emoji: '📁',
        color: 0x3498DB
    },
    denuncias: {
        label: 'Denúncias da corporação.',
        description: 'Reporte comportamentos indevidos, subornos... ',
        emoji: '🚨',
        color: 0xE74C3C
    },
    bugs: {
        label: 'Bugs',
        description: 'Informe erros ou falhas encontradas no servidor. ',
        emoji: '🐛',
        color: 0xF39C12
    },
    transferencia: {
        label: 'Tranferência',
        description: 'Suporte para transferência e/ou área militar. Aguarde, os responsáveis já foram notificados.',
        emoji: '↔️',
        color: 0x2ECC71
    },

};


function generateTicketId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';

    for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return result;
}

function createWelcomeEmbed() {
    const embed = new EmbedBuilder()
        .setTitle(PANEL_TITLE)
        .setDescription(PANEL_DESCRIPTION)
        .setColor(PANEL_COLOR);

    if (PANEL_IMAGE && !PANEL_IMAGE.includes('placeholder')) {
        embed.setImage(PANEL_IMAGE);
    }

    const selectMenu = new StringSelectMenuBuilder()
        .setCustomId('select_category')
        .setPlaceholder('Selecione a categoria:')
        .addOptions(
            Object.entries(CATEGORIES).map(([key, category]) =>
                new StringSelectMenuOptionBuilder()
                    .setLabel(category.label)
                    .setDescription(category.description)
                    .setValue(key)
                    .setEmoji(category.emoji)
            )
        );

    const row = new ActionRowBuilder().addComponents(selectMenu);

    return { embeds: [embed], components: [row] };
}

function createReasonModal(category) {
    const modal = new ModalBuilder()
        .setCustomId(`ticket_reason_modal_${category}`)
        .setTitle('Descreva o motivo do contato');

    const reasonInput = new TextInputBuilder()
        .setCustomId('ticket_reason')
        .setLabel('Motivo do contato')
        .setStyle(TextInputStyle.Paragraph)
        .setPlaceholder('Escreva aqui o motivo do seu ticket')
        .setRequired(true)
        .setMaxLength(1000);

    const row = new ActionRowBuilder().addComponents(reasonInput);
    modal.addComponents(row);

    return modal;
}

function createTicketEmbed(ticketId, reason, category) {
    const categoryInfo = CATEGORIES[category] || CATEGORIES.suporte;

    return new EmbedBuilder()
        .setTitle(`${SERVER_NAME} | TICKET`)
        .setDescription('Aguarde. Em breve algum membro da staff ira verificar seu ticket.')
        .addFields(
            { name: 'ID do Ticket:', value: `\`${ticketId}\``, inline: false },
            { name: 'Motivo do contato:', value: `\`${reason}\``, inline: false },
            { name: 'Tipo de ticket:', value: `${categoryInfo.emoji} \`${categoryInfo.label}\``, inline: false }
        )
        .setColor(categoryInfo.color || 0x3498DB)
        .setTimestamp();
}

function createTicketButtons() {
    const row1 = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setCustomId('ticket_leave')
            .setLabel('Sair do ticket')
            .setStyle(ButtonStyle.Primary)
            .setEmoji('🚪'),

        new ButtonBuilder()
            .setCustomId('ticket_claim')
            .setLabel('Assumir Ticket')
            .setStyle(ButtonStyle.Secondary)
            .setEmoji('📋'),

        new ButtonBuilder()
            .setCustomId('ticket_rename')
            .setLabel('Renomear Sala')
            .setStyle(ButtonStyle.Secondary)
            .setEmoji('📝'),

        new ButtonBuilder()
            .setCustomId('ticket_notify')
            .setLabel('Notificar Staff')
            .setStyle(ButtonStyle.Secondary)
            .setEmoji('🔔')
    );

    const row2 = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setCustomId('ticket_add')
            .setLabel('Adicionar Membro')
            .setStyle(ButtonStyle.Secondary)
            .setEmoji('➕'),

        new ButtonBuilder()
            .setCustomId('ticket_remove')
            .setLabel('Remover Membro')
            .setStyle(ButtonStyle.Secondary)
            .setEmoji('➖'),

        new ButtonBuilder()
            .setCustomId('ticket_call')
            .setLabel('Criar Call')
            .setStyle(ButtonStyle.Secondary)
            .setEmoji('📞'),

        new ButtonBuilder()
            .setCustomId('ticket_close')
            .setLabel('Fechar Ticket')
            .setStyle(ButtonStyle.Danger)
            .setEmoji('🔒')
    );

    return [row1, row2];
}

function buildTicketPermissions(guild, userId) {
    const permissions = [
        {
            id: guild.id,
            deny: [PermissionFlagsBits.ViewChannel]
        },
        {
            id: userId,
            allow: [
                PermissionFlagsBits.ViewChannel,
                PermissionFlagsBits.SendMessages,
                PermissionFlagsBits.ReadMessageHistory
            ]
        }
    ];

    if (process.env.STAFF_ROLE_ID) {
        permissions.push({
            id: process.env.STAFF_ROLE_ID,
            allow: [
                PermissionFlagsBits.ViewChannel,
                PermissionFlagsBits.SendMessages,
                PermissionFlagsBits.ReadMessageHistory,
                PermissionFlagsBits.ManageChannels
            ]
        });
    }

    return permissions;
}

client.once('ready', () => {
    console.log(`Bot conectado como ${client.user.tag}!`);
});

client.on('interactionCreate', async interaction => {
    if (interaction.isStringSelectMenu() && interaction.customId === 'select_category') {
        const category = interaction.values[0];
        const modal = createReasonModal(category);
        await interaction.showModal(modal);
        return;
    }

    if (interaction.isModalSubmit() && interaction.customId.startsWith('ticket_reason_modal_')) {
        const categoryName = interaction.customId.replace('ticket_reason_modal_', '');
        const reason = interaction.fields.getTextInputValue('ticket_reason');

        await interaction.deferReply({ ephemeral: true });

        const ticketId = generateTicketId();
        const categoryInfo = CATEGORIES[categoryName] || CATEGORIES.suporte;
        const channelName = `${categoryName}-${ticketId.toLowerCase()}`;
        const guild = interaction.guild;

        if (!guild) {
            await interaction.editReply('Este comando so pode ser usado dentro de um servidor.');
            return;
        }

        try {
            const ticketChannel = await guild.channels.create({
                name: channelName,
                type: ChannelType.GuildText,
                parent: process.env.TICKET_CATEGORY_ID || null,
                permissionOverwrites: buildTicketPermissions(guild, interaction.user.id),
                topic: `Ticket de ${interaction.user.tag} | Categoria: ${categoryInfo.label} | ID: ${ticketId}`
            });

            const embed = createTicketEmbed(ticketId, reason, categoryName);
            const buttons = createTicketButtons();

            const ticketMessage = await ticketChannel.send({
                content: `<@${interaction.user.id}> ${process.env.STAFF_ROLE_ID ? `<@&${process.env.STAFF_ROLE_ID}>` : ''}`,
                embeds: [embed],
                components: buttons
            });

            await ticketMessage.pin().catch(() => null);

            const dmEmbed = new EmbedBuilder()
                .setDescription(`Seu ticket foi criado em: ${ticketChannel}`)
                .setColor(0x3498DB);

            const dmRow = new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setLabel('Ir para o Ticket')
                    .setStyle(ButtonStyle.Link)
                    .setURL(`https://discord.com/channels/${guild.id}/${ticketChannel.id}`)
            );

            await interaction.user.send({
                embeds: [dmEmbed],
                components: [dmRow]
            }).catch(() => null);

            await interaction.editReply({
                content: `Ticket criado com sucesso: ${ticketChannel}`
            });
        } catch (error) {
            console.error('Erro ao criar ticket:', error);

            await interaction.editReply({
                content: 'Erro ao criar o ticket. Verifique se o bot tem permissao para gerenciar canais e se os IDs do .env estao corretos.'
            });
        }

        return;
    }

    if (interaction.isModalSubmit() && interaction.customId === 'ticket_rename_modal') {
        const newName = interaction.fields.getTextInputValue('new_channel_name');

        try {
            await interaction.channel.setName(newName.toLowerCase().replace(/\s+/g, '-'));
            await interaction.reply({
                content: `Canal renomeado para: ${newName}`,
                ephemeral: false
            });
        } catch (error) {
            await interaction.reply({
                content: 'Erro ao renomear o canal.',
                ephemeral: true
            });
        }

        return;
    }

    if (interaction.isModalSubmit() && interaction.customId === 'ticket_add_modal') {
        const memberInput = interaction.fields.getTextInputValue('member_id');
        const memberId = memberInput.replace(/[<@!>]/g, '');

        try {
            const member = await interaction.guild.members.fetch(memberId);

            await interaction.channel.permissionOverwrites.edit(member.id, {
                ViewChannel: true,
                SendMessages: true,
                ReadMessageHistory: true
            });

            await interaction.reply({
                content: `${member} foi adicionado ao ticket.`,
                ephemeral: false
            });
        } catch (error) {
            await interaction.reply({
                content: 'Membro nao encontrado ou erro ao adicionar.',
                ephemeral: true
            });
        }

        return;
    }

    if (interaction.isModalSubmit() && interaction.customId === 'ticket_remove_modal') {
        const memberInput = interaction.fields.getTextInputValue('remove_member_id');
        const memberId = memberInput.replace(/[<@!>]/g, '');

        try {
            const member = await interaction.guild.members.fetch(memberId);

            await interaction.channel.permissionOverwrites.edit(member.id, {
                ViewChannel: false,
                SendMessages: false
            });

            await interaction.reply({
                content: `${member} foi removido do ticket.`,
                ephemeral: false
            });
        } catch (error) {
            await interaction.reply({
                content: 'Membro nao encontrado ou erro ao remover.',
                ephemeral: true
            });
        }

        return;
    }

    if (!interaction.isButton()) return;

    const channel = interaction.channel;

    switch (interaction.customId) {
        case 'ticket_leave':
            await channel.permissionOverwrites.edit(interaction.user.id, {
                ViewChannel: false
            });

            await interaction.reply({
                content: 'Voce saiu do ticket.',
                ephemeral: true
            });
            break;

        case 'ticket_claim':
            if (!interaction.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
                await interaction.reply({
                    content: 'Voce nao tem permissao para assumir tickets.',
                    ephemeral: true
                });
                return;
            }

            await channel.setTopic(`Ticket assumido por ${interaction.user.tag}`);

            await interaction.reply({
                content: `Ticket assumido por ${interaction.user}.`,
                ephemeral: false
            });
            break;

        case 'ticket_rename':
            if (!interaction.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
                await interaction.reply({
                    content: 'Voce nao tem permissao para renomear o canal.',
                    ephemeral: true
                });
                return;
            }

            const renameModal = new ModalBuilder()
                .setCustomId('ticket_rename_modal')
                .setTitle('Renomear Sala');

            const nameInput = new TextInputBuilder()
                .setCustomId('new_channel_name')
                .setLabel('Novo nome do canal')
                .setStyle(TextInputStyle.Short)
                .setPlaceholder('novo-nome')
                .setRequired(true)
                .setMaxLength(100);

            renameModal.addComponents(new ActionRowBuilder().addComponents(nameInput));

            await interaction.showModal(renameModal);
            break;

        case 'ticket_notify':
            if (process.env.STAFF_ROLE_ID) {
                await interaction.reply({
                    content: `<@&${process.env.STAFF_ROLE_ID}> este ticket precisa de atencao.`,
                    ephemeral: false
                });
            } else {
                await interaction.reply({
                    content: 'Cargo da staff nao configurado no .env.',
                    ephemeral: true
                });
            }
            break;

        case 'ticket_add':
            if (!interaction.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
                await interaction.reply({
                    content: 'Voce nao tem permissao para adicionar membros.',
                    ephemeral: true
                });
                return;
            }

            const addModal = new ModalBuilder()
                .setCustomId('ticket_add_modal')
                .setTitle('Adicionar Membro');

            const memberInput = new TextInputBuilder()
                .setCustomId('member_id')
                .setLabel('ID do membro ou mencao')
                .setStyle(TextInputStyle.Short)
                .setPlaceholder('ID do usuario ou @usuario')
                .setRequired(true);

            addModal.addComponents(new ActionRowBuilder().addComponents(memberInput));

            await interaction.showModal(addModal);
            break;

        case 'ticket_remove':
            if (!interaction.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
                await interaction.reply({
                    content: 'Voce nao tem permissao para remover membros.',
                    ephemeral: true
                });
                return;
            }

            const removeModal = new ModalBuilder()
                .setCustomId('ticket_remove_modal')
                .setTitle('Remover Membro');

            const removeMemberInput = new TextInputBuilder()
                .setCustomId('remove_member_id')
                .setLabel('ID do membro ou mencao')
                .setStyle(TextInputStyle.Short)
                .setPlaceholder('ID do usuario ou @usuario')
                .setRequired(true);

            removeModal.addComponents(new ActionRowBuilder().addComponents(removeMemberInput));

            await interaction.showModal(removeModal);
            break;

        case 'ticket_call':
            try {
                const voiceChannel = await channel.guild.channels.create({
                    name: `call-${channel.name}`,
                    type: ChannelType.GuildVoice,
                    parent: channel.parent,
                    permissionOverwrites: channel.permissionOverwrites.cache.map(overwrite => ({
                        id: overwrite.id,
                        allow: overwrite.allow,
                        deny: overwrite.deny
                    }))
                });

                await interaction.reply({
                    content: `Canal de voz criado: ${voiceChannel}`,
                    ephemeral: false
                });
            } catch (error) {
                await interaction.reply({
                    content: 'Erro ao criar canal de voz.',
                    ephemeral: true
                });
            }
            break;

        case 'ticket_close':
            if (!interaction.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
                await interaction.reply({
                    content: 'Voce nao tem permissao para fechar tickets.',
                    ephemeral: true
                });
                return;
            }

            await interaction.reply({
                content: 'Fechando ticket em 5 segundos...',
                ephemeral: false
            });

            setTimeout(async () => {
                await channel.delete().catch(error => {
                    console.error('Erro ao deletar canal:', error);
                });
            }, 5000);
            break;
    }
});

client.on('messageCreate', async message => {
    if (message.author.bot) return;
    if (!message.guild) return;

    if (message.content === '!setup-tickets') {
        const welcomeMessage = createWelcomeEmbed();

        await message.channel.send(welcomeMessage);
        await message.delete().catch(() => null);
    }
});

client.login(process.env.DISCORD_TOKEN);
