import "dotenv/config";
import { Bot } from "grammy";

if (!process.env.BOT_TOKEN) {
  throw new Error("BOT_TOKEN must be provided!");
}

const bot = new Bot(process.env.BOT_TOKEN);

const jokes = [
  "Чому програмісти люблять темну тему? Бо світло притягує багів.",
  "Скільки програмістів потрібно, щоб змінити лампочку? Жодного, це апаратна проблема.",
  "Дружина каже програмісту: «Сходи в магазин, купи хліба. Якщо будуть яйця — візьми десяток». Програміст приходить з 10 хлібинами.",
  "!false — це смішно, бо це правда.",
  "У світі є 10 типів людей: ті, хто розуміє двійкову систему, і ті, хто ні.",
];

bot.command("start", (ctx) =>
  ctx.reply(
    "Привіт! Я Telegram-бот на базі Bun та grammY.\n\n" +
      "Я вмію працювати в режимі ехо-відповіді та маю спеціальні команди.\n" +
      "Використовуй /help, щоб побачити список усіх можливостей."
  )
);

bot.command("help", (ctx) =>
  ctx.reply(
    "Ось список доступних команд:\n" +
      "/start - Початок роботи та опис\n" +
      "/help - Список усіх команд\n" +
      "/joke - Випадковий анекдот про програмістів"
  )
);

bot.command("joke", (ctx) => {
  const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
  return ctx.reply(randomJoke);
});

bot.on("message:text", async (ctx) => {
  const text = ctx.message.text.toLowerCase();

  if (text === "привіт" || text === "hello") {
    return ctx.reply("Привіт! Чим можу допомогти?");
  }

  if (text === "help") {
    return ctx.reply("Будь ласка, використовуй команду зі слешем: /help");
  }

  await ctx.reply(`Я отримав твоє повідомлення: ${ctx.message.text}`);
});

console.log("Бот запускається...");

bot.start().catch((err) => {
  console.error("Помилка при запуску бота:", err);
});

console.log("Бот успішно запущений!");
