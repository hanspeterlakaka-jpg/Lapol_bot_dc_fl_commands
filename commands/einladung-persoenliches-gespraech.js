const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/adminza2");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("einladung-gespraech")
    .setDescription("Amtliche Mitteilung – Einladung zum persönlichen Gespräch")

    .addUserOption(option =>
      option
        .setName("ping_bewerber")
        .setDescription("Pinge den Bewerber")
        .setRequired(true)
    )

    .addRoleOption(option =>
      option
        .setName("angenommen_abgelehnt")
        .setDescription("Angenommen/abgelehnt")
        .setRequired(false)
    ),

  async execute(interaction) {
    if (!isAdmin(interaction.member)) {
      return interaction.reply({
        content: "❌ Keine Berechtigung.",
        ephemeral: true,
      });
    }

    const dienstgrad = interaction.options.getRole("dienstgrad");
    const za2 = interaction.options.getRole("za2_rang");

    const embed = new EmbedBuilder()
      .setTitle("📨 Amtliche Mitteilung – Einladung zum persönlichen Gespräch")
      .setColor("Blue")
      .setDescription(
`Sehr geehrte Bewerberin, sehr geehrter Bewerber,

im Rahmen des laufenden Bewerbungsverfahrens für den Polizeivollzugsdienst laden wir Sie hiermit zu einem persönlichen Gespräch ein.

Dieses Gespräch dient der abschließenden Beurteilung Ihrer persönlichen, charakterlichen und fachlichen Eignung.

Der genaue Termin sowie weitere organisatorische Hinweise werden Ihnen gesondert übermittelt.

Mit freundlichen Grüßen  

**${interaction.user}**  
Dezernat Zentrale Aufgaben 2  
Personalwesen
`
      )
      .setFooter({ text: "Amtliche Mitteilung – ohne Unterschrift gültig" });

    await interaction.reply({
      content: `${dienstgrad} ${za2 ? za2 : ""}`,
      embeds: [embed],
    });
  },
};
