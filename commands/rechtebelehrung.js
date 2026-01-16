const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/admin");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("rechtebelehrung")
    .setDescription("Rechtebelehrung")
    .addStringOption(option =>
      option.setName("text").setDescription("Text").setRequired(true)
    ),

  async execute(interaction) {
    if (!isAdmin(interaction.member)) {
      return interaction.reply({ content: "❌ Keine Rechte.", ephemeral: true });
    }

    const embed = new EmbedBuilder()
      .setTitle("⚖️ Rechte-Belehrung")
      .setDescription(interaction.options.getString("text"))
      .setColor("Blue")
      .setFooter({ text: "Landespolizei Düsseldorf" });

    await interaction.reply({ embeds: [embed] });
  },
};
