<?php if (!defined('B_PROLOG_INCLUDED') || B_PROLOG_INCLUDED !== true) die();

use Bitrix\Bizproc\FieldType;
use Bitrix\Bizproc\Activity\PropertiesDialog;
use Bitrix\Main\Error;
use Bitrix\Main\Localization\Loc;
use Bitrix\Main\Result;

/**
 * Class CBPArrayActions
 */
class CBPArrayActions extends \Bitrix\Bizproc\Activity\BaseActivity
{
    public function __construct($name)
    {
        parent::__construct($name);

        $this->arProperties = [
            'Title' => '',
            'Data' => [],
            'Action' => [],
            'AddField' => '',
            'RegexPattern'=>'',
            'RegexReplacement'=>'',
            'RegexOptions'=>'',
            'RegexLimit'=>-1,
            //return
            'Users' => null,
            'Result' => null,
            'ExecuteError' => null,
        ];
    }

    /**
     * @return \Bitrix\Main\ErrorCollection
     */
    protected function checkProperties(): \Bitrix\Main\ErrorCollection
    {
        $errors = parent::checkProperties();
        if (!$errors->isEmpty()) {
            return $errors;
        }

        return $errors;
    }

    public function execute()
    {
        if (!static::checkModules()) {
            return \CBPActivityExecutionStatus::Closed;
        }

        $this->Result = null;

        $this->prepareProperties();

        $errorCollection = $this->checkProperties();
        if ($errorCollection->isEmpty()) {
            $errorCollection = $this->internalExecute();
        }

        foreach ($errorCollection as $error) {
            $this->logError($error->getMessage());
        }

        return \CBPActivityExecutionStatus::Closed;
    }

    /**
     * @return \Bitrix\Main\ErrorCollection
     */
    protected function internalExecute(): \Bitrix\Main\ErrorCollection
    {
        $errors = new \Bitrix\Main\ErrorCollection();
        $data = $this->Data;
        $action = $this->Action;
        switch ($action) {
            case 'is_array':
                $method = 'do_' . $action;
                if (method_exists($this, $method)) {
                    $errors->add($this->$method($data));
                }
                break;
            case 'preg_replace':
            case 'json_to_array' :
                if (is_array($data)) {
                    $errors->add([new Error(Loc::getMessage('ARAC_ERROR_NOT_STRING'))]);
                } else {
                    $method = 'do_' . $action;
                    if (method_exists($this, $method)) {
                        $errors->add($this->$method($data));
                    }
                }
                break;
            default:
                if (!is_array($data)) {
                    $errors->add([new Error(Loc::getMessage('ARAC_DATA_IS_NOT_ARRAY'))]);
                } else {
                    $method = 'do_' . $action;
                    if (method_exists($this, $method)) {
                        $errors->add($this->$method($data));
                    }
                }
                break;
        }

        return $errors;
    }

    /**
     * @param PropertiesDialog $dialog
     * @param array $fieldsMap
     * @return Result
     */
    protected static function extractPropertiesValues(PropertiesDialog $dialog, array $fieldsMap): Result
    {
        return \Bitrix\Bizproc\Activity\BaseActivity::extractPropertiesValues($dialog, $fieldsMap);
    }

    protected static function getFileName(): string
    {
        return __FILE__;
    }

    /**
     * @param PropertiesDialog|null $dialog
     * @return array[]
     */
    public static function getPropertiesDialogMap(?\Bitrix\Bizproc\Activity\PropertiesDialog $dialog = null): array
    {
        return [
            'Data' => [
                'Name' => Loc::getMessage('ARAC_FIELD_DATA'),
                'FieldName' => 'data',
                'Type' => FieldType::STRING,
                'Required' => true
            ],
            'Action' => [
                'Name' => Loc::getMessage('ARAC_FIELD_ACTION'),
                'FieldName' => 'action',
                'Type' => FieldType::SELECT,
                'Options' => [
                    'count' => Loc::getMessage('ARAC_ACTION_COUNT'),
                    'delete_element' => Loc::getMessage('ARAC_ACTION_FIND_ELEMENT'),
                    'get_by_index' => Loc::getMessage('ARAC_ACTION_GET_BY_INDEX'),
                    'delete_index' => Loc::getMessage('ARAC_ACTION_FIND_INDEX'),
                    'includes' => Loc::getMessage('ARAC_ACTION_INCLUDES'),
                    'preg_replace' => Loc::getMessage('ARAC_ACTION_PREG_REPLACE'),
                    'is_array' => Loc::getMessage('ARAC_ACTION_IS_ARRAY'),
                    'array_diff' => Loc::getMessage('ARAC_ACTION_DIFF'),
                    'array_intersect' => Loc::getMessage('ARAC_ACTION_INTERSECT'),
                    'array_unique' => Loc::getMessage('ARAC_ARRAY_UNIQUE'),
                    'add_to_array' => Loc::getMessage('ARAC_ADD_TO_ARRAY'),
                    'array_to_json' => Loc::getMessage('ARAC_ARRAY_TO_JSON'),
                    'json_to_array' => Loc::getMessage('ARAC_JSON_TO_ARRAY'),
                ],
                'Required' => true
            ],
            'AddField' => [
                'FieldName' => 'add_field',
                'Type' => FieldType::STRING,
                'Required' => false
            ],
            'RegexPattern' => [
                'FieldName' => 'regex_pattern',
                'Type' => FieldType::STRING,
                'Required' => false
            ],
            'RegexReplacement' => [
                'FieldName' => 'regex_replacement',
                'Type' => FieldType::STRING,
                'Required' => false
            ],
            'RegexOptions' => [
                'FieldName' => 'regex_options',
                'Type' => FieldType::STRING,
                'Required' => false
            ],
            'RegexLimit' => [
                'FieldName' => 'regex_limit',
                'Type' => FieldType::INT,
                'Required' => false,
                'Default' => -1
            ]
        ];
    }

    /**
     * @param array $data
     * @return array
     */
    protected function do_count(array $data): array
    {
        $errors = [];
        $this->Result = count($data);

        return $errors;
    }

    /**
     * @param $data
     * @return array
     */
    protected function do_is_array($data): array
    {
        $errors = [];
        $this->Result = is_array($data)?'Y':'N';
        return $errors;
    }


    /**
     * @param array $data
     * @return array
     */
    protected function do_delete_element(array $data): array
    {
        $errors = [];
        $element = $this->AddField;
        if(is_array($element)){
            $element = reset($element);
        }

        if (!in_array($element, $data)) {
            $this->Result = array_values($data);
            $this->Users = $this->addUserPrefix($this->Result);
            return $errors;
        }

        if (empty($element)&&$element!=='0') {
            $errors[] = new Error(Loc::getMessage('ARAC_ELEMENT_NOT_GET_FOUND'));
            return $errors;
        }
        $res = array_filter($data, function ($item) use ($element) {
            return $item != $element;
        });
        $this->Result = array_values($res);
        $this->Users = $this->addUserPrefix($this->Result);

        return $errors;
    }

    protected function addUserPrefix($userIds) {
        $return = [];
        if(is_array($userIds)){
            foreach ($userIds as &$id){
                if(!empty($id)){
                    if(is_array($id)){
                        $id = $this->addUserPrefix($id);
                        $return[] = $id;
                    }else if(!preg_match('#^user_#',$id)){
                        $return[] = 'user_'.$id;
                    }
                }
            }
        }

        return $return;
    }

    /**
     * @param array $data
     * @return array
     */
    protected function do_delete_index(array $data): array
    {
        $errors = [];
        $index = $this->AddField;
        if (!in_array($index, array_keys($data))) {
            $this->Result = array_values($data);
            $this->Users = $this->addUserPrefix($this->Result);
            return $errors;
        }
        if (empty($index) && $index !== '0') {
            $errors[] = new Error(Loc::getMessage('ARAC_INDEX_NOT_GET_FOUND'));
            return $errors;
        }
        unset($data[$index]);
        $this->Result = array_values($data);
        $this->Users = $this->addUserPrefix($this->Result);

        return $errors;
    }

    /**
     * @param array $data
     * @return array
     */
    protected function do_get_by_index(array $data): array
    {
        $errors = [];
        $index = $this->AddField;

        if (is_array($index)) {
            $errors[] = new Error(Loc::getMessage('ARAC_INDEX_IS_ARRAY', ['##INDEX##' => implode(',', $index)]));
            return $errors;
        }
        if (!in_array($index, array_keys($data))) {
            $errors[] = new Error(Loc::getMessage('ARAC_INDEX_NOT_FOUND'));
            return $errors;
        }
        if (empty($index) && $index != '0') {
            $errors[] = new Error(Loc::getMessage('ARAC_INDEX_NOT_GET_FOUND'));
            return $errors;
        }
        $this->Result = $data[$index];

        return $errors;
    }

    /**
     * @param array $data
     * @return array
     */
    protected function do_includes(array $data): array
    {
        $errors = [];
        $element = $this->AddField;
        if (empty($element) && $element !== '0') {
            $errors[] = new Error(Loc::getMessage('ARAC_ELEMENT_NOT_GET_FOUND'));
            return $errors;
        }
        $this->Result = in_array($element, $data)
            ? Loc::getMessage('ARAC_FIELD_YES')
            : Loc::getMessage('ARAC_FIELD_NO');

        return $errors;
    }

    /**
     * @param string $data
     * @return array
     */
    protected function do_preg_replace(string $data): array
    {
        $errors = [];
        $pattern = $this->RegexPattern;
        $replacement = $this->RegexReplacement;
        $options = $this->RegexOptions;
        $limit = (int)$this->RegexLimit;
        if(!empty($pattern)){
            $pattern = '#'.$pattern.'#';
            if($options){
                $pattern.=$options;
            }
        }
        try {
            $this->Result = preg_replace($pattern,$replacement,$data,$limit);
        } catch (\Throwable $exception){
            $errors[] = $exception->getMessage();
        }

        return $errors;
    }

    /**
     * @param array $data
     * @return array
     */
    protected function do_array_intersect(array $data): array
    {
        $errors = [];
        $array = $this->AddField;
        if (empty($array)) {
            $errors[] = new Error(Loc::getMessage('ARAC_FIELD_ARRAY_EMPTY'));
            return $errors;
        }
        if (!is_array($array)) {
            $errors[] = new Error(Loc::getMessage('ARAC_FIELD_NOT_ARRAY'));
            return $errors;
        }
        $res = array_intersect($data, $array);
        $this->Result = array_values($res);
        $this->Users = $this->addUserPrefix($this->Result);

        return $errors;
    }

    /**
     * @param array $data
     * @return array
     */
    protected function do_array_diff(array $data): array
    {
        $errors = [];
        $array = $this->AddField;
        if (empty($array)) {
            $errors[] = new Error(Loc::getMessage('ARAC_FIELD_ARRAY_EMPTY'));
            return $errors;
        }
        if (!is_array($array)) {
            $errors[] = new Error(Loc::getMessage('ARAC_FIELD_NOT_ARRAY'));
            return $errors;
        }
        $res = array_diff($data, $array);
        $this->Result = array_values($res);
        $this->Users = $this->addUserPrefix($this->Result);

        return $errors;
    }

    /**
     * @param array $data
     * @return array
     */
    protected function do_array_unique(array $data): array
    {
        $errors = [];
        $this->Result = array_values(array_unique($data));
        $this->Users = $this->addUserPrefix($this->Result);
        return $errors;
    }

    protected function do_add_to_array(array $data): array
    {
        $errors = [];
        $newElement = $this->AddField;
        $data[] = $newElement;
        $this->Result = $data;
        $this->Users = $this->addUserPrefix($this->Result);
        return $errors;
    }
    protected function do_array_to_json(array $data): array
    {
        $errors = [];
        try {
            $this->Result = \Bitrix\Main\Web\Json::encode($data, JSON_UNESCAPED_UNICODE);
        } catch (\Exception $e) {
            $errors[] = $e->getMessage();
        }
        return $errors;
    }
    protected function do_json_to_array(string $data): array
    {
        $errors = [];
        try {
            $this->Result = \Bitrix\Main\Web\Json::decode($data);
        } catch (\Exception $e) {
            $errors[] = $e->getMessage();
        }
        return $errors;
    }

    public static function ValidateProperties($arTestProperties = [], CBPWorkflowTemplateUser $user = null)
    {
        $arErrors = [];
        if($arTestProperties['Action'] === 'preg_replace') {
            $reqFields = ['RegexPattern'=>Loc::getMessage('ARAC_REGEX_PATTERN'),'RegexReplacement'=>Loc::getMessage('ARAC_REGEX_REPLACEMENT')];
            foreach ($reqFields as $field => $fieldName) {
                if(strlen($arTestProperties[$field])<=0) {
                    $arErrors[] = array(
                        "code" => "emptyCode",
                        'parameter' => $field,
                        "message" => Loc::getMessage("ARAC_FIELD_EMPTY", array('#NAME#' => $fieldName)),
                    );
                }


            }
        }


        return array_merge($arErrors, parent::ValidateProperties($arTestProperties, $user));
    }
}