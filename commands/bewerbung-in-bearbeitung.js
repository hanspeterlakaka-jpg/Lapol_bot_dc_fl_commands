const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/adminza2");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("bewerbung-in-bearbeitung")
    .setDescription("Amtliche Mitteilung – Bewerbung in Bearbeitung")
    .addUserOption(o => o.setName("ping_bewerber").setDescription("Pinge den Bewerber").setRequired(true))
    .addRoleOption(o => o.setName("angenommen_abgelehnt").setDescription("Angenommen/abgelehnt").setRequired(false)),

  async execute(interaction) {
    if (!isAdmin(interaction.member))
      return interaction.reply({ content: "❌ Keine Berechtigung.", ephemeral: true });

    const embed = new EmbedBuilder()
      .setTitle("🕒 Amtliche Mitteilung – Bewerbung in Bearbeitung")
      .setColor("Yellow")
      .setDescription(
`Sehr geehrte Bewerberin, sehr geehrter Bewerber,

Ihre Bewerbung befindet sich derzeit in der laufenden Bearbeitung durch die zuständige Organisationseinheit der Landespolizei Nordrhein-Westfalen.

Die Prüfung erfolgt gemäß den geltenden verwaltungsinternen Richtlinien. Bitte sehen Sie während dieser Phase von Rückfragen ab, sofern keine gesonderte Aufforderung erfolgt.

Über den weiteren Verlauf werden Sie rechtzeitig informiert.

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
