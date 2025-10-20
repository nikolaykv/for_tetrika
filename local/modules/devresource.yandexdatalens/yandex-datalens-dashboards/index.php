<?php require($_SERVER["DOCUMENT_ROOT"] . "/bitrix/header.php");

/** @var CMain $APPLICATION */
$APPLICATION->includeComponent(
    "devresource:yandex.datalens.reports",
    ".default", [], false
);

require($_SERVER["DOCUMENT_ROOT"] . "/bitrix/footer.php");
