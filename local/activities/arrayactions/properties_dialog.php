<?php if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();

use Bitrix\Main\Localization\Loc;
use \Bitrix\Main\Page\Asset;
use Bitrix\Main\Web\Json;

Asset::getInstance()->addJs(getLocalPath('activities/arrayactions/script.js'));

$messages = [
    'delete_element' => Loc::getMessage('ARAC_PROPS_ELEMENT'),
    'get_by_index' => Loc::getMessage('ARAC_PROPS_INDEX'),
    'delete_index' => Loc::getMessage('ARAC_PROPS_INDEX'),
    'is_array' => Loc::getMessage('ARAC_PROPS_ELEMENT'),
    'includes' => Loc::getMessage('ARAC_PROPS_ELEMENT'),
    'array_intersect' => Loc::getMessage('ARAC_PROPS_ARRAY'),
    'array_diff' => Loc::getMessage('ARAC_PROPS_ARRAY'),
    'add_to_array' => Loc::getMessage('ARAC_PROPS_ELEMENT'),
];

/** @var \Bitrix\Bizproc\Activity\PropertiesDialog $dialog */
?>
<?php foreach ($dialog->getMap() as $field): ?>
    <?php if (array_key_exists('Name', $field)): ?>
        <tr>
            <td align="right"
                width="40%"><?= $field['Required'] ? '<b>' : '' ?><?= htmlspecialcharsbx($field['Name']) ?>:
                <?= $field['Required'] ? '</b>' : '' ?></td>
            <td width="60%">
                <?=
                $dialog->getFieldTypeObject($field)->renderControl(
                    [
                        'Form' => $dialog->getFormName(),
                        'Field' => $field['FieldName']
                    ],
                    $dialog->getCurrentValue($field['FieldName']),
                    $field['FieldName'] !== 'action',
                    \Bitrix\Bizproc\FieldType::RENDER_MODE_DESIGNER
                )
                ?>
            </td>
        </tr>
    <?php endif; ?>
<?php endforeach; ?>

<tr id="regex_field" class="hidden">
    <td align="right" width="40%" class="adm-detail-content-cell-l"><b><?=GetMessage('ARAC_PARAM_REGEX')?></b></td>
    <td class="adm-detail-content-cell-r">
        <table>
            <tr>
                <td><label for="regex-pattern"><b><?=GetMessage('ARAC_REGEX_PATTERN')?></b></label></td>
                <td>
                    <?=
                    $dialog->getFieldTypeObject($dialog->getMap()['RegexPattern'])->renderControl(
                        [
                            'Form' => $dialog->getFormName(),
                            'Field' => $dialog->getMap()['RegexPattern']['FieldName']
                        ],
                        $dialog->getCurrentValue($dialog->getMap()['RegexPattern']['FieldName']),
                        true,
                        \Bitrix\Bizproc\FieldType::RENDER_MODE_DESIGNER
                    )
                    ?>

                </td>
            </tr>
            <tr>
                <td><label for="regex-replacement"><b><?=GetMessage('ARAC_REGEX_REPLACEMENT')?></b></label></td>
                <td>
                    <?=
                    $dialog->getFieldTypeObject($dialog->getMap()['RegexReplacement'])->renderControl(
                        [
                            'Form' => $dialog->getFormName(),
                            'Field' => $dialog->getMap()['RegexReplacement']['FieldName']
                        ],
                        $dialog->getCurrentValue($dialog->getMap()['RegexReplacement']['FieldName']),
                        true,
                        \Bitrix\Bizproc\FieldType::RENDER_MODE_DESIGNER
                    )
                    ?>
                </td>
            </tr>
            <tr>
                <td><label for="regex-options"><?=GetMessage('ARAC_REGEX_OPTIONS')?></label></td>
                <td>
                    <?=
                    $dialog->getFieldTypeObject($dialog->getMap()['RegexOptions'])->renderControl(
                        [
                            'Form' => $dialog->getFormName(),
                            'Field' => $dialog->getMap()['RegexOptions']['FieldName']
                        ],
                        $dialog->getCurrentValue($dialog->getMap()['RegexOptions']['FieldName']),
                        true,
                        \Bitrix\Bizproc\FieldType::RENDER_MODE_DESIGNER
                    )
                    ?>
                </td>
            </tr>
            <tr>
                <td><label for="regex-limit"><?=GetMessage('ARAC_REGEX_LIMIT')?></label></td>
                <td>
                    <?=
                    $dialog->getFieldTypeObject($dialog->getMap()['RegexLimit'])->renderControl(
                        [
                            'Form' => $dialog->getFormName(),
                            'Field' => $dialog->getMap()['RegexLimit']['FieldName']
                        ],
                        $dialog->getCurrentValue($dialog->getMap()['RegexLimit']['FieldName']),
                        true,
                        \Bitrix\Bizproc\FieldType::RENDER_MODE_DESIGNER
                    )
                    ?>
                </td>
            </tr>
            <tr>
                <td colspan="2"><a target="_blank" href="https://www.phpliveregex.com/#tab-preg-replace"><?=GetMessage('ARAC_LINK_REGEX_SERVICE')?></a></td>
            </tr>
            <tr>
                <td colspan="2"><a target="_blank" href="https://support.google.com/a/answer/1371415?hl=ru"><?=GetMessage('ARAC_LINK_REGEX_HELP')?></a></td>
            </tr>
            <tr>
                <td colspan="2"><a target="_blank" href="https://gpt-chatbot.ru/"><?=GetMessage('ARAC_LINK_REGEX_GPT')?></a></td>
            </tr>
        </table>
    </td>
</tr>

<tr id="add_field" class="hidden">
    <td align="right" id="add_field_text" width="40%" class="adm-detail-content-cell-l"></td>
    <td class="adm-detail-content-cell-r">

        <?=
        $dialog->getFieldTypeObject($dialog->getMap()['AddField'])->renderControl(
            [
                'Form' => $dialog->getFormName(),
                'Field' => $dialog->getMap()['AddField']['FieldName']
            ],
            $dialog->getCurrentValue($dialog->getMap()['AddField']['FieldName']),
            true,
            \Bitrix\Bizproc\FieldType::RENDER_MODE_DESIGNER
        )
        ?>
    </td>
    </td>
</tr>

<style>
    .hidden {
        display: none;
    }
</style>
<script>
    BX.ready(function () {
        new BX.ArrayActions(<?=Json::encode($messages)?>);
    })
</script>