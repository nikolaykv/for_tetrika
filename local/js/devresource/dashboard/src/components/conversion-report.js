import './conversion-report.css';

export const ConversionReport = {
    name: 'ConversionReport',
    props: {
        search: {type: Boolean, required: true, default: true},
        columnDrag: {type: Boolean, required: true, default: true},
        allowComments: {type: Boolean, required: true, default: true},
        defaultColWidth: {type: Number, required: true, default: 100},
        about: {type: Boolean, required: true, default: false},
        text: {type: Object, required: true},
        toolbar: {type: Array, required: true},
        rowResize: {type: Boolean, required: true, default: true},
        columnSorting: {type: Boolean, required: true, default: false},
    },
    data() {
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
                    A1: [5, 1], A2: [5, 1], A3: [5, 1],
                    A4: [5, 1], A5: [5, 1], A6: [5, 1],
                    A7: [5, 1], A8: [5, 1], A9: [5, 1],
                    A10: [5, 1], A11: [5, 1], A12: [5, 1],
                    A13: [5, 1], A14: [5, 1]
                },
                toolbar: [
                    {
                        type: 'i',
                        content: 'undo',
                        onclick: (event, instance) => {
                            instance.undo();
                        }
                    },
                    {
                        type: 'i',
                        content: 'redo',
                        onclick: (event, instance) => {
                            instance.redo();
                        }
                    },
                    {
                        type: 'i',
                        content: 'save',
                        onclick: (event, instance) => {
                            instance.download();
                        }
                    }, ...this.toolbar
                ],
                style: this.setStyles(),
                updateTable: function (instance, cell, col, row, val, label, cellName) {
                    cell.classList.add('readonly');

                    switch (cellName) {
                        case 'A9':
                            cell.setAttribute('title', '(показатель 5 (шт.) / показатель 4 (шт.) * 100) и округляем до двух знаков после запятой');
                            cell.classList.add('jexcel_comments');
                            break
                        case 'A10':
                            cell.setAttribute('title', '(показатель 7 (шт.) + сделки в стадии "Клиент не вышел на связь" (шт.) + сделки в стадии "Отмена клиентом на подачу" (шт.)) / показатель 3 (шт.) * 100 и округляем до двух знаков после запятой');
                            cell.classList.add('jexcel_comments');
                            break
                        case 'A11':
                            cell.setAttribute('title', '(показатель 6 (шт.) / (показатель 5 (шт.) + кол-во одобренных заявок на утро первого числа месяца) * 100) и округляем до двух знаков после запятой');
                            cell.classList.add('jexcel_comments');
                            break
                        case 'A12':
                            cell.setAttribute('title', '(показатель 6 (шт.) / показатель 3 (шт.) * 100) и округляем до двух знаков после запятой');
                            cell.classList.add('jexcel_comments');
                            break
                        case 'A13':
                            cell.setAttribute('title', 'сделки в стадии "Клиент не вышел на связь" за месяц (шт.) / показатель 3 (шт.) * 100 и округляем до двух знаков после запятой');
                            cell.classList.add('jexcel_comments');
                            break
                        case 'A14':
                            cell.setAttribute('title', 'показатель 7 (шт.) / сделки во всех стадиях, исключая "Отмена клиентом на подачу", "Клиент не вышел на связь" * 100 и округляем до двух знаков после запятой');
                            cell.classList.add('jexcel_comments');
                            break
                    }
                },
            },
        }
    },
    created() {
        this.$Bitrix.eventEmitter.subscribe('calendarOnUpdate', (event: BaseEvent) => {
            if (this.spreadsheetInstance) {
                this.spreadsheetInstance.destroy();
            }
            this.conversionReport.url += '&date=' + event.getData();
            this.spreadsheetInstance = jspreadsheet(this.$el, this.conversionReport);
        });
    },
    methods: {
        setStyles() {
            let styles = {
                A1: "font-weight: 500; text-align: left; background-color: #feb386;",
            };
            let keysOne = ["A3", "A4", "A5", "A6", "A7", "A8", "A9", "A10", "A11", "A12", "A13", "A14"],
                keysTwo = ["A2", "E1", "F1", "G1", "H1", "I1", "J1", "K1", "K2"];

            keysOne.forEach(key => {
                styles[key] = "font-weight: 500; text-align: left;";
            });
            keysTwo.forEach(key => {
                styles[key] = "font-weight: 500; background-color: #feb386;";
            });
            return styles;
        }
    },
    // language=Vue
    template: `<div id="conversion-report"></div>`
}