import 'calendar.css';

export const Calendar = {
    name: 'Calendar',
    data() {
        return {}
    },
    mounted() {
        jSuites.calendar(this.$el,
            {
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
                onchange: (instance, val) => {
                    this.$Bitrix.eventEmitter.emit('calendarOnUpdate', val);
                },
                onopen: (element) => {
                    let calendarContainer = element.nextElementSibling;
                    calendarContainer.style = "display: none;"
                }
            }
        );
    },
    template: `<input id="datepicker" />`
}