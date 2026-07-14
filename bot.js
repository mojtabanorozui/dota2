import dotenv from "dotenv";
dotenv.config({ path: "./config/.env" });

import { Bot } from "grammy";
import { SocksProxyAgent } from "socks-proxy-agent";
import { registerHeroCommands } from "./commands/hero.js";

const agent = new SocksProxyAgent("socks5://127.0.0.1:10808");

const bot = new Bot(process.env.BOT_TOKEN, {
  client: {
    baseFetchConfig: {
      agent: agent,
      compress: true,
    },
  },
});

registerHeroCommands(bot);

bot.catch((err) => console.error("Bot error:", err));

bot.start();
console.log("Bot is running...");