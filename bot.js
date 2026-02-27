const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, PermissionsBitField } = require('discord.js');

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

// GÜVENLİK: Railway Variables kısmına girilecekler
const TOKEN = process.env.TOKEN; 
const CATEGORY_ID = process.env.CATEGORY_ID;1325063944154382336
const ADMIN_ROLE_ID = process.env.ADMIN_ROLE_ID;1476917421682982984

// GÖRSEL LİNKİ (Attığın fotoğraflardaki #ZENTY banner'ı)
// Eğer link kırılırsa burayı kendi yüklediğin resim linkiyle değiştirirsin.
const BANNER_URL = 'https://r.resimlink.com/mX7E6_Iu.png'; 

client.once('ready', () => {
    console.log(`${client.user.tag} Aktif! Xerion Support Sistemi Hazır.`);
});

// 1. ADIM: !setup Komutu (İlk attığın fotoğraftaki menü)
client.on('messageCreate', async (message) => {
    if (message.content === '!setup' && message.member.permissions.has(PermissionsBitField.Flags.Administrator)) {
        
        const setupEmbed = new EmbedBuilder()
            .setColor(0x000000)
            .setAuthor({ name: 'Xerion Support System', iconURL: client.user.displayAvatarURL() })
            .setDescription(`
**DESTΕK SİSTEMİ**
:6143meongfight: ・ **DESTΕK SİSTEMİ**: Monday
:6143meongfight: ・ **DESTΕK BİLGİ**: # | 📩 | [başvuru]

:gzlk: ・ **GΕNΕL DESTΕK**: *Genel olarak desteğe ihtiyacınız varsa bu kategoriyi seçebilirsiniz.*

:6143meongfight: ・ **MÜLAKΑΑT DESTΕK**: *Mülakat için bu kategoriyi seçebilirsiniz.*

:6143meongfight: ・ **ŞİKΑYΕT DESTΕK**: *Şikayet için bu kategoriyi seçebilirsiniz.*

📝 **Not:** Her kategoride sadece bir ticket açabilirsiniz.
            `)
            .setImage(BANNER_URL) // Fotoğraftaki büyük #ZENTY resmi
            .setFooter({ text: 'Xerion Was Here', iconURL: message.guild.iconURL() });

        const buttons = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId('genel').setLabel('GENEL DESTEK').setEmoji('👽').setStyle(ButtonStyle.Primary),
            new ButtonBuilder().setCustomId('mulakat').setLabel('MÜLAKAT DESTEK').setEmoji('☕').setStyle(ButtonStyle.Primary),
            new ButtonBuilder().setCustomId('sikayet').setLabel('ŞİKAYET DESTEK').setEmoji('😡').setStyle(ButtonStyle.Danger)
        );

        await message.channel.send({ embeds: [setupEmbed], components: [buttons] });
    }
});

// 2. ADIM: Buton Etkileşimleri (Diğer fotoğraflardaki tüm detaylar)
client.on('interactionCreate', async (interaction) => {
    if (!interaction.isButton()) return;

    if (['genel', 'mulakat', 'sikayet'].includes(interaction.customId)) {
        const typeLabels = { 'genel': 'GENEL DESTEK', 'mulakat': 'MÜLAKAT', 'sikayet': 'ŞİKAYET' };

        // Ticket Kanalı Oluşturma
        const ticketChannel = await interaction.guild.channels.create({
            name: `${interaction.user.username}-${interaction.customId}`,
            type: ChannelType.GuildText,
            parent: CATEGORY_ID,
            permissionOverwrites: [
                { id: interaction.guild.id, deny: [PermissionsBitField.Flags.ViewChannel] },
                { id: interaction.user.id, allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages] },
                { id: ADMIN_ROLE_ID, allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages] },
            ],
        });

        // FOTO 2: Sadece açan kişiye giden bilgi mesajı
        const infoEmbed = new EmbedBuilder()
            .setColor(0x000000)
            .setAuthor({ name: '— DESTEK SİSTEMİ' })
            .setDescription(`
:6143meongfight: ・ **OYUNCU:** ${interaction.user}
:6143meongfight: ・ **DESTEK KANALI:** ${ticketChannel}
:6143meongfight: ・ **DESTEK KATEGORİSİ:** ${typeLabels[interaction.customId]}
🕙 ・ **TARİH:** ${new Date().toLocaleString('tr-TR')}
            `);
        
        await interaction.reply({ embeds: [infoEmbed], ephemeral: true });

        // FOTO 3: Kanal içindeki ana karşılama
        const mainEmbed = new EmbedBuilder()
            .setColor(0x000000)
            .setAuthor({ name: '— DESTEK SİSTEMİ' })
            .setThumbnail(interaction.user.displayAvatarURL()) // Açan kişinin profil resmi
            .setDescription(`
:6143meongfight: ・ *Lütfen yetkililerimizin mesaj yazmasını beklemeden sorununuzu anlatınız.*

:6143meongfight: ・ **DESTEK ACAN:** ${interaction.user}
:6143meongfight: ・ **DESTEK KATEGORİSİ:** ${typeLabels[interaction.customId]}
            `)
            .setImage(BANNER_URL); // Kanal içindeki banner resmi

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId('close').setLabel('• KAPAT').setEmoji('🔒').setStyle(ButtonStyle.Secondary),
            new ButtonBuilder().setCustomId('claim').setLabel('• DEVRAL').setEmoji('🔗').setStyle(ButtonStyle.Success),
            new ButtonBuilder().setCustomId('add').setLabel('• KULLANICI EKLE').setEmoji('✅').setStyle(ButtonStyle.Primary)
        );

        await ticketChannel.send({ content: `${interaction.user} | <@&${ADMIN_ROLE_ID}>`, embeds: [mainEmbed], components: [row] });

        // FOTO 4: Mavi çizgili hoş geldiniz mesajı
        const welcomeEmbed = new EmbedBuilder()
            .setColor(0x3498db)
            .setAuthor({ name: 'Ticket sisteme hoş geldiniz!', iconURL: 'https://e7.pngegg.com/pngimages/273/193/png-clipart-ticket-cinema-computer-icons-ticket-miscellaneous-angle.png' })
            .setDescription(`
🐱 ・ Sorununuz veya isteğinizi detaylı bir şekilde açıklayın
:6143meongfight: ・ Yetkili ekibimiz en kısa sürede size yardımcı olacak
🐱 ・ Lütfen sabırlı olun ve saygılı bir dil kullanın
            `)
            .setFooter({ text: `Xerion Was Here • bugün saat ${new Date().getHours()}:${new Date().getMinutes()}` });

        await ticketChannel.send({ embeds: [welcomeEmbed] });

        // FOTO 5: Kalın Başvuru Formu (Sadece Mülakat ise)
        if (interaction.customId === 'mulakat') {
            await ticketChannel.send({ 
                content: `**YAŞINIZ :\nFİVEM SAATİ :\nMD BANLI MISIN :\nORTALAMA KAÇ FPS ALIYORSUN :\nMD KILL POV ZORUNLU 5-10 TANE :\nKEFİLİNİZ VARMI VARSA ETİKETLEYİN :\nDAHA ÖNCE HANGİ EKİPLERDE OYNADIN :**`
            });
        }
    }

    // Buton İşlevleri (Kapatma/Devralma)
    if (interaction.customId === 'close') {
        if (!interaction.member.roles.cache.has(ADMIN_ROLE_ID)) return interaction.reply({ content: 'Yetkin yok!', ephemeral: true });
        await interaction.reply('Ticket kapatılıyor...');
        setTimeout(() => interaction.channel.delete().catch(() => {}), 3000);
    }

    if (interaction.customId === 'claim') {
        if (!interaction.member.roles.cache.has(ADMIN_ROLE_ID)) return interaction.deferUpdate();
        await interaction.channel.send(`✅ **Ticket ${interaction.user} tarafından devralındı!**`);
        await interaction.deferUpdate();
    }
});

client.login(TOKEN);
