const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/adminleitung");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("dokumente")
    .setDescription("Dokumente")
    .addStringOption(option =>
      option.setName("text").setDescription("Text").setRequired(true)
    ),

  async execute(interaction) {
    if (!isAdmin(interaction.member)) {
      return interaction.reply({ content: "❌ Keine Rechte.", ephemeral: true });
    }

    const embed = new EmbedBuilder()
      .setTitle("📂 Dokumente")
      .setDescription(interaction.options.getString("text"))
      .setColor("Blue")
      .setFooter({ text: "Landespolizei Düsseldorf" });

    await interaction.reply({ embeds: [embed] });
  },
};
