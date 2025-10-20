<?php

namespace Devresource\Components;

use  DevResource\YandexDatalens\Classes\TelegramLog,
    \Bitrix\Main\Localization\Loc,
    \Bitrix\Main\Config\Option,
    \Bitrix\Main\Application,
    \Bitrix\Main\Loader;

class YandexDatalensReportsComponents extends \CBitrixComponent
{
    public $moduleId = "devresource.yandexdatalens";

    public function executeComponent()
    {
        Loader::includeModule($this->moduleId);

        $tokenFile = Application::getDocumentRoot() . "/local/modules/devresource.yandexdatalens/logs/token";

        if (file_exists($tokenFile)) {
            $token = file_get_contents($tokenFile);
            $this->arResult["TOKEN"] = trim($token);

        } else {
            $this->arResult["TOKEN"] = "";

            TelegramLog::telegramLog(
                Loc::getMessage(
                    "DEVRESOURCE_YD_COMPONENT_TOKEN_NOT_FOUND",
                    [
                        "#DATE_AND_TIME#" => date("d-m-Y H:i:s"),
                    ]
                )
            );
        }


        $defaultOptions = require Application::getDocumentRoot() . "/local/modules/".$this->moduleId."/install/default_options.php";
        $currentArRights = explode(",",Option::get($this->moduleId, $defaultOptions["USER_RIGHTS_FIELD_NAME"]));

        global $USER;
        $currentUserId = (int)$USER->GetID();

        if (!in_array($currentUserId, $currentArRights)) {
            ShowError(Loc::getMessage("DEVRESOURCE_YD_COMPONENT_ACCESS_DENIED_MSG"));
            return;
        }

        $this->includeComponentTemplate();
    }
}