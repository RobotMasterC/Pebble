import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});


app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`Welcome <@${event.user}>!`);
    }
});

app.message(/fish/i, async ({ message, say }) => {
    if (message.subtype === undefined) {
        await say(`<@${message.user}> Did you say fish? I like fish you should give me some fish because I like fish`);
    }
});

app.command("/fish-generator", async ({ command, ack, respond }) => {
    await ack();

    const replies = ["🐟", "🐟 🐟", "🐟 🐟 🐟"];
    const reply = replies[Math.floor(Math.random() * replies.length)];

    await respond({
        response_type: "in_channel",
        text: `<@${command.user_id}> ${reply}`,
    });
});

export default { fetch: receiver.fetch };