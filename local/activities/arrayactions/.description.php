<?php if (!defined('B_PROLOG_INCLUDED') || B_PROLOG_INCLUDED !== true) die();

use Bitrix\Main\Localization\Loc;

$arActivityDescription = [
    'NAME' => Loc::getMessage('ARAC_NAME'),
    'DESCRIPTION' => Loc::getMessage('ARAC_DESC'),
    'TYPE' => ['activity'],
    'CLASS' => 'ArrayActions',
    'JSCLASS' => 'BizProcActivity',
    'CATEGORY' => [
        'ID' => 'logic'
    ],
    'RETURN' => [
        'Result' => [
            'NAME' => Loc::getMessage("ARAC_RESULT"),
            'TYPE' => 'string'
        ],
        'ExecuteError' => [
            'NAME' => Loc::getMessage("ARAC_ERROR"),
            'TYPE' => 'string'
        ],
        'Users' => [
            'NAME' => Loc::getMessage('BR_ARAC_RESULT_USERS'),
            'TYPE' => \Bitrix\Bizproc\FieldType::USER,
            'Multiple' => 'Y',
        ],
    ]
];