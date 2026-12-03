АДИНА САЙТЫ + TELEGRAM ЖООПТОРУ

Файлдар:
- adina_apology.html — сайт
- server.js — Telegram'га жооп жөнөтүүчү чакан сервер

1) Telegram'да @BotFather аркылуу /newbot жиберип, бот түз. Ал берген BOT_TOKEN'ди сакта.
2) Өзүңдүн ботуңа кирип /start бас.
3) CHAT_ID алуу үчүн браузерден төмөнкү даректи ач:
   https://api.telegram.org/bot<BOT_TOKEN>/getUpdates
   Жооптон message.chat.id санын тап. Токенди эч кимге көрсөтпө.
4) Node.js 18+ орнотулган серверге эки файлды жүктө.
5) Серверде төмөнкү environment variables орнот:
   BOT_TOKEN = BotFather берген токен
   CHAT_ID = сенин Telegram chat id'иң
6) `node server.js` иштет. Сайт ошол серверден ачылсын. Netlify Drop сыяктуу жөн гана статикалык хостинг /api/answers endpoint'ин иштетпейт.
7) Сайттын жалпы HTTPS URL'инен QR-код жаса.

Экинчи сырсөз:
adina_apology.html ичиндеги SECOND_PASSWORD = "ADINA2026" сапты өзгөрт.

ЭСКЕРТҮҮ:
- Бул кирүү экрандары чыныгы 2FA/коопсуздук эмес, жөн гана сайттагы оюн элементтери.
- Туулган күн жана гүл тууралуу маалыматты Адина өзү билип туруп киргизип, жөнөтүүнү басканда гана Telegram'га келет.
- Telegram BOT_TOKEN'ди HTML файлына эч качан жазба. Ал server.js иштеген сервердин environment variable'инде гана турушу керек.
