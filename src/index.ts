import { Telegraf, Markup } from "telegraf";
import * as dotenv from "dotenv";
import fs from "fs";
import path from "path";

dotenv.config();

const bot = new Telegraf(process.env.BOT_TOKEN as string);

// ✅ Путь к PDF
const pdfPath = path.join(process.env.HOME || "", "Desktop", "Algoritms_2018.pdf");

// ✅ Список алгоритмов
const algorithms = [
  { title: "Клиническая смерть", page: 9 },
  { title: "Асистолия", page: 10 },
  { title: "Фибрилляция желудочков", page: 11 },
  { title: "Электрическая активность без пульса", page: 12 },
  { title: "Сердечно-легочная реанимация у детей", page: 13 },
  { title: "Шок", page: 14 },
  { title: "Травматический шок", page: 17 },
  { title: "Геморрагический шок", page: 20 },
  { title: "Ожоговый шок", page: 22 },
  { title: "Анафилактический шок", page: 24 },
  { title: "Инфекционно-токсический шок", page: 26 },
  { title: "Политравма", page: 28 },
  { title: "ОДН (острая дыхательная недостаточность)", page: 32 },
  { title: "Общее охлаждение", page: 35 },
  { title: "Отморожение", page: 36 },
  { title: "Перегревание", page: 38 },
  { title: "Странгуляционная асфиксия", page: 39 },
  { title: "Поражение электрическим током", page: 40 },
  { title: "Синдром длительного сдавления", page: 42 },
  { title: "Утопление", page: 44 },
  { title: "Ожоги", page: 46 },
  { title: "Повышение АД (гипертонический криз)", page: 50 },
  { title: "Тромбоз и эмболия брыжеечных сосудов", page: 55 },
  { title: "Острые венозные тромбозы", page: 56 },
  { title: "Острая ишемия конечностей", page: 57 },
  { title: "Острый коронарный синдром", page: 58 },
  { title: "Аритмии", page: 62 },
  { title: "Кардиогенный отек легких", page: 70 },
  { title: "Истинный кардиогенный шок", page: 72 },
  { title: "ТЭЛА", page: 74 },
  { title: "Расслоение аневризмы аорты", page: 76 },
  { title: "Кома", page: 78 },
  { title: "Судорожный синдром", page: 81 },
  { title: "ОНМК", page: 84 },
  { title: "Гипогликемия", page: 87 },
  { title: "Гипергликемия", page: 88 },
  { title: "Острые отравления", page: 89 },
  { title: "Гематурия", page: 98 },
  { title: "Почечная колика", page: 99 },
  { title: "Носовое кровотечение", page: 102 },
  { title: "Отит", page: 103 },
  { title: "Ожоги глаз", page: 104 },
  { title: "Бронхиальная астма", page: 140 },
  { title: "Пневмония", page: 138 },
  { title: "Менингококковая инфекция у детей", page: 142 },
  { title: "Острый стенозирующий ларинготрахеит", page: 144 },
  { title: "Лихорадка", page: 148 },
];

// ✅ Пагинация
const PAGE_SIZE = 10;
function getPage(page: number) {
  const start = (page - 1) * PAGE_SIZE;
  const items = algorithms.slice(start, start + PAGE_SIZE);
  const buttons = items.map(a => [Markup.button.callback(a.title, `alg_${a.page}`)]);

  const controls = [];
  if (page > 1) controls.push(Markup.button.callback("⬅️ Назад", `page_${page - 1}`));
  if (start + PAGE_SIZE < algorithms.length) controls.push(Markup.button.callback("➡️ Далее", `page_${page + 1}`));

  return Markup.inlineKeyboard([...buttons, controls]);
}

// ✅ Команды
bot.start(ctx =>
  ctx.reply(
    "👋 Привет! Я бот для быстрого поиска алгоритмов СМП из справочника.\nВыберите категорию или воспользуйтесь меню ниже:",
    getPage(1)
  )
);

bot.action(/page_(\d+)/, ctx => {
  const page = parseInt(ctx.match[1]);
  ctx.editMessageReplyMarkup(getPage(page).reply_markup);
});

bot.action(/alg_(\d+)/, async ctx => {
  const page = parseInt(ctx.match[1]);
  await ctx.answerCbQuery();
  await ctx.replyWithDocument({ source: pdfPath }, { caption: `📄 Алгоритм: страница ${page}` });
});

bot.command("help", ctx => {
  ctx.reply("ℹ️ Просто выбери нужный алгоритм из списка ниже. Если не нашёл — листай страницы ➡️⬅️");
});

bot.launch();
console.log("✅ stepspeedhelp_bot запущен");
