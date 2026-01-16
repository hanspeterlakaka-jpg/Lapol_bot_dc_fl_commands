const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/adminza2");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ausschluss-bewerbungsverfahren")
    .setDescription("Amtliche Mitteilung – Ausschluss Bewerbungsverfahren")
    .addUserOption(o => o.setName("ping_bewerber").setDescription("Pinge den Bewerber").setRequired(true))
    .addRoleOption(o => o.setName("angenommen_abgelehnt").setDescription("Angenommen/abgelehnt").setRequired(false)),

  async execute(interaction) {
    if (!isAdmin(interaction.member))
      return interaction.reply({ content: "❌ Keine Berechtigung.", ephemeral: true });

    const embed = new EmbedBuilder()
      .setTitle("⛔ Amtliche Mitteilung – Ausschluss aus dem Bewerbungsverfahren")
      .setColor("DarkRed")
      .setDescription(
`Sehr geehrte Bewerberin, sehr geehrter Bewerber,

hiermit teilen wir Ihnen mit, dass Sie aufgrund festgestellter Abweichungen von den geltenden Einstellungsvoraussetzungen aus dem laufenden Bewerbungsverfahren ausgeschlossen wurden.

Die Entscheidung ist abschließend und erfolgt unter strenger Beachtung der verwaltungsinternen Vorgaben.

Mit freundlichen Grüßen  

**${interaction.user}**  
Dezernat Zentrale Aufgaben 2  
Personalwesen
`)
      .setFooter({ text: "Amtliche Mitteilung – ohne Unterschrift gültig" });

    await interaction.reply({
      content: `${interaction.options.getRole("dienstgrad")} ${interaction.options.getRole("za2_rang") ?? ""}`,
      embeds: [embed],
    });
  },
};
