import { InlineKeyboard } from "grammy";
import { findHero } from "../utils/heroes.js";

const userSessions = new Map();

function heroMenu(heroName) {
  return new InlineKeyboard()
    .text("📖 Guide", "guide")
    .text("🎮 How to play", "howto")
    .row()
    .text("📜 Storyline", "storyline")
    .text("🎯 Give Steam ID", "steamid");
}

export function registerHeroCommands(bot) {
  bot.command("start", (ctx) => {
    userSessions.delete(ctx.from.id);
    ctx.reply("Tell me your hero name:");
  });

  bot.on("message:text", async (ctx, next) => {
    const text = ctx.message.text.trim();

    if (text.startsWith("/")) {
      await next();
      return;
    }

    const userId = ctx.from.id;

    if (!userSessions.has(userId)) {
      const hero = findHero(text);

      if (!hero) {
        await ctx.reply(
          `"${text}" is not a valid Dota 2 hero.\n\nPlease send a real hero name (e.g. Pudge, Invoker, Shadow Fiend or SF).`
        );
        return;
      }

      userSessions.set(userId, { heroName: hero.name });

      await ctx.reply(`Got it — ${hero.name}! What do you want to know?`, {
        reply_markup: heroMenu(hero.name),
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
    await ctx.reply(
      "Send me your Steam ID and I'll match you with someone at your rank!"
    );
  });
}
