const {SlashCommandBuilder} = require("discord.js")

module.exports = {
    data : new SlashCommandBuilder().setName("ping").setDescription("A ping test"),
    async execute(interaction){
        await interaction.reply("Pong!");
    }
}