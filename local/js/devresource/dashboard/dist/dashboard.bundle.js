/* eslint-disable */
(function (exports,main_core_events,ui_vue,main_core) {
    'use strict';

    var ConversionReport = {
        name: 'ConversionReport',
        props: {
            search: {
                type: Boolean,
                required: true,
                "default": true
            },
            columnDrag: {
                type: Boolean,
                required: true,
                "default": true
            },
            allowComments: {
                type: Boolean,
                required: true,
                "default": true
            },
            defaultColWidth: {
                type: Number,
                required: true,
                "default": 100
            },
            about: {
                type: Boolean,
                required: true,
                "default": false
            },
            text: {
                type: Object,
                required: true
            },
            toolbar: {
                type: Array,
                required: true
            },
            rowResize: {
                type: Boolean,
                required: true,
                "default": true
            },
            columnSorting: {
                type: Boolean,
                required: true,
                "default": false
            }
        },
        data: function data() {
            return {
                spreadsheetInstance: null,
                conversionReport: {
                    minDimensions: [15, null],
                    url: '/bitrix/services/main/ajax.php?mode=class&c=devresource:dashboard.new&action=conversion&sessid=' + BX.bitrix_sessid(),
                    search: this.search,
                    columnDrag: this.columnDrag,
                    allowComments: this.allowComments,
                    defaultColWidth: this.defaultColWidth,
                    about: this.about,
                    text: this.text,
                    nestedHeaders: this.nestedHeaders,
                    rowResize: this.rowResize,
                    columnSorting: this.columnSorting,
                    mergeCells: {
                        A1: [5, 1],
                        A2: [5, 1],
                        A3: [5, 1],
                        A4: [5, 1],
                        A5: [5, 1],
                        A6: [5, 1],
                        A7: [5, 1],
                        A8: [5, 1],
                        A9: [5, 1],
                        A10: [5, 1],
                        A11: [5, 1],
                        A12: [5, 1],
                        A13: [5, 1],
                        A14: [5, 1]
                    },
                    toolbar: [{
                        type: 'i',
                        content: 'undo',
                        onclick: function onclick(event, instance) {
                            instance.undo();
                        }
                    }, {
                        type: 'i',
                        content: 'redo',
                        onclick: function onclick(event, instance) {
                            instance.redo();
                        }
                    }, {
                        type: 'i',
                        content: 'save',
                        onclick: function onclick(event, instance) {
                            instance.download();
                        }
                    }].concat(babelHelpers.toConsumableArray(this.toolbar)),
                    style: this.setStyles(),
                    updateTable: function updateTable(instance, cell, col, row, val, label, cellName) {
                        cell.classList.add('readonly');
                        switch (cellName) {
                            case 'A9':
                                cell.setAttribute('title', '(показатель 5 (шт.) / показатель 4 (шт.) * 100) и округляем до двух знаков после запятой');
                                cell.classList.add('jexcel_comments');
                                break;
                            case 'A10':
                                cell.setAttribute('title', '(показатель 7 (шт.) + сделки в стадии "Клиент не вышел на связь" (шт.) + сделки в стадии "Отмена клиентом на подачу" (шт.)) / показатель 3 (шт.) * 100 и округляем до двух знаков после запятой');
                                cell.classList.add('jexcel_comments');
                                break;
                            case 'A11':
                                cell.setAttribute('title', '(показатель 6 (шт.) / (показатель 5 (шт.) + кол-во одобренных заявок на утро первого числа месяца) * 100) и округляем до двух знаков после запятой');
                                cell.classList.add('jexcel_comments');
                                break;
                            case 'A12':
                                cell.setAttribute('title', '(показатель 6 (шт.) / показатель 3 (шт.) * 100) и округляем до двух знаков после запятой');
                                cell.classList.add('jexcel_comments');
                                break;
                            case 'A13':
                                cell.setAttribute('title', 'сделки в стадии "Клиент не вышел на связь" за месяц (шт.) / показатель 3 (шт.) * 100 и округляем до двух знаков после запятой');
                                cell.classList.add('jexcel_comments');
                                break;
                            case 'A14':
                                cell.setAttribute('title', 'показатель 7 (шт.) / сделки во всех стадиях, исключая "Отмена клиентом на подачу", "Клиент не вышел на связь" * 100 и округляем до двух знаков после запятой');
                                cell.classList.add('jexcel_comments');
                                break;
                        }
                    }
                }
            };
        },
        created: function created() {
            var _this = this;
            this.$Bitrix.eventEmitter.subscribe('calendarOnUpdate', function (event) {
                if (_this.spreadsheetInstance) {
                    _this.spreadsheetInstance.destroy();
                }
                _this.conversionReport.url += '&date=' + event.getData();
                _this.spreadsheetInstance = jspreadsheet(_this.$el, _this.conversionReport);
            });
        },
        methods: {
            setStyles: function setStyles() {
                var styles = {
                    A1: "font-weight: 500; text-align: left; background-color: #feb386;"
                };
                var keysOne = ["A3", "A4", "A5", "A6", "A7", "A8", "A9", "A10", "A11", "A12", "A13", "A14"],
                    keysTwo = ["A2", "E1", "F1", "G1", "H1", "I1", "J1", "K1", "K2"];
                keysOne.forEach(function (key) {
                    styles[key] = "font-weight: 500; text-align: left;";
                });
                keysTwo.forEach(function (key) {
                    styles[key] = "font-weight: 500; background-color: #feb386;";
                });
                return styles;
            }
        },
        // language=Vue
        template: "<div id=\"conversion-report\"></div>"
    };

    var RevenueReport = {
        name: 'RevenueReport',
        props: {
            search: {
                type: Boolean,
                required: true,
                "default": true
            },
            columnDrag: {
                type: Boolean,
                required: true,
                "default": true
            },
            allowComments: {
                type: Boolean,
                required: true,
                "default": true
            },
            defaultColWidth: {
                type: Number,
                required: true,
                "default": 100
            },
            about: {
                type: Boolean,
                required: true,
                "default": false
            },
            text: {
                type: Object,
                required: true
            },
            toolbar: {
                type: Array,
                required: true
            },
            tableOverflow: {
                type: Boolean,
                required: true,
                "default": true
            },
            rowResize: {
                type: Boolean,
                required: true,
                "default": true
            },
            columnSorting: {
                type: Boolean,
                required: true,
                "default": false
            }
        },
        data: function data() {
            return {
                spreadsheetInstance: null,
                revenueReport: {
                    url: '/bitrix/services/main/ajax.php?mode=class&c=devresource:dashboard.new&action=revenue&sessid=' + BX.bitrix_sessid(),
                    search: this.search,
                    columnDrag: this.columnDrag,
                    allowComments: this.allowComments,
                    defaultColWidth: this.defaultColWidth,
                    about: this.about,
                    text: this.text,
                    nestedHeaders: this.nestedHeaders,
                    rowResize: this.rowResize,
                    columnSorting: this.columnSorting,
                    tableOverflow: false,
                    mergeCells: {
                        A1: [4, 1],
                        A2: [4, 1],
                        A3: [4, 1],
                        A4: [4, 1],
                        A5: [4, 1],
                        A6: [4, 1],
                        A7: [4, 1],
                        A8: [4, 1],
                        A9: [4, 1],
                        A10: [4, 1],
                        A11: [4, 1],
                        A12: [4, 1],
                        A13: [4, 1],
                        A14: [4, 1],
                        A15: [4, 1],
                        A16: [4, 1],
                        A17: [4, 1],
                        E1: [2, 1],
                        G1: [2, 1],
                        I1: [2, 1],
                        K1: [2, 1],
                        M1: [2, 1],
                        O1: [2, 1],
                        O2: [2, 1]
                    },
                    toolbar: [{
                        type: 'i',
                        content: 'undo',
                        onclick: function onclick(event, instance) {
                            instance.undo();
                        }
                    }, {
                        type: 'i',
                        content: 'redo',
                        onclick: function onclick(event, instance) {
                            instance.redo();
                        }
                    }, {
                        type: 'i',
                        content: 'save',
                        onclick: function onclick(event, instance) {
                            instance.download();
                        }
                    }].concat(babelHelpers.toConsumableArray(this.toolbar)),
                    style: this.setStyles(),
                    updateTable: function updateTable(instance, cell, col, row, val, label, cellName) {
                        cell.classList.add('readonly');
                        switch (cellName) {
                            case 'A8':
                            case 'A9':
                                cell.setAttribute('title', 'показатель тыс. руб. делим на 1000 и округляем');
                                cell.classList.add('jexcel_comments');
                                break;
                            case 'A11':
                                cell.setAttribute('title', '((показатель 9 (тыс. руб.) / показатель 9 (шт.) / 1000) и округляем до одного знака после запятой');
                                cell.classList.add('jexcel_comments');
                                break;
                            case 'A12':
                                cell.setAttribute('title', '((показатель 9 (тыс. руб.) / показатель 9 (шт.) / 1000) ТОЛЬКО С ДАТОЙ АВТОРИЗАЦИИ ПРОШЛЫЙ МЕСЯЦ и округляем до одного знака после запятой');
                                cell.classList.add('jexcel_comments');
                                break;
                            case 'A13':
                                cell.setAttribute('title', '(показатель 5 (шт.) / показатель 4 (шт.) * 100) и округляем до двух знаков после запятой');
                                cell.classList.add('jexcel_comments');
                                break;
                            case 'A14':
                                cell.setAttribute('title', '(показатель 8 (шт.) / (показатель 5 (шт.) + показатель 7 (шт.)) * 100) и округляем до двух знаков после запятой');
                                cell.classList.add('jexcel_comments');
                                break;
                            case 'A15':
                                cell.setAttribute('title', 'показатель 9 (тыс. руб.) / (кол-во календарных дней по текущий день включительно * кол-во дней в месяце) и округляем до целого в меньшую сторону');
                                cell.classList.add('jexcel_comments');
                                break;
                            case 'A17':
                                cell.setAttribute('title', '(показатель 14 (тыс. руб.) / показатель 15 (тыс. руб.) * 100) и округляем до двух знаков после запятой');
                                cell.classList.add('jexcel_comments');
                                break;
                        }
                    }
                }
            };
        },
        created: function created() {
            var _this = this;
            this.$Bitrix.eventEmitter.subscribe('calendarOnUpdate', function (event) {
                if (_this.spreadsheetInstance) {
                    _this.spreadsheetInstance.destroy();
                }
                _this.revenueReport.url += '&date=' + event.getData();
                _this.spreadsheetInstance = jspreadsheet(_this.$el, _this.revenueReport);
            });
        },
        methods: {
            /*setComments() {
                let comments = {};
                let keysOne = ["A10"];
                keysOne.forEach(key => {
                    comments[key] = "font-weight: 500; text-align: left;";
                });
            },*/
            setStyles: function setStyles() {
                var styles = {};
                var keysOne = ["A2", "A3", "A4", "A5", "A6", "A7", "A8", "A9", "A10", "A11", "A12", "A13", "A14", "A15", "A16", "A17"],
                    keysTwo = ["A1", "E1", "G1", "I1", "K1", "M1", "O1", "O2"];
                keysOne.forEach(function (key) {
                    styles[key] = "font-weight: 500; text-align: left;";
                });
                keysTwo.forEach(function (key) {
                    styles[key] = "font-weight: 500; text-align: center; background-color: #feb386;";
                });
                return styles;
            }
        },
        // language=Vue
        template: "\n      <div id=\"revenue-report\"></div>"
    };

    var DailyReport = {
        name: 'DailyReport',
        data: function data() {
            return {
                search: true,
                columnDrag: true,
                allowComments: true,
                defaultColWidth: 100,
                about: false,
                tableOverflow: true,
                rowResize: true,
                columnSorting: false,
                sheetTabs: [],
                text: {
                    noRecordsFound: this.$bitrix.Loc.getMessage('JEXCEL_NO_RECORDS_FOUND'),
                    showingPage: this.$bitrix.Loc.getMessage('JEXCEL_SHOWING_PAGE'),
                    show: this.$bitrix.Loc.getMessage('JEXCEL_SHOW'),
                    search: this.$bitrix.Loc.getMessage('JEXCEL_SEARCH'),
                    entries: this.$bitrix.Loc.getMessage('JEXCEL_ENTRIES'),
                    columnName: this.$bitrix.Loc.getMessage('JEXCEL_COLUMN_NAME'),
                    insertANewColumnBefore: this.$bitrix.Loc.getMessage('JEXCEL_INSERT_A_NEW_COLUMN_BEFORE'),
                    insertANewColumnAfter: this.$bitrix.Loc.getMessage('JEXCEL_INSERT_A_NEW_COLUMN_AFTER'),
                    deleteSelectedColumns: this.$bitrix.Loc.getMessage('JEXCEL_DELETE_SELECTED_COLUMNS'),
                    renameThisColumn: this.$bitrix.Loc.getMessage('JEXCEL_RENAME_THIS_COLUMN'),
                    orderAscending: this.$bitrix.Loc.getMessage('JEXCEL_ORDER_ASCENDING'),
                    orderDescending: this.$bitrix.Loc.getMessage('JEXCEL_ORDER_DESCENDING'),
                    insertANewRowBefore: this.$bitrix.Loc.getMessage('JEXCEL_INSERT_A_NEW_ROW_BEFORE'),
                    insertANewRowAfter: this.$bitrix.Loc.getMessage('JEXCEL_INSERT_A_NEW_ROW_AFTER'),
                    deleteSelectedRows: this.$bitrix.Loc.getMessage('JEXCEL_DELETE_SELECTED_ROWS'),
                    editComments: this.$bitrix.Loc.getMessage('JEXCEL_EDIT_COMMENTS'),
                    addComments: this.$bitrix.Loc.getMessage('JEXCEL_ADD_COMMENTS'),
                    comments: this.$bitrix.Loc.getMessage('JEXCEL_COMMENTS'),
                    clearComments: this.$bitrix.Loc.getMessage('JEXCEL_CLEAR_COMMENTS'),
                    copy: this.$bitrix.Loc.getMessage('JEXCEL_COPY'),
                    paste: this.$bitrix.Loc.getMessage('JEXCEL_PASTE'),
                    saveAs: this.$bitrix.Loc.getMessage('JEXCEL_SAVE_AS'),
                    about: this.$bitrix.Loc.getMessage('JEXCEL_ABOUT'),
                    areYouSureToDeleteTheSelectedRows: this.$bitrix.Loc.getMessage('JEXCEL_ARE_YOU_SURE_TO_DELETE_THE_SELECTED_ROWS'),
                    areYouSureToDeleteTheSelectedColumns: this.$bitrix.Loc.getMessage('JEXCEL_ARE_YOU_SURE_TO_DELETE_THE_SELECTED_COLUMNS'),
                    thisActionWillDestroyAnyExistingMergedCellsAreYouSure: this.$bitrix.Loc.getMessage('JEXCEL_THIS_ACTION_WILL_DESTROY_ANY_EXISTING_MERGED_CELSS_ARE_YOU_SURE'),
                    thisActionWillClearYourSearchResultsAreYouSure: this.$bitrix.Loc.getMessage('JEXCEL_THIS_ACTION_WILL_CLEAR_YOUR_SEARCH_RESULTS_ARE_YOU_SURE'),
                    thereIsAConflictWithAnotherMergedCell: this.$bitrix.Loc.getMessage('JEXCEL_THERE_IS_A_CONFLICT_WITH_ANONTHER_MERGED_CELL'),
                    invalidMergeProperties: this.$bitrix.Loc.getMessage('JEXCEL_INVALID_MERGE_PPROPERTIES'),
                    cellAlreadyMerged: this.$bitrix.Loc.getMessage('JEXCEL_CELL_ALREADY_MERGED'),
                    noCellsSelected: this.$bitrix.Loc.getMessage('JEXCEL_NO_CELL_SELECTED')
                },
                toolbar: [{
                    type: 'select',
                    k: 'font-family',
                    v: ['Arial', 'Verdana']
                }, {
                    type: 'select',
                    k: 'font-size',
                    v: ['9px', '10px', '11px', '12px', '13px', '14px', '15px', '16px', '17px', '18px', '19px', '20px']
                }, {
                    type: 'i',
                    content: 'format_align_left',
                    k: 'text-align',
                    v: 'left'
                }, {
                    type: 'i',
                    content: 'format_align_center',
                    k: 'text-align',
                    v: 'center'
                }, {
                    type: 'i',
                    content: 'format_align_right',
                    k: 'text-align',
                    v: 'right'
                }, {
                    type: 'i',
                    content: 'format_bold',
                    k: 'font-weight',
                    v: 'bold'
                }, {
                    type: 'color',
                    content: 'format_color_text',
                    k: 'color'
                }, {
                    type: 'color',
                    content: 'format_color_fill',
                    k: 'background-color'
                }]
            };
        },
        components: {
            'RevenueReport': RevenueReport,
            'ConversionReport': ConversionReport
        },
        // language=Vue
        template: "\n      <div id=\"daily-report\">\n        <div>\n          <RevenueReport\n              v-bind:search=\"this.search\"\n              v-bind:columnDrag=\"this.columnDrag\"\n              v-bind:allowComments=\"this.allowComments\"\n              v-bind:defaultColWidth=\"this.defaultColWidth\"\n              v-bind:about=\"this.about\"\n              v-bind:text=\"this.text\"\n              v-bind:toolbar=\"this.toolbar\"\n              v-bind:tableOverflow=\"this.tableOverflow\"\n              v-bind:rowResize=\"this.rowResize\"\n              v-bind:columnSorting=\"this.columnSorting\"\n          />\n        </div>\n        <div>\n          <ConversionReport\n              v-bind:search=\"this.search\"\n              v-bind:columnDrag=\"this.columnDrag\"\n              v-bind:allowComments=\"this.allowComments\"\n              v-bind:defaultColWidth=\"this.defaultColWidth\"\n              v-bind:about=\"this.about\"\n              v-bind:text=\"this.text\"\n              v-bind:toolbar=\"this.toolbar\"\n              v-bind:rowResize=\"this.rowResize\"\n              v-bind:columnSorting=\"this.columnSorting\"\n          />\n        </div>\n      </div>\n    "
    };

    var Preloader = {
        name: 'Preloader',
        data: function data() {
            return {};
        },
        // language=Vue
        template: "\n      <div class=\"preloader\">\n        <p>{{$Bitrix.Loc.getMessage('PRELOADER_COMPONENT_LABEL')}}</p>\n        <div class=\"blocks\">\n          <span></span>\n          <span></span>\n          <span></span>\n          <span></span>\n        </div>\n      </div>\n    "
    };

    // Кастомная дирректива
    ui_vue.BitrixVue.directive('click-outside', {
        bind: function bind(el, binding, vnode) {
            el.event = function (event) {
                // Проверяем, был ли сделан клик вне элемента
                if (!(el === event.target || el.contains(event.target))) {
                    // Вызываем обработчик события из директивы
                    vnode.context[binding.expression](event);
                }
            };
            document.body.addEventListener('click', el.event);
        },
        unbind: function unbind(el) {
            document.body.removeEventListener('click', el.event);
        }
    });
    var Editable = {
        name: 'Editable',
        props: {
            value: {
                type: Object,
                required: true
            },
            id: {
                type: String,
                required: true
            },
            column: {
                type: String,
                required: true
            }
        },
        data: function data() {
            return {
                tempValue: null,
                editing: false
            };
        },
        computed: {
            editedValue: {
                get: function get() {
                    return this.tempValue !== null ? this.tempValue : this.value.item;
                },
                set: function set(newValue) {
                    this.tempValue = newValue;
                }
            }
        },
        methods: {
            enableEditing: function enableEditing() {
                if (this.$bitrix.Data.get('isAdmin')) {
                    this.tempValue = this.value.item;
                    this.editing = true;
                }
            },
            disableEditing: function disableEditing() {
                this.tempValue = null;
                this.editing = false;
            },
            handleInput: function handleInput(event) {
                this.editedValue = event.target.value.replace(/\D/g, '');
            },
            saveEdit: function saveEdit() {
                this.$emit('editable', {
                    editedValue: this.editedValue,
                    id: this.$props.id,
                    column: this.$props.column
                });
                this.disableEditing();
            },
            closeEditable: function closeEditable(event) {
                if (!(this.$el === event.target || this.$el.contains(event.target))) {
                    this.disableEditing();
                }
            }
        },
        // language=Vue
        template: "\n      <div class=\"editable\">\n        <span v-if=\"!editing\">\n          <span v-on:click=\"enableEditing\" class=\"edit-row\">{{ value.item }}</span>\n        </span>\n        <span v-else>\n          <span class=\"edit-row\">{{ value.item }}</span>\n          <div class=\"editable-popover\" v-click-outside=\"closeEditable\">\n            <div class=\"arrow\"></div>\n            <h3>{{ value.head }}</h3>\n            <div class=\"popover-content\">\n              <div class=\"editable-input\">\n                <input type=\"text\" v-model=\"tempValue\" v-on:input=\"handleInput\"/>\n              </div>\n              <div class=\"editable-buttons\">\n                <button v-on:click=\"saveEdit\" class=\"popover-btn-primary\">\n                  <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\"\n                       class=\"bi bi-check-lg\" viewBox=\"0 0 16 16\">\n                    <path d=\"M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z\"/>\n                  </svg>\n                </button>\n                <button v-on:click=\"disableEditing\" class=\"popover-btn-default\">\n                  <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-x-lg\"\n                       viewBox=\"0 0 16 16\">\n                    <path d=\"M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z\"/>\n                  </svg>\n                </button>\n              </div>\n            </div>\n          </div>\n        </span>\n      </div>\n    "
    };

    var MonthlyPlan = {
        name: 'MonthlyPlan',
        components: {
            'preloader': Preloader,
            'editable': Editable
        },
        data: function data() {
            return {
                tableHead: ['Дата', 'План по РФ', 'План по РБ', 'План по КЗ', 'План по КГ', 'План по УЗ', ' '],
                items: null,
                page: 1,
                pageSize: 5,
                totalPages: 0,
                loading: false
            };
        },
        computed: {
            pagination: function pagination() {
                return this.totalPages > 1;
            }
        },
        mounted: function mounted() {
            this.getData(this.page);
        },
        methods: {
            executeAction: function executeAction() {
                var _this = this;
                var data = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
                this.loading = true;
                var startTime = Date.now();
                BX.ajax.runComponentAction('devresource:dashboard.new', 'monthly', {
                    mode: 'class',
                    data: data
                }).then(function (response) {
                    if (response.status === 'success') {
                        switch (data.action) {
                            case 'list':
                                _this.items = response.data.items;
                                _this.totalPages = response.data.pageCount;
                                break;
                            case 'add':
                                if (response.data.hasOwnProperty('ID')) {
                                    var newRecord = {
                                        DATE_M: response.data.DATE_M,
                                        PLAN_RF: response.data.PLAN_RF,
                                        PLAN_RB: response.data.PLAN_RB,
                                        PLAN_KZ: response.data.PLAN_KZ,
                                        PLAN_KG: response.data.PLAN_KG,
                                        PLAN_UZ: response.data.PLAN_UZ
                                    };
                                    _this.items.unshift(newRecord);
                                }
                                _this.totalPages = response.data.pageCount;
                                _this.loadPage(_this.page);
                                break;
                            case 'delete':
                            case 'update':
                                _this.items = _this.items.filter(function (item) {
                                    return item.ID !== data.id;
                                });
                                _this.loadPage(_this.page);
                                break;
                        }
                    }
                    var elapsedTime = Date.now() - startTime;
                    if (elapsedTime >= 500) {
                        _this.loading = false;
                    } else {
                        setTimeout(function () {
                            _this.loading = false;
                        }, 500 - elapsedTime);
                    }
                });
            },
            getData: function getData(pageNumber) {
                this.executeAction({
                    pageSize: this.pageSize,
                    pageNumber: pageNumber,
                    action: 'list'
                });
                this.page = pageNumber;
            },
            addMouth: function addMouth() {
                if (this.$bitrix.Data.get('isAdmin')) {
                    this.executeAction({
                        action: 'add'
                    });
                }
            },
            removeMouth: function removeMouth(id) {
                if (this.$bitrix.Data.get('isAdmin')) {
                    this.executeAction({
                        id: id,
                        action: 'delete'
                    });
                }
            },
            loadPage: function loadPage(pageNumber) {
                this.getData(pageNumber);
            },
            formatDate: function formatDate(date) {
                var _date$split = date.split('-'),
                    _date$split2 = babelHelpers.slicedToArray(_date$split, 2),
                    year = _date$split2[0],
                    month = _date$split2[1];
                var months = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
                var monthName = months[parseInt(month) - 1];
                return "".concat(monthName, " ").concat(year);
            },
            handleEditable: function handleEditable(data) {
                this.executeAction({
                    id: data.id,
                    column: data.column,
                    value: data.editedValue,
                    action: 'update'
                });
            }
        },
        // language=Vue
        template: "\n      <div class=\"table-plan-container\">\n      <div v-if=\"items\">\n      <preloader v-if=\"loading\"></preloader>\n      <div v-else>\n        <table class=\"table-plan\">\n          <thead>\n          <tr>\n            <th v-for=\"head in tableHead\">\n              {{ head }}\n            </th>\n          </tr>\n          </thead>\n          <tbody>\n          <tr v-for=\"item in items\">\n            <td>{{ formatDate(item.DATE_M) }}</td>\n            <td>\n              <editable v-bind:value=\"{item:item.PLAN_RF, head:tableHead[1]}\"\n                        v-bind:id=\"item.ID\"\n                        v-bind:column=\"`PLAN_RF`\"\n                        v-on:editable=\"handleEditable\">\n              </editable>\n            </td>\n            <td>\n              <editable v-bind:value=\"{item:item.PLAN_RB, head:tableHead[2]}\"\n                        v-bind:id=\"item.ID\"\n                        v-bind:column=\"`PLAN_RB`\"\n                        v-on:editable=\"handleEditable\">\n              </editable>\n            </td>\n            <td>\n              <editable v-bind:value=\"{item:item.PLAN_KZ, head:tableHead[3]}\"\n                        v-bind:id=\"item.ID\"\n                        v-bind:column=\"`PLAN_KZ`\"\n                        v-on:editable=\"handleEditable\">\n              </editable>\n            </td>\n            <td>\n              <editable v-bind:value=\"{item:item.PLAN_KG, head:tableHead[4]}\"\n                        v-bind:id=\"item.ID\"\n                        v-bind:column=\"`PLAN_KG`\"\n                        v-on:editable=\"handleEditable\">\n              </editable>\n            </td>\n            <td>\n              <editable v-bind:value=\"{item:item.PLAN_UZ, head:tableHead[5]}\"\n                        v-bind:id=\"item.ID\"\n                        v-bind:column=\"`PLAN_UZ`\"\n                        v-on:editable=\"handleEditable\">\n              </editable>\n            </td>\n            <td>\n              <button type=\"button\" v-on:click=\"removeMouth(item.ID)\"\n                      v-bind:disabled=\"$bitrix.Data.get('isAdmin') === undefined\">\n                {{$Bitrix.Loc.getMessage('DELETE_BUTTON_LABEL')}}\n              </button>\n            </td>\n          </tr>\n          </tbody>\n        </table>\n        <div v-if=\"pagination\" class=\"pagination\">\n          <button v-on:click=\"getData(page - 1)\" v-bind:disabled=\"page === 1\">&laquo;</button>\n          <a v-for=\"pageNumber in totalPages\" v-bind:key=\"pageNumber\" v-bind:class=\"{active: pageNumber === page}\"\n             v-on:click=\"getData(pageNumber)\">\n            {{ pageNumber }}\n          </a>\n          <button v-on:click=\"getData(page + 1)\" v-bind:disabled=\"page === totalPages\">&raquo;</button>\n        </div>\n        <div v-else>\n          <p>{{$Bitrix.Loc.getMessage('MONTHLY_PALN_COMPONENT_FAILED_TO_LOAD_PAGINATION')}}</p>\n        </div>\n        <button type=\"button\" v-on:click=\"addMouth\" \n                v-bind:disabled=\"$bitrix.Data.get('isAdmin') === undefined\">\n          {{$Bitrix.Loc.getMessage('MONTHLY_PALN_COMPONENT_ADD_MONTH_LABEL')}}\n        </button>\n      </div>\n    </div>\n    <div v-else>\n      <p>{{$Bitrix.Loc.getMessage('MONTHLY_PALN_COMPONENT_ERROR_TO_DATABASE')}}</p>\n    </div>\n  </div>\n    "
    };

    var Calendar = {
        name: 'Calendar',
        data: function data() {
            return {};
        },
        mounted: function mounted() {
            var _this = this;
            jSuites.calendar(this.$el, {
                format: 'DD.MM.YYYY',
                readonly: 0,
                today: 1,
                time: 0,
                resetButton: true,
                months: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
                weekdays: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
                weekdays_short: ['В', 'П', 'В', 'С', 'Ч', 'П', 'С'],
                textDone: 'Выбрать',
                textReset: 'Очистить',
                textUpdate: 'Обновить',
                fullscreen: false,
                startingDay: 1,
                opened: false,
                onchange: function onchange(instance, val) {
                    _this.$Bitrix.eventEmitter.emit('calendarOnUpdate', val);
                },
                onopen: function onopen(element) {
                    var calendarContainer = element.nextElementSibling;
                    calendarContainer.style = "display: none;";
                }
            });
        },
        template: "<input id=\"datepicker\" />"
    };

    var Tabs = {
        name: 'Tabs',
        data: function data() {
            return {
                tabs: []
            };
        },
        created: function created() {
            this.tabs = this.$children;
        },
        methods: {
            selectTab: function selectTab(selectedTab) {
                this.tabs.forEach(function (tab) {
                    tab.isActive = tab.name == selectedTab.name;
                });
            }
        },
        // language=Vue
        template: "\n    <div>\n        <div class=\"tabs\">\n            <ul class=\"tabs-links-container\">\n                <li v-for=\"tab in tabs\" v-bind:class=\"{ 'is-active': tab.isActive }\">\n                    <a v-bind:href=\"tab.href\" v-on:click=\"selectTab(tab)\">{{ tab.name }}</a>\n                </li>\n            </ul>\n        </div>\n        <div class=\"tabs-details\">\n            <slot></slot>\n        </div>\n    </div>\n    "
    };

    var Tab = {
        name: 'Tab',
        props: {
            name: {
                required: true
            },
            hrefTab: {
                required: true
            },
            selected: {
                "default": false
            }
        },
        data: function data() {
            return {
                isActive: false
            };
        },
        computed: {
            href: function href() {
                return '#' + this.hrefTab.toLowerCase().replace(/ /g, '-');
            }
        },
        mounted: function mounted() {
            this.isActive = this.selected;
        },
        // language=Vue
        template: "<div v-show=\"isActive\"><slot></slot></div>"
    };

    var Table = {
        name: 'Table',
        data: function data() {
            return {
                date: '',
                loading: false,
                everyDayObj: {}
            };
        },
        components: {
            'DailyReport': DailyReport,
            'MonthlyPlan': MonthlyPlan,
            'calendar': Calendar,
            // 'chart': Chart,
            'tabs': Tabs,
            'tab': Tab
        },
        methods: {
            handleDateChange: function handleDateChange() {
                var _this = this;
                this.loading = true;
                var startTime = Date.now();
                BX.ajax.runComponentAction('devresource:dashboard.new', 'daily', {
                    mode: 'class',
                    data: {
                        date: DatePicker["default"].methods.formatDate(this.date, 'DD.MM.YYYY'),
                        old: true
                    }
                }).then(function (response) {
                    if (response.status === 'success') {
                        _this.everyDayObj = response.data.everyDay.everyDay;
                    }
                    var elapsedTime = Date.now() - startTime;
                    if (elapsedTime >= 700) {
                        _this.loading = false;
                    } else {
                        setTimeout(function () {
                            _this.loading = false;
                        }, 700 - elapsedTime);
                    }
                }, function (reject) {
                    _this.loading = false;
                });
            },
            isAdmin: function isAdmin() {
                var _this2 = this;
                BX.ajax.runComponentAction('devresource:dashboard.new', 'isAdmin', {
                    mode: 'class'
                }).then(function (response) {
                    if (response.status === 'success' && response.data === true) {
                        _this2.$bitrix.Data.set('isAdmin', response.data);
                    }
                });
            },
            newSheet: function newSheet() {
                // передаем событие создания новой вкладки в потомок
                this.$Bitrix.eventEmitter.emit('newSheet', true);
            }
        },
        mounted: function mounted() {
            this.isAdmin();
        },
        // language=Vue
        template: "\n          <tabs>\n            <tab v-bind:name=\"$Bitrix.Loc.getMessage('TABLE_COMPONENT_DAILY_REPORT_TAB_NAME')\"\n                 v-bind:selected=\"true\" href-tab=\"daily-report\">\n              <div>\n                \n                <!-- <div><chart></chart></div> -->\n                \n                <div class=\"calendar-container\">\n                  <calendar></calendar>\n                </div>\n                \n                <DailyReport /> \n\n              </div>\n\n            </tab>\n            <tab v-bind:name=\"$Bitrix.Loc.getMessage('TABLE_COMPONENT_MOTHLY_PLAN_TAB_NAME')\" href-tab=\"monthly-plan\">\n              <MonthlyPlan/>\n            </tab>\n          </tabs>\n        "
    };

    function _classPrivateFieldInitSpec(obj, privateMap, value) { _checkPrivateRedeclaration(obj, privateMap); privateMap.set(obj, value); }
    function _checkPrivateRedeclaration(obj, privateCollection) { if (privateCollection.has(obj)) { throw new TypeError("Cannot initialize the same private elements twice on an object"); } }
    var _dashboard = /*#__PURE__*/new WeakMap();
    var Dashboard = /*#__PURE__*/function () {
        function Dashboard(nodeId) {
            babelHelpers.classCallCheck(this, Dashboard);
            _classPrivateFieldInitSpec(this, _dashboard, {
                writable: true,
                value: void 0
            });
            this.rootNode = document.querySelector(nodeId);
            this.attachTemplate();
        }
        babelHelpers.createClass(Dashboard, [{
            key: "attachTemplate",
            value: function attachTemplate() {
                var context = this;
                var restClient = this.restClient;
                babelHelpers.classPrivateFieldSet(this, _dashboard, ui_vue.BitrixVue.createApp({
                    name: 'Dashboard',
                    components: {
                        'Table': Table
                    },
                    beforeCreate: function beforeCreate() {
                        this.$bitrix.Application.set(context);
                        this.$bitrix.RestClient.set(restClient);
                    },
                    // language=Vue
                    template: "<Table />"
                }).mount(this.rootNode));
            }
        }]);
        return Dashboard;
    }();

    exports.Dashboard = Dashboard;

}((this.Devresource = this.Devresource || {}),BX.Event,BX,BX));
//# sourceMappingURL=dashboard.bundle.js.map
