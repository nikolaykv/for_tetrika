;(function () {
    BX.namespace('BX.ArrayActions');
    BX.ArrayActions = function (messages) {
        this.fieldElem = BX('add_field');
        this.regexForm = BX('regex_field')
        this.actionSelect = BX('id_action');
        this.messages = messages ?? [];
        this.hiddenFields = [
            'is_array',
            'count',
            'array_unique',
            'array_to_json',
            'json_to_array',
            'preg_replace',
            ''
        ];

        if (this.hiddenFields.includes(this.actionSelect.value)) {
            BX.addClass(this.fieldElem, 'hidden');
        } else {
            BX.removeClass(this.fieldElem, 'hidden');
        }
        if(this.actionSelect.value === 'preg_replace'){
            BX.removeClass(this.regexForm, 'hidden');
        }
        BX('add_field_text').innerHTML = this.messages[this.actionSelect.value];
        this.addEventHandlers();
    };

    BX.ArrayActions.prototype = {
        addEventHandlers: function () {
            BX.bind(this.actionSelect, 'change', BX.delegate(this.onChangeAction, this));
        },

        onChangeAction: function (event) {
            const actionElem = event.currentTarget;
            BX('id_add_field').value = '';

            if(actionElem.value === 'preg_replace'){
                BX.removeClass(this.regexForm, 'hidden');
            } else {
                BX.addClass(this.regexForm, 'hidden');
            }
            if (this.hiddenFields.includes(actionElem.value)) {
                if (!BX.hasClass(this.fieldElem, 'hidden')) {
                    BX.addClass(this.fieldElem, 'hidden');
                }
            } else {
                if (BX.hasClass(this.fieldElem, 'hidden')) {
                    BX.removeClass(this.fieldElem, 'hidden');
                }
            }

            BX('add_field_text').innerHTML = this.messages[actionElem.value];
        },
    };
})();