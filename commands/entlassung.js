const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const isAdmin = require("../utils/adminza2");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("entlassung")
    .setDescription("Entlassung")
    .addStringOption(option =>
      option.setName("text").setDescription("Text").setRequired(true)
    ),

  async execute(interaction) {
    if (!isAdmin(interaction.member)) {
      return interaction.reply({ content: "❌ Keine Rechte.", ephemeral: true });
    }

    const embed = new EmbedBuilder()
      .setTitle("❌ Entlassung")
      .setDescription(interaction.options.getString("text"))
      .setColor("Red")
      .setFooter({ text: "Landespolizei Düsseldorf" });

    await interaction.reply({ embeds: [embed] });
  },
};
