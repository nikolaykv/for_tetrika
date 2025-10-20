<?php

namespace DevResource\YandexDatalens\Controllers\Cli;

use Jose\Component\Signature\Serializer\CompactSerializer,
    \Bitrix\Main\Engine\ActionFilter\Authentication,
    DevResource\YandexDatalens\Classes\TelegramLog,
    Jose\Component\Signature\Algorithm\PS256,
    Jose\Component\KeyManagement\JWKFactory,
    \Bitrix\Main\Engine\ActionFilter\Scope,
    \Bitrix\Main\Engine\ActionFilter\Csrf,
    Jose\Component\Core\AlgorithmManager,
    Jose\Component\Signature\JWSBuilder,
    \Bitrix\Main\Engine\Controller,
    \Bitrix\Main\Localization\Loc,
    \Bitrix\Main\Application;

class CreateYandexToken extends Controller
{
    protected $leadTimeReportEmbedId = LEAD_TIME_REPORT_EMBED_ID;
    protected $dlEmbedService = DL_EMBED_SERVISE;

    public function configureActions()
    {
        return [
            "create" => [
                "prefilters" => [
                    new Scope(Scope::REST),
                    new Authentication(),
                    new Csrf(),
                ]
            ]
        ];
    }

    public function createAction()
    {
        include_once __DIR__ . "/../../../vendor/autoload.php";

        $jwk = JWKFactory::createFromKeyFile(
            Application::getDocumentRoot(). "/local/modules/devresource.yandexdatalens/yandex-privat-keys/private_key.pem"
        );

        $algorithmManager = new AlgorithmManager([new PS256()]);

        $jwsBuilder = new JWSBuilder($algorithmManager);

        $payload = json_encode([
            "embedId" => $this->leadTimeReportEmbedId,
            "iat" => time(),
            "exp" => time() + 36000, // +10 часов
            "dlEmbedService" => $this->dlEmbedService
        ]);


        $jws = $jwsBuilder
            ->create()
            ->withPayload($payload)
            ->addSignature($jwk, ["alg" => "PS256"])
            ->build();

        $serializer = new CompactSerializer();
        $token = $serializer->serialize($jws, 0);


        if ($token) {
            $logDir = Application::getDocumentRoot()."/local/modules/devresource.yandexdatalens/logs/";
            if (!is_dir($logDir)) {
                mkdir($logDir, 0755, true);
            }
            $logFile = $logDir . "token";

            // Записываем токен в файл
            file_put_contents($logFile, $token);

            TelegramLog::telegramLog(
                Loc::getMessage(
                    "DEVRESOURCE_YD_MODULE_SUCCESSFULLY_ISSUED",
                    [
                        "#DATE_AND_TIME#" => date("d-m-Y H:i:s"),
                    ]
                )
            );

        }

        return $token ?? false;
    }


}