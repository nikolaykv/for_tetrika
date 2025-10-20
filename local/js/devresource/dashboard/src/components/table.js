import {DailyReport} from "./daily-report";
import {MonthlyPlan} from "./monthly-plan";
import {Calendar} from "./calendar";
// import {Chart} from "./chart";
import {Tabs} from "./tabs";
import {Tab} from "./tab";

import './table.css';

export const Table =
    {
        name: 'Table',
        data(): object {
            return {
                date: '',
                loading: false,
                everyDayObj: {},
            };
        },
        components: {
            'DailyReport': DailyReport,
            'MonthlyPlan': MonthlyPlan,
            'calendar': Calendar,
            // 'chart': Chart,
            'tabs': Tabs,
            'tab': Tab,
        },
        methods: {
            handleDateChange() {
                this.loading = true;
                const startTime = Date.now();

                BX.ajax.runComponentAction('devresource:dashboard.new', 'daily', {
                    mode: 'class',
                    data: {date: DatePicker.default.methods.formatDate(this.date, 'DD.MM.YYYY'), old: true},
                }).then(response => {
                    if (response.status === 'success') {
                        this.everyDayObj = response.data.everyDay.everyDay;
                    }
                    const elapsedTime = Date.now() - startTime;
                    if (elapsedTime >= 700) {
                        this.loading = false;
                    } else {
                        setTimeout(() => {
                            this.loading = false;
                        }, 700 - elapsedTime);
                    }
                }, reject => {
                    this.loading = false;
                });
            },
            isAdmin() {
                BX.ajax.runComponentAction('devresource:dashboard.new', 'isAdmin', {
                    mode: 'class',
                }).then(response => {
                    if (response.status === 'success' && response.data === true) {
                        this.$bitrix.Data.set('isAdmin', response.data);
                    }
                })
            },
            newSheet() {
                // передаем событие создания новой вкладки в потомок
                this.$Bitrix.eventEmitter.emit('newSheet', true);
            }
        },
        mounted() {
            this.isAdmin();
        },
        // language=Vue
        template: `
          <tabs>
            <tab v-bind:name="$Bitrix.Loc.getMessage('TABLE_COMPONENT_DAILY_REPORT_TAB_NAME')"
                 v-bind:selected="true" href-tab="daily-report">
              <div>

                <!-- <div><chart></chart></div> -->

                <div class="calendar-container">
                  <calendar></calendar>
                </div>

                <DailyReport />

              </div>

            </tab>
            <tab v-bind:name="$Bitrix.Loc.getMessage('TABLE_COMPONENT_MOTHLY_PLAN_TAB_NAME')" href-tab="monthly-plan">
              <MonthlyPlan/>
            </tab>
          </tabs>
        `
    };