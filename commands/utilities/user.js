const {SlashCommandBuilder} = require("discord.js")

module.exports = {
    data : new SlashCommandBuilder().setName("user").setDescription("Greet user"),
    async execute(interaction){
        await interaction.reply(`Hii ${interaction.user.username} who has joined on ${interaction.member.joinedAt}`)
    }
}