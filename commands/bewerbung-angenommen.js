const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/adminza2");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("bewerbung-angenommen")
    .setDescription("Amtliche Mitteilung – Bewerbung angenommen")
    .addUserOption(o =>
      o.setName("ping_bewerber")
        .setDescription("Pinge den Bewerber")
        .setRequired(true))
    .addRoleOption(o =>
      o.setName("angenommen")
        .setDescription("Angenommen/abgelehnt")
        .setRequired(false)),

  async execute(interaction) {
    if (!isAdmin(interaction.member))
      return interaction.reply({ content: "❌ Keine Berechtigung.", ephemeral: true });

    const embed = new EmbedBuilder()
      .setTitle("✅ Amtliche Mitteilung – Annahme der Bewerbung")
      .setColor("Green")
      .setDescription(
`Sehr geehrte Bewerberin, sehr geehrter Bewerber,

nach abschließender Prüfung Ihrer eingereichten Bewerbungsunterlagen teilen wir Ihnen hiermit mit, dass Ihre Bewerbung für den Polizeivollzugsdienst bei der **Landespolizei Nordrhein-Westfalen** erfolgreich berücksichtigt wurde.

Sie erfüllen die formalen sowie persönlichen Voraussetzungen für die Fortsetzung des Auswahl- und Einstellungsverfahrens. Die weiteren Schritte erfolgen gemäß den geltenden Verwaltungsvorschriften und werden Ihnen gesondert mitgeteilt.

Bitte stellen Sie sicher, dass Sie für zukünftige Kontaktaufnahmen erreichbar sind und angeforderte Unterlagen fristgerecht einreichen.

Wir gratulieren Ihnen zum erfolgreichen Abschluss dieses Verfahrensabschnitts.

Mit freundlichen Grüßen  

**${interaction.user}**  
Dezernat Zentrale Aufgaben 2  
Personalwesen
`)
      .setFooter({ text: "Amtliche Mitteilung – ohne Unterschrift gültig" });

    await interaction.reply({
      content: `${interaction.options.getRole("angenommen")} ${interaction.options.getRole("angenommen") ?? ""}`,
      embeds: [embed],
    });
  },
};
