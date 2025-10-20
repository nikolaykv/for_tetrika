<?php

namespace DevResource\YandexDatalens\Controllers\V1;

use \Bitrix\Crm\History\Entity\DealStageHistoryWithSupposedTable,
    \Bitrix\Main\Engine\ActionFilter\Authentication,
    \Bitrix\Main\Engine\ActionFilter\HttpMethod,
    \Bitrix\Main\Engine\ActionFilter\Scope,
    \Bitrix\Main\Engine\ActionFilter\Csrf,
    \Bitrix\Main\Entity\ExpressionField,
    \Bitrix\Main\Engine\Controller,
    \Bitrix\Main\Localization\Loc,
    \Bitrix\Main\Application,
    \Bitrix\Main\Diag\Debug,
    \Bitrix\Crm\StatusTable,
    \Bitrix\Main\UserTable,
    \Bitrix\Crm\DealTable;


class DealLtvReport extends Controller
{
    public function configureActions()
    {
        return [
            "report" => [
                "prefilters" => [
                    new Scope(Scope::REST),
                    new HttpMethod([HttpMethod::METHOD_POST]),
                    new Authentication(),
                    new Csrf(),
                ]
            ],

            "n8n" => [
                "prefilters" => [
                    new Scope(Scope::REST),
                    new HttpMethod([HttpMethod::METHOD_POST]),
                    new Authentication(),
                    new Csrf(),
                ]
            ]
        ];
    }

    public function prepareSeconds($seconds)
    {
        if ($seconds >= 86400) {
            $result = round($seconds / 86400) . " сут.";
        } elseif ($seconds >= 3600) {
            $result = round($seconds / 3600) . " час.";
        } elseif ($seconds >= 60) {
            $result = round($seconds / 60) . " мин.";
        } else {
            $result = ($seconds > 0 ? $seconds . " сек." : 0);
        }
        return $result;
    }

    public function reportAction(
        \CRestServer $restServer,
                     $dateFrom = null,
                     $dateTo = null,
        bool         $debug = false
    ) {
        $response = [];

        $managers = [
        ];

        $loseStages = [
            "LOSE", // Подключение отложено
            "UC_53ZR3X", // Тест it
            "36", // Повторная заявка
            "38", // Отказ СБ (невозможно к сотрудничеству, суд)
            "39", // Возможно подключение под ответственность менеджера (СБ)
            "40", // Не можем подключить
            "41", // Нет связи с клиентом
            "42", // Нецелевой клиент
            "43", // Отказ в подключении
            "44", // Подключили реферальную программу
        ];

        $dealStagesRows = StatusTable::getList([
            "filter" => ["=ENTITY_ID" => "DEAL_STAGE"],
            "select" => ["STATUS_ID", "NAME"],
            "cache" => ["ttl" => 3600, "cache_joins" => true],
        ])->fetchAll() ?? [];


        if (count($dealStagesRows) > 0) {

            foreach ($dealStagesRows as $dealStagesRow) {
                $dealStages[] = $dealStagesRow["STATUS_ID"];
            }

            if (count($dealStages) > 0) {

                /**============================================== Фильтр START ==============================================**/
                $filter = [
                    "HISTORY.STAGE_ID" => $dealStages,
                    "CATEGORY_ID" => 0,
                    "ASSIGNED_BY_ID" => $managers,
                    ">=DATE_CREATE" => date("d.m.Y") . " 09:00:00",
                    "<=DATE_CREATE" => date("d.m.Y") . " 23:59:59",
                ];

                // dates request
                if ($dateFrom[0] && $dateTo[0]) {

                    $dateAndTimeFrom = explode("T", $dateFrom[0]);
                    $dateAndTimeTo = explode("T", $dateTo[0]);

                    $fromArr = explode("-", $dateAndTimeFrom[0]);
                    $toArr = explode("-", $dateAndTimeTo[0]);
                    $filter[">=DATE_CREATE"] = "{$fromArr[2]}.{$fromArr[1]}.{$fromArr[0]} 09:00:00";
                    $filter["<=DATE_CREATE"] = "{$toArr[2]}.{$toArr[1]}.{$toArr[0]} 23:59:59";
                }
                /**============================================== Фильтр END ================================================**/
                $queryParams = [
                    "runtime" => [
                        "HISTORY" => [
                            "data_type" => DealStageHistoryWithSupposedTable::getEntity(),
                            "reference" => [
                                "=this.ID" => "ref.OWNER_ID",
                            ],
                            "join_type" => "INNER"
                        ],
                        "USER" => [
                            "data_type" => UserTable::getEntity(),
                            "reference" => ["=this.ASSIGNED_BY_ID" => "ref.ID"],
                            "join_type" => "INNER"
                        ],
                        // Ответственный менеджер
                        new ExpressionField(
                            "MANAGER_FULL_NAME", "CONCAT_WS(' ', %s, %s)",
                            ["USER.NAME", "USER.LAST_NAME"]
                        ),
                        // Распределение
                        new ExpressionField(
                            "new_duration",
                            'SUM(CASE WHEN %s = "NEW" THEN %s ELSE 0 END)',
                            ["HISTORY.STAGE_ID", "HISTORY.SPENT_TIME"]
                        ),
                        // Принято в работу
                        new ExpressionField(
                            "preparation_duration",
                            'SUM(CASE WHEN %s = "PREPARATION" THEN %s ELSE 0 END)',
                            ["HISTORY.STAGE_ID", "HISTORY.SPENT_TIME"]
                        ),
                        // Ведутся переговоры
                        new ExpressionField(
                            "negotiations_duration",
                            'SUM(CASE WHEN %s = "45" THEN %s ELSE 0 END)',
                            ["HISTORY.STAGE_ID", "HISTORY.SPENT_TIME"]
                        ),
                        // КП и Форма на подключение отправлены
                        new ExpressionField(
                            "kp_form_duration",
                            'SUM(CASE WHEN %s = "14" THEN %s ELSE 0 END)',
                            ["HISTORY.STAGE_ID", "HISTORY.SPENT_TIME"]
                        ),
                        // Передано на проверку в СБ
                        new ExpressionField(
                            "check_cb_duration",
                            'SUM(CASE WHEN %s = "UC_IVA8XP" THEN %s ELSE 0 END)',
                            ["HISTORY.STAGE_ID", "HISTORY.SPENT_TIME"]
                        ),
                        // Партнёр готов к подлкючению
                        new ExpressionField(
                            "partner_ready_duration",
                            'SUM(CASE WHEN %s = "24" THEN %s ELSE 0 END)',
                            ["HISTORY.STAGE_ID", "HISTORY.SPENT_TIME"]
                        ),
                        // Выявлены недочёты по форме
                        new ExpressionField(
                            "form_errors_duration",
                            'SUM(CASE WHEN %s = "UC_UG1S11" THEN %s ELSE 0 END)',
                            ["HISTORY.STAGE_ID", "HISTORY.SPENT_TIME"]
                        ),
                        // Сделка успешна
                        new ExpressionField(
                            "deal_won_duration",
                            'SUM(CASE WHEN %s = "WON" THEN %s ELSE 0 END)',
                            ["HISTORY.STAGE_ID", "HISTORY.SPENT_TIME"]
                        ),
                        // сумма всех параметров в стадиях до компания создана
                        new ExpressionField(
                            "company_created_duration",
                            'CASE WHEN %s = "S" THEN (%s + %s + %s + %s + %s + %s + %s) ELSE 0 END',
                            [
                                "STAGE_SEMANTIC_ID",
                                "preparation_duration",
                                "negotiations_duration",
                                "kp_form_duration",
                                "check_cb_duration",
                                "partner_ready_duration",
                                "form_errors_duration",
                                "deal_won_duration"
                            ]
                        ),
                        // Стадии Сделка проиграна
                        new ExpressionField(
                            "deal_lose_duration",
                            "SUM(CASE WHEN %s IN ('" . implode("','", $loseStages) . "') THEN %s ELSE 0 END)",
                            ["HISTORY.STAGE_ID", "HISTORY.SPENT_TIME"]
                        ),
                        // сумма всех параметров в стадиях до сделка проиграна
                        new ExpressionField(
                            "total_failed_duration",
                            'CASE WHEN %s = "F" THEN (%s + %s + %s + %s + %s + %s + %s) ELSE 0 END',
                            [
                                "STAGE_SEMANTIC_ID",
                                "preparation_duration",
                                "negotiations_duration",
                                "kp_form_duration",
                                "check_cb_duration",
                                "partner_ready_duration",
                                "form_errors_duration",
                                "deal_lose_duration"
                            ]
                        )
                    ],
                    "select" => [
                        "ID",
                        "DATE_CREATE",
                        "TITLE",
                        "manager" => "MANAGER_FULL_NAME",
                        "new_duration",
                        "preparation_duration",
                        "negotiations_duration",
                        "kp_form_duration",
                        "check_cb_duration",
                        "partner_ready_duration",
                        "form_errors_duration",
                        "deal_won_duration",
                        "company_created_duration",
                        "deal_lose_duration",
                        "total_failed_duration"

                    ],
                    "filter" => $filter,
                    "group" => ["ID", "ASSIGNED_BY_ID", "TITLE"],
                    "cache" => ["ttl" => 3600, "cache_joins" => true]
                ];

                if ($debug) {
                    if (array_key_exists("cache", $queryParams)) unset($queryParams["cache"]);
                    Application::getConnection()->startTracker(false);
                    $sql = DealTable::getList($queryParams)->getTrackerQuery()->getSql();
                    Debug::writeToFile(
                        ["sql" => $sql ?? "sql пустой!"],
                        date("Y-m-d H:i:s") . PHP_EOL . " deal_table_query_debug",
                        "local/modules/devresource.yandexdatalens/logs/debug.log"
                    );
                    Application::getConnection()->stopTracker();

                    $result = [
                        "message" => "используется debug",
                        "result" => $sql
                    ];

                } else {
                    $result = DealTable::getList($queryParams)->fetchAll();

                    if (count($result) > 0) {
                        $siteServerName = \CSite::GetByID(SITE_ID)->getNext()["SERVER_NAME"];

                        foreach ($result as $item) {
                            $deals[] = [
                                "id" => $item["ID"],

                                // "date_create" => (new \DateTime($item["DATE_CREATE"]))->format("d.m.Y H:i:s"),
                                "date_create" => $item["DATE_CREATE"] ? (function($dt) {
                                    $date = new \DateTime($dt);
                                    $date->modify('+1 hour');
                                    return $date->format("d.m.Y H:i:s");
                                })($item["DATE_CREATE"]) : "",

                                "title" => $item["TITLE"],
                                "deal_href" => "https://" . $siteServerName . "/crm/deal/details/" . $item["ID"] . "/",
                                "manager" => $item["manager"],
                                "new_duration" => $this->prepareSeconds((int)$item["new_duration"]),
                                "preparation_duration" => $this->prepareSeconds((int)$item["preparation_duration"]),
                                "negotiations_duration" => $this->prepareSeconds((int)$item["negotiations_duration"]),
                                "kp_form_duration" => $this->prepareSeconds((int)$item["kp_form_duration"]),
                                "check_cb_duration" => $this->prepareSeconds((int)$item["check_cb_duration"]),
                                "partner_ready_duration" => $this->prepareSeconds((int)$item["partner_ready_duration"]),
                                "form_errors_duration" => $this->prepareSeconds((int)$item["form_errors_duration"]),
                                "deal_won_duration" => $this->prepareSeconds((int)$item["deal_won_duration"]),
                                "company_created_duration" => $this->prepareSeconds((int)$item["company_created_duration"]),
                                "deal_lose_duration" => $this->prepareSeconds((int)$item["deal_lose_duration"]),
                                "total_failed_duration" => $this->prepareSeconds((int)$item["total_failed_duration"]),
                            ];
                        }

                        $response = [
                            "selector" => [
                                "dateFrom" => $dateFrom,
                                "dateTo" => $dateTo
                            ],
                            "filter" => $filter,
                            "response" => [
                                "deals" => $deals ?? [],
                            ],
                        ];

                    } else {
                        // TODO
                        throw new \Exception("No content", 204);
                    }


                }
            } else {
                // TODO
                throw new \Exception("Не найдены необходимые стадии сделки в таблице b_crm_status", 204);
            }
        } else {
            // TODO
            throw new \Exception("Не найдены необходимые стадии сделки в таблице b_crm_status", 204);
        }
        return $response ?? [];
    }

    public static function n8nAction($params)
    {
        $result = null;



        if ($params) {
            if (array_key_exists("user_id", $params)) {
                $result = UserTable::getByPrimary($params["user_id"])->fetch();
            } else {
                throw new \Exception("Не передан параметр user_id", 204);
            }
        } else {
            throw new \Exception("Не переданы параметры запроса", 204);
        }


        return $result;
    }
}