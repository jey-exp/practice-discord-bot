require("dotenv").config();
const fs = require('node:fs');
const path = require('node:path');
const { Client, GatewayIntentBits, Events, Collection } = require('discord.js');

const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.GuildMembers,
      GatewayIntentBits.MessageContent
    ]
  });

// client.on('ready', () => {
//   console.log(`Logged in as ${client.user.tag}!`);
// });

client.commands = new Collection();

//login to discord gateway
client.login(process.env.CLIENT_TOKEN);

//on ready log 
client.once(Events.ClientReady , readyClient => {
    console.log(`Ready ${readyClient.user.tag}`);
})

client.on('messageCreate', msg => {
     if (msg.content === 'Hello') {
       msg.reply(`Hello ${msg.author.username}`);
       console.log("Messaged hello");
     }
});


const foldersPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
	const commandsPath = path.join(foldersPath, folder);
	const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
	for (const file of commandFiles) {
		const filePath = path.join(commandsPath, file);
		const command = require(filePath);
		if ('data' in command && 'execute' in command) {
			client.commands.set(command.data.name, command);
		} else {
			console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
		}
	}
}
client.on(Events.InteractionCreate, async interaction => {
	if (!interaction.isChatInputCommand()) return;

	const command = interaction.client.commands.get(interaction.commandName);

	if (!command) {
		console.error(`No command matching ${interaction.commandName} was found.`);
		return;
	}

	try {
		await command.execute(interaction);
	} catch (error) {
		console.error(error);
		if (interaction.replied || interaction.deferred) {
			await interaction.followUp({ content: 'There was an error while executing this command!', flags: MessageFlags.Ephemeral });
		} else {
			await interaction.reply({ content: 'There was an error while executing this command!', flags: MessageFlags.Ephemeral });
		}
	}
});
    
client.on("guildMemberAdd" , member=>{
    const channel = member.guild.channels.cache.get(process.env.GUILD_ID);
    if(!channel){
        return;
    }
    channel.send(`Welcome board ${member.user.displayName}`);
})