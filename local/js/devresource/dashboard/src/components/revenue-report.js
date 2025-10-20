import {BaseEvent} from "main.core.events";
import './revenue-report.css';

export const RevenueReport = {
    name: 'RevenueReport',
    props: {
        search: {type: Boolean, required: true, default: true},
        columnDrag: {type: Boolean, required: true, default: true},
        allowComments: {type: Boolean, required: true, default: true},
        defaultColWidth: {type: Number, required: true, default: 100},
        about: {type: Boolean, required: true, default: false},
        text: {type: Object, required: true},
        toolbar: {type: Array, required: true},
        tableOverflow: {type: Boolean, required: true, default: true},
        rowResize: {type: Boolean, required: true, default: true},
        columnSorting: {type: Boolean, required: true, default: false},
    },
    data() {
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
                    A1: [4, 1], A2: [4, 1], A3: [4, 1],
                    A4: [4, 1], A5: [4, 1], A6: [4, 1],
                    A7: [4, 1], A8: [4, 1], A9: [4, 1],
                    A10: [4, 1], A11: [4, 1], A12: [4, 1],
                    A13: [4, 1], A14: [4, 1], A15: [4, 1],
                    A16: [4, 1], A17: [4, 1], E1: [2, 1],
                    G1: [2, 1], I1: [2, 1], K1: [2, 1],
                    M1: [2, 1], O1: [2, 1], O2: [2, 1]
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
                        case 'A8':
                        case 'A9':
                            cell.setAttribute('title', 'показатель тыс. руб. делим на 1000 и округляем');
                            cell.classList.add('jexcel_comments');
                            break
                        case 'A11':
                            cell.setAttribute('title', '((показатель 9 (тыс. руб.) / показатель 9 (шт.) / 1000) и округляем до одного знака после запятой');
                            cell.classList.add('jexcel_comments');
                            break
                        case 'A12':
                            cell.setAttribute('title', '((показатель 9 (тыс. руб.) / показатель 9 (шт.) / 1000) ТОЛЬКО С ДАТОЙ АВТОРИЗАЦИИ ПРОШЛЫЙ МЕСЯЦ и округляем до одного знака после запятой');
                            cell.classList.add('jexcel_comments');
                            break
                        case 'A13':
                            cell.setAttribute('title', '(показатель 5 (шт.) / показатель 4 (шт.) * 100) и округляем до двух знаков после запятой');
                            cell.classList.add('jexcel_comments');
                            break
                        case 'A14':
                            cell.setAttribute('title', '(показатель 8 (шт.) / (показатель 5 (шт.) + показатель 7 (шт.)) * 100) и округляем до двух знаков после запятой');
                            cell.classList.add('jexcel_comments');
                            break
                        case 'A15':
                            cell.setAttribute('title', 'показатель 9 (тыс. руб.) / (кол-во календарных дней по текущий день включительно * кол-во дней в месяце) и округляем до целого в меньшую сторону');
                            cell.classList.add('jexcel_comments');
                            break
                        case 'A17':
                            cell.setAttribute('title', '(показатель 14 (тыс. руб.) / показатель 15 (тыс. руб.) * 100) и округляем до двух знаков после запятой');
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
            this.revenueReport.url += '&date=' + event.getData();
            this.spreadsheetInstance = jspreadsheet(this.$el, this.revenueReport);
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
        setStyles() {

            let styles = {};
            let keysOne = ["A2", "A3", "A4", "A5", "A6", "A7", "A8", "A9", "A10", "A11", "A12", "A13", "A14", "A15", "A16", "A17"],
                keysTwo = ["A1", "E1", "G1", "I1", "K1", "M1", "O1", "O2"];

            keysOne.forEach(key => {
                styles[key] = "font-weight: 500; text-align: left;";
            });

            keysTwo.forEach(key => {
                styles[key] = "font-weight: 500; text-align: center; background-color: #feb386;";
            });

            return styles;
        }
    },
    // language=Vue
    template: `
      <div id="revenue-report"></div>`
}