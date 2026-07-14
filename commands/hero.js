// commands/hero.js
import { InlineKeyboard } from "grammy";

const userSessions = new Map();

export function registerHeroCommands(bot) {
  bot.command("start", (ctx) => {
    ctx.reply("Tell me your hero name:");
  });

  bot.on("message:text", async (ctx, next) => {
    const userId = ctx.from.id;

    if (!userSessions.has(userId)) {
      const heroName = ctx.message.text;
      userSessions.set(userId, { heroName });

      const menu = new InlineKeyboard()
        .text("📖 Guide", "guide")
        .text("🎮 How to play", "howto")
        .row()
        .text("📜 Storyline", "storyline")
        .text("🎯 Give Steam ID", "steamid");

      await ctx.reply(`Got it — ${heroName}! What do you want to know?`, {
        reply_markup: menu,
      });
      return;
    }

    await next();
  });

  bot.callbackQuery("guide", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply("Here's the guide: [add guide content]");
  });

  bot.callbackQuery("howto", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply("Here's how to play: [add instructions]");
  });

  bot.callbackQuery("storyline", async (ctx) => {
    await ctx.answerCallbackQuery();
    const heroName = userSessions.get(ctx.from.id)?.heroName || "your hero";
    await ctx.reply(`Storyline for ${heroName}: [add link]`);
  });

  bot.callbackQuery("steamid", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply("Send me your Steam ID and I'll match you with someone at your rank!");
  });
}