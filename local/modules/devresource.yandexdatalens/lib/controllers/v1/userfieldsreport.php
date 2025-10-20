<?php

namespace DevResource\YandexDatalens\Controllers\V1;

use \Bitrix\Main\Engine\ActionFilter\Authentication,
    \Bitrix\Main\Engine\ActionFilter\HttpMethod,
    \Bitrix\Main\Engine\ActionFilter\Scope,
    \Bitrix\Main\Engine\ActionFilter\Csrf,
    \Bitrix\Main\UserFieldLangTable,
    \Bitrix\Main\Engine\Controller,
    \Bitrix\Main\Localization\Loc,
    \Bitrix\Main\UserFieldTable,
    \Bitrix\Main\Application,
    \Bitrix\Main\Diag\Debug;

class UserFieldsReport extends Controller
{
    public function configureActions()
    {
        return [
            "fields" => [
                "prefilters" => [
                    new Scope(Scope::REST),
                    new HttpMethod([HttpMethod::METHOD_POST]),
                    new Authentication(),
                    new Csrf(),
                ]
            ],
        ];
    }

    public function fieldsAction(
        \CRestServer $restServer,
                     $fieldName = "",
                     $fieldDescr = "",
                     $instances = null,
                     $types = null,
                     $debug = false
    )
    {
        $response = [];

        /**============================================== Фильтр START ==============================================**/

        // default
        $filter = [
            "USER_FIELD_LANG.LANGUAGE_ID" => "ru"
        ];

        // ENTITY_ID
        if ($instances && count($instances) > 0 && strlen($instances[0]) > 0) { $filter["ENTITY_ID"] = $instances; }

        // USER_TYPE_ID
        if ($types && count($types) > 0 && strlen($types[0]) > 0) { $filter["USER_TYPE_ID"] = $types; }

        // $fieldName
        $searchFilter = [];
        if (!empty($fieldName["0"])) {
            $find = trim($fieldName["0"]);
            $searchFilter = [
                "LOGIC" => "OR",
                "=FIELD_NAME" => $find,
                "FIELD_NAME" => $find . "%",
                "%FIELD_NAME" => $find,
            ];
        }
        if (!empty($searchFilter)) { $filter[] = $searchFilter; }

        // fieldDescr
        // Фильтр по описанию поля
        $descrFilter = [];
        if (!empty($fieldDescr["0"])) {
            $findDescr = trim($fieldDescr["0"]);
            $descrFilter = [
                "LOGIC" => "OR",
                "USER_FIELD_LANG.LIST_FILTER_LABEL" => $findDescr,
                "USER_FIELD_LANG.LIST_FILTER_LABEL" => $findDescr . "%",
                "%USER_FIELD_LANG.LIST_FILTER_LABEL" => $findDescr,

                "USER_FIELD_LANG.EDIT_FORM_LABEL" => $findDescr,
                "USER_FIELD_LANG.EDIT_FORM_LABEL" => $findDescr . "%",
                "%USER_FIELD_LANG.EDIT_FORM_LABEL" => $findDescr,

                "USER_FIELD_LANG.LIST_COLUMN_LABEL" => $findDescr,
                "USER_FIELD_LANG.LIST_COLUMN_LABEL" => $findDescr . "%",
                "%USER_FIELD_LANG.LIST_COLUMN_LABEL" => $findDescr,
            ];
        }
        if (!empty($descrFilter)) { $filter[] = $descrFilter; }
        /**============================================ Фильтр END ==================================================**/

        $queryParams = [
            "runtime" => [
                "USER_FIELD_LANG" => [
                    "data_type" => UserFieldLangTable::getEntity(),
                    "reference" => ["=this.ID" => "ref.USER_FIELD_ID"],
                    "join_type" => "INNER"
                ]
            ],
            "filter" => $filter,
            "select" => [
                // поля UserFieldTable
                "ID", "ENTITY_ID", "FIELD_NAME", "USER_TYPE_ID", "MULTIPLE",
                // поля UserFieldLangTable
                "field_description_in_filters" => "USER_FIELD_LANG.LIST_FILTER_LABEL", // Описания поля в фильтрах
                "field_description_in_forms" => "USER_FIELD_LANG.EDIT_FORM_LABEL", // Описания поля в формах
                "field_description_in_property_list" => "USER_FIELD_LANG.LIST_COLUMN_LABEL", // Описание поля в списке свойств
            ],
            "group" => ["ID"],
            "cache" => ["ttl" => 3600, "cache_joins" => true]
        ];

        if ($debug) {
            if (array_key_exists("cache", $queryParams)) unset($queryParams["cache"]);
            Application::getConnection()->startTracker(false);
            $sql = UserFieldTable::getList($queryParams)->getTrackerQuery()->getSql();
            Debug::writeToFile(
                ["sql" => $sql ?? "sql пустой!"],
                date("Y-m-d H:i:s") . PHP_EOL . " user_field_table_query_debug",
                "local/modules/devresource.yandexdatalens/logs/debug.log"
            );
            Application::getConnection()->stopTracker();

            $fields = [
                "message" => "используется debug",
                "result" => $sql
            ];

        } else {
            $fields = UserFieldTable::getList($queryParams)->fetchAll();

            if ($fields && count($fields)) {
                $response = [
                    "selector" => [
                        "fieldName" => $fieldName,
                        "fieldDescr" => $fieldDescr,
                        "instances" => $instances,
                        "types" => $types,
                    ],
                    "filter" => $filter,
                    "response" => [
                        "fields" => $fields ?? [],
                    ],
                ];
            } else {
                throw new \Exception("No content", 204);
            }
        }

        return $response;
    }

}