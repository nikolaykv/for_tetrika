<?php defined("B_PROLOG_INCLUDED") || die;

use \Bitrix\Main\Loader,
    \Bitrix\Main\UserTable,
    \Bitrix\Main\Application,
    \Bitrix\Main\Localization\Loc,
    \Bitrix\Main\Entity\ExpressionField;

global $APPLICATION, $USER;

if (!$USER->IsAdmin()) return;

$module_id = "devresource.yandexdatalens";
Loader::includeModule($module_id);

$cDBResult = UserTable::getList([
    "filter" => [
        "ACTIVE" => "Y",
        "!=EMAIL" => null,
        "!=LAST_LOGIN" => null,
        "=LID" => "s1",
        "!=BX_USER_ID" => null,
        "=BLOCKED" => "N",
    ],
    "select" => ["ID", "EMAIL", "USER_FULL_NAME"],
    "group" => ["ID", "EMAIL", "USER_FULL_NAME"],
    "runtime" => [new ExpressionField("USER_FULL_NAME", "CONCAT_WS(' ', %s, %s)", ["NAME", "LAST_NAME"])],
    "cache" => ["ttl" => 3600, "cache_joins" => true]
]);


while ($item = $cDBResult->fetch()) {
    $arData["options"][$item["ID"]] = $item["USER_FULL_NAME"];
}

$tabs = [
    [
        "DIV" => "users_settings",
        "TAB" => Loc::getMessage("DEVRESOURCE_YD_MODULE_OPTIONS_TAB_NAME"),
        "TITLE" => Loc::getMessage("DEVRESOURCE_YD_MODULE_OPTIONS_TAB_TITLE")
    ]
];


$defaultOptions = require Application::getDocumentRoot() . "/local/modules/".$module_id."/install/default_options.php";

$userOptions = [
    "users" => [
        "Параметры отображения отчёта", // Вкладка
        [
            $defaultOptions["USER_RIGHTS_FIELD_NAME"], // Имя поля
            Loc::getMessage("DEVRESOURCE_YD_MODULE_OPTIONS_USER_RIGHTS_FIELD_NAME_TITLE").":", // Подпись поля
            $defaultOptions["DEFAULT_USERS"], // Значение по умолчанию
            ["multiselectbox", $arData["options"]] // тип поля с настройками
        ]
    ]
];

if (check_bitrix_sessid() && strlen($_POST["save"]) > 0) {
    foreach ($userOptions as $option) {
        __AdmSettingsSaveOptions($module_id, $option);
    }
    LocalRedirect($APPLICATION->GetCurPageParam());
}

$tabControl = new CAdminTabControl("tabControl", $tabs);
$tabControl->Begin(); ?>

<form method="POST"
      action="<?= $APPLICATION->GetCurPage(); ?>?mid=<?= htmlspecialcharsbx($module_id); ?>&lang=<?= LANGUAGE_ID; ?>">

    <?php foreach ($userOptions as $option): ?>
        <?php $tabControl->BeginNextTab(); ?>
        <?php __AdmSettingsDrawList($module_id, $option); ?>
    <?php endforeach; ?>

    <?php $tabControl->Buttons(["btnApply" => false, "btnCancel" => false, "btnSaveAndAdd" => false]); ?>

    <?= bitrix_sessid_post(); ?>

    <?php $tabControl->End(); ?>
</form>

