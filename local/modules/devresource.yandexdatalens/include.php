<?php defined("B_PROLOG_INCLUDED") || die;

use \Bitrix\Main\Loader;

/** Telegram bot devresource.yandexdatalens and YandexDatalens constants**/
define("TELEGRAM_YD_BOT_TOKEN", $_ENV["telegram_yd_bot_token"]);
define("DL_EMBED_SERVISE", $_ENV["dl_embed_service"]);
define("LEAD_TIME_REPORT_EMBED_ID", $_ENV["lead_time_report_embed_id"]);
define("NIKOLAI_TELEGRAM_CHAT_ID", $_ENV["nikolai_telegram_chat_id"]);
define("PAVEL_TELEGRAM_CHAT_ID", $_ENV["pavel_telegram_chat_id"]);
define("MAX_TELEGRAM_CHAT_ID", $_ENV["max_telegram_chat_id"]);


Loader::registerAutoloadClasses(
    "devresource.yandexdatalens",
    ["Devresource\YandexDatalens\Classes\TelegramLog" => "lib/classes/telegramlog.php"]
);
