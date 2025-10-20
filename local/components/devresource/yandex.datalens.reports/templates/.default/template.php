<?php

use \Bitrix\Main\Localization\Loc;

$APPLICATION->SetTitle(Loc::getMessage("DEVRESOURCE_YD_COMPONENT_TITLE"));

?>


<?php if (!empty($arResult["TOKEN"])): ?>
    <iframe src="https://datalens.yandex.cloud/embeds/dash#dl_embed_token=<?= htmlspecialcharsbx($arResult["TOKEN"]) ?>"
            width="100%"
            height="1200"
            frameborder="0"
    ></iframe>
<?php endif; ?>
