<?php

use \Bitrix\Main\Loader,
    \Bitrix\Main\Diag\Debug,
    \Bitrix\Main\Application,
    \Bitrix\Main\IO\Directory,
    \Bitrix\Main\ModuleManager,
    \Bitrix\Main\Type\DateTime,
    \Bitrix\Main\Config\Option,
    \Bitrix\Main\Security\Random,
    \Bitrix\Main\Localization\Loc,
    \Bitrix\Rest\APAuth\PasswordTable,
    \Bitrix\Rest\APAuth\PermissionTable,
    \Bitrix\Rest\Preset\IntegrationTable;

class devresource_yandexdatalens extends \CModule
{
    var $MODULE_ID = "devresource.yandexdatalens";
    var $MODULE_VERSION;
    var $MODULE_VERSION_DATE;
    var $MODULE_NAME;
    var $MODULE_DESCRIPTION;

    var $USER_ID = null;

    function __construct()
    {

        $arModuleVersion = [];
        include(dirname(__FILE__) . "/version.php");

        $this->MODULE_VERSION = $arModuleVersion["VERSION"];
        $this->MODULE_VERSION_DATE = $arModuleVersion["VERSION_DATE"];

        $this->MODULE_NAME = Loc::getMessage("DEVRESOURCE_YD_MODULE_NAME");
        $this->MODULE_DESCRIPTION = Loc::getMessage("DEVRESOURCE_YD_MODULE_DESC");
        $this->PARTNER_NAME = Loc::getMessage("DEVRESOURCE_YD_PARTNER_NAME");
        $this->PARTNER_URI = Loc::getMessage("DEVRESOURCE_YD_PARTNER_URL");
    }

    function DoInstall()
    {
        if (!ModuleManager::isModuleInstalled("crm")) {
            throw new \Exception(
                Loc::getMessage(
                    "DEVRESOURCE_YD_MODULE_DEPENDENCIES_NOT_INSTALL",
                    [
                        "#MODULE_ID_DEPENDENCIES_INSTALL#" => "crm",
                        "#MODULE_ID#" => $this->MODULE_ID
                    ]
                )
            );
        }

        if (!ModuleManager::isModuleInstalled("rest")) {
            throw new \Exception(
                Loc::getMessage(
                    "DEVRESOURCE_YD_MODULE_DEPENDENCIES_NOT_INSTALL",
                    [
                        "#MODULE_ID_DEPENDENCIES_INSTALL#" => "rest",
                        "#MODULE_ID#" => $this->MODULE_ID
                    ]
                )
            );
        }

        if (!Loader::includeModule("crm")) {
            throw new \Exception(
                Loc::getMessage(
                    "DEVRESOURCE_YD_MODULE_DEPENDENCIES_NOT_LOAD",
                    [
                        "#MODULE_ID_DEPENDENCIES_LOAD#" => "crm",
                        "#MODULE_ID#" => $this->MODULE_ID
                    ]
                )
            );
        }

        if (!Loader::includeModule("rest")) {
            throw new \Exception(
                Loc::getMessage(
                    "DEVRESOURCE_YD_MODULE_DEPENDENCIES_NOT_LOAD",
                    [
                        "#MODULE_ID_DEPENDENCIES_LOAD#" => "rest",
                        "#MODULE_ID#" => $this->MODULE_ID
                    ]
                )
            );
        }

        try {
            ModuleManager::registerModule($this->MODULE_ID);
            $this->InstallDB();
            $defaultOptions = require __DIR__ . "/default_options.php";
            Option::set($this->MODULE_ID, $defaultOptions["USER_RIGHTS_FIELD_NAME"], $defaultOptions["DEFAULT_USERS"]);
            $this->InstallFiles();
        } catch (\Exception|\Error $e) {
            global $APPLICATION;
            $this->DoUninstall();
            $APPLICATION->throwException($e->getMessage());
            return false;
        }
    }

    function DoUninstall()
    {
        if (Loader::includeModule($this->MODULE_ID)) {
            $GLOBALS["errors"] = $this->errors;
        } else {
            $GLOBALS["errors"][] = Loc::getMessage("DEVRESOURCE_YD_MODULE_DELETE_ERROR", ["#MODULE_ID#" => $this->MODULE_ID]);
        }

        if (empty($this->errors)) {
            $this->UnInstallDB();
            Option::delete($this->MODULE_ID);
            $this->UnInstallFiles();
            ModuleManager::unRegisterModule($this->MODULE_ID);
        }
    }

    function InstallEvents()
    {
        return true;
    }

    function UnInstallEvents()
    {
        return true;
    }

    function checkWritableLocal($arrDirs){
        foreach ($arrDirs as $dir) {
            $localDirPath = Application::getDocumentRoot() . "/".$dir;
            Directory::createDirectory($localDirPath);
            if (!is_writable($localDirPath)) {
                throw new \Exception(Loc::getMessage("DEVRESOURCE_YD_MODULE_ERROR_LOCAL_PATH", ["#DIR_NAME#" => $localDirPath]));
            }
        }

    }

    function InstallFiles()
    {

        $dirLocal = [
            "local/",
            "local/components/",
            "local/components/devresource/",
            "yandex-datalens-dashboards/",
        ];

        $this->checkWritableLocal($dirLocal);

        $copyDirs = [
            __DIR__ . "/../components/devresource" => Application::getDocumentRoot() . "/local/components/devresource/",
            __DIR__ . "/../yandex-datalens-dashboards" =>  Application::getDocumentRoot() . "/yandex-datalens-dashboards/"
        ];

        foreach ($copyDirs as $copyKey => $copyValue) {
            copyDirFiles(
                $copyKey,
                $copyValue,
                true,
                true
            );
        }


        return true;
    }

    function UnInstallFiles()
    {
        $deleteDirs = [
            Application::getDocumentRoot()."/local/components/devresource/yandex.datalens.reports",
            Application::getDocumentRoot()."/yandex-datalens-dashboards"
        ];

        foreach ($deleteDirs as $deleteDir) {
            Directory::deleteDirectory($deleteDir);
        }
        return true;
    }

    function InstallDB()
    {
        try {
            $bRestAp = PasswordTable::add(
                [
                    "USER_ID" => $this->USER_ID,
                    "PASSWORD" => PasswordTable::generatePassword(),
                    "DATE_CREATE" => new DateTime(),
                    "TITLE" => Loc::getMessage("DEVRESOURCE_YD_MODULE_HOOK_TITLE", ["#MODULE_ID#" => $this->MODULE_ID]),
                    "COMMENT" => Loc::getMessage("DEVRESOURCE_YD_MODULE_HOOK_COMMENT", ["#MODULE_ID#" => $this->MODULE_ID])
                ]
            );

            if ($bRestAp->isSuccess()) {

                $bRestApPermission = PermissionTable::add([
                    "PASSWORD_ID" => $bRestAp->getId(),
                    "PERM" => $this->MODULE_ID,
                ]);

                if (!$bRestApPermission->isSuccess()) {
                    throw new \Exception(Loc::getMessage("DEVRESOURCE_YD_MODULE_HOOK_INSTALL_ERROR", ["#MODULE_ID#" => $this->MODULE_ID]));
                }

                $bRestIntegrationId = IntegrationTable::getList(
                    [
                        "filter" => [
                            "=PASSWORD_ID" => $bRestAp->getId(),
                        ],
                        "select" => ["ID"],
                        "limit" => 1
                    ]
                )->fetch()["ID"];

                $bRestIntegration = IntegrationTable::update(
                    $bRestIntegrationId,
                    [
                        "ELEMENT_CODE" => "in-hook",
                        "TITLE" =>  Loc::getMessage("DEVRESOURCE_YD_MODULE_HOOK_TITLE", ["#MODULE_ID#" => $this->MODULE_ID]),
                        "USER_ID" => $this->USER_ID,
                        "APPLICATION_TOKEN" => Random::getString(32),
                        "APPLICATION_NEEDED" => "N",
                        "SCOPE" => [$this->MODULE_ID],
                        "QUERY" => serialize([
                            "params" => ["METHOD" => "profile"]
                        ]),
                        "PASSWORD_ID" => $bRestAp->getId(),
                        "APPLICATION_ONLY_API" => "N",
                        "OUTGOING_NEEDED" => "N",
                        "WIDGET_NEEDED" => "N",
                    ]
                );

                if (!$bRestIntegration->isSuccess()) {
                    throw new \Exception(Loc::getMessage("DEVRESOURCE_YD_MODULE_HOOK_INSTALL_ERROR", ["#MODULE_ID#" => $this->MODULE_ID]));
                }
                return true;
            } else {
                throw new \Exception(Loc::getMessage("DEVRESOURCE_YD_MODULE_HOOK_INSTALL_ERROR", ["#MODULE_ID#" => $this->MODULE_ID]));
            }

        } catch (\Exception|\Error $e) {
            global $APPLICATION;
            $this->DoUninstall();
            $APPLICATION->throwException($e->getMessage());
            return false;
        }
    }

    function UnInstallDB()
    {
        try {

            $integration = IntegrationTable::getList(
                [
                    "filter" => [
                        "=SCOPE" => $this->MODULE_ID,
                        "=ELEMENT_CODE" => "in-hook"
                    ],
                    "select" => ["ID", "PASSWORD_ID"],
                    "limit" => 1
                ]
            )->fetch();

            if (is_array($integration)) {

                $passwordDelete = PasswordTable::delete($integration["PASSWORD_ID"]);

                if (!$passwordDelete->isSuccess()) {
                    throw new \Exception(Loc::getMessage("DEVRESOURCE_YD_MODULE_HOOK_UNINSTALL_ERROR", ["#MODULE_ID#" => $this->MODULE_ID]));
                }

                $permission = PermissionTable::getList([
                    "filter" => [
                        "=PERM" => "devresource.yandexdatalens",
                        "=PASSWORD_ID" => $ibtegration["PASSWORD_ID"]
                    ],
                    "select" => ["ID"],
                    "limit" => 1
                ])->fetch()["ID"];


                if ($permission) {
                    $permissionDelete =  PermissionTable::delete($permission);
                    if (!$permissionDelete->isSuccess()) {
                        throw new \Exception(Loc::getMessage("DEVRESOURCE_YD_MODULE_HOOK_UNINSTALL_ERROR", ["#MODULE_ID#" => $this->MODULE_ID]));
                    }
                }

                $integrationDelete = IntegrationTable::delete($integration["ID"]);

                if (!$integrationDelete->isSuccess()) {
                    throw new \Exception(Loc::getMessage("DEVRESOURCE_YD_MODULE_HOOK_UNINSTALL_ERROR", ["#MODULE_ID#" => $this->MODULE_ID]));
                }
                return true;

            }

        } catch (\Exception|\Error $e) {
            global $APPLICATION;
            $this->DoUninstall();
            $APPLICATION->throwException($e->getMessage());
            return false;
        }

    }

}