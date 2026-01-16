const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/adminza2");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("bewerbung-abgelehnt")
    .setDescription("Amtliche Mitteilung – Bewerbung abgelehnt")
    .addUserOption(o => o.setName("ping_bewerber").setDescription("Pinge den Bewerber").setRequired(true))
    .addRoleOption(o => o.setName("abgelehnt").setDescription("Abgelehnt").setRequired(false)),

  async execute(interaction) {
    if (!isAdmin(interaction.member))
      return interaction.reply({ content: "❌ Keine Berechtigung.", ephemeral: true });

    const embed = new EmbedBuilder()
      .setTitle("❌ Amtliche Mitteilung – Ablehnung der Bewerbung")
      .setColor("Red")
      .setDescription(
`Sehr geehrte Bewerberin, sehr geehrter Bewerber,

nach sorgfältiger Prüfung Ihrer Bewerbungsunterlagen müssen wir Ihnen mitteilen, dass Ihre Bewerbung für den Polizeivollzugsdienst leider nicht berücksichtigt werden kann.

Die Entscheidung erfolgte unter Beachtung der geltenden Auswahlkriterien sowie der internen Vorgaben. Wir bitten um Verständnis, dass aus verwaltungsrechtlichen Gründen keine weitergehenden Auskünfte zum Entscheidungsprozess erteilt werden können.

Wir danken Ihnen für Ihr Interesse an der Landespolizei Nordrhein-Westfalen und wünschen Ihnen für Ihren weiteren beruflichen Werdegang alles Gute.

Mit freundlichen Grüßen  

**${interaction.user}**  
Dezernat Zentrale Aufgaben 2  
Personalwesen
`)
      .setFooter({ text: "Amtliche Mitteilung – ohne Unterschrift gültig" });

    await interaction.reply({
      content: `${interaction.options.getRole("abgelehnt")} ${interaction.options.getRole("abgelehnt") ?? ""}`,
      embeds: [embed],
    });
  },
};
