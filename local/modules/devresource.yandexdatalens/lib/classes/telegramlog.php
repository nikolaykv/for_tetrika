<?php

namespace DevResource\YandexDatalens\Classes;


class TelegramLog
{
    protected static $telegramBotToken = TELEGRAM_YD_BOT_TOKEN;

    protected static $telegramChatIds = [
        NIKOLAI_TELEGRAM_CHAT_ID,
    ];

    public static function telegramLog($data)
    {
        header("Content-Type: text/html; charset=utf-8");

        foreach (self::$telegramChatIds as $chat) {

            $ch = curl_init();

            $ch_post = [
                CURLOPT_URL => "https://api.telegram.org/bot".self::$telegramBotToken."/sendMessage",
                CURLOPT_POST => TRUE,
                CURLOPT_RETURNTRANSFER => TRUE,
                CURLOPT_TIMEOUT => 10,
                CURLOPT_POSTFIELDS => [
                    "chat_id" => $chat,
                    "parse_mode" => "html",
                    "text" => $data,
                ]
            ];

            curl_setopt_array($ch, $ch_post);
            curl_exec($ch);
        }
    }
}