import {Preloader} from "./preloader.js";
import {Editable} from "./editable.js";
import {Loc} from 'main.core';
import './monthly-plan.css';

export const MonthlyPlan = {
    name: 'MonthlyPlan',
    components: {
        'preloader': Preloader,
        'editable': Editable,
    },
    data() {
        return {
            tableHead: ['Дата', 'План по РФ', 'План по РБ', 'План по КЗ', 'План по КГ', 'План по УЗ', ' '],
            items: null,
            page: 1,
            pageSize: 5,
            totalPages: 0,
            loading: false,
        }
    },
    computed: {
        pagination() {
            return this.totalPages > 1;
        }
    },
    mounted() {
        this.getData(this.page);
    },
    methods: {
        executeAction(data = {}) {
            this.loading = true;
            const startTime = Date.now();
            BX.ajax.runComponentAction('devresource:dashboard.new', 'monthly', {
                mode: 'class',
                data: data,
            }).then(response => {
                if (response.status === 'success') {
                    switch (data.action) {
                        case 'list':
                            this.items = response.data.items;
                            this.totalPages = response.data.pageCount;
                            break;
                        case 'add':
                            if (response.data.hasOwnProperty('ID')) {
                                const newRecord = {
                                    DATE_M: response.data.DATE_M,
                                    PLAN_RF: response.data.PLAN_RF,
                                    PLAN_RB: response.data.PLAN_RB,
                                    PLAN_KZ: response.data.PLAN_KZ,
                                    PLAN_KG: response.data.PLAN_KG,
                                    PLAN_UZ: response.data.PLAN_UZ,
                                };
                                this.items.unshift(newRecord);
                            }
                            this.totalPages = response.data.pageCount;
                            this.loadPage(this.page);
                            break;
                        case 'delete':
                        case 'update':
                            this.items = this.items.filter(item => item.ID !== data.id);
                            this.loadPage(this.page);
                            break;
                    }
                }

                const elapsedTime = Date.now() - startTime;
                if (elapsedTime >= 500) {
                    this.loading = false;
                } else {
                    setTimeout(() => {
                        this.loading = false;
                    }, 500 - elapsedTime);
                }
            });
        },
        getData(pageNumber) {
            this.executeAction( {
                pageSize: this.pageSize,
                pageNumber: pageNumber,
                action: 'list'
            });
            this.page = pageNumber;
        },
        addMouth() {
            if (this.$bitrix.Data.get('isAdmin')) {
                this.executeAction({action:'add'});
            }
        },
        removeMouth(id) {
            if (this.$bitrix.Data.get('isAdmin')) {
                this.executeAction({id: id, action: 'delete'});
            }
        },
        loadPage(pageNumber) {
            this.getData(pageNumber);
        },
        formatDate(date) {
            const [year, month] = date.split('-');
            const months = [
                'январь', 'февраль', 'март',
                'апрель', 'май', 'июнь', 'июль',
                'август', 'сентябрь', 'октябрь',
                'ноябрь', 'декабрь'
            ];
            const monthName = months[parseInt(month) - 1];
            return `${monthName} ${year}`;
        },
        handleEditable: function (data) {
            this.executeAction( {
                id: data.id,
                column: data.column,
                value: data.editedValue,
                action: 'update'
            });
        }
    },
    // language=Vue
    template: `
      <div class="table-plan-container">
        <div v-if="items">
          <preloader v-if="loading"></preloader>
          <div v-else>
            <table class="table-plan">
              <thead>
              <tr>
                <th v-for="head in tableHead">
                  {{ head }}
                </th>
              </tr>
              </thead>
              <tbody>
              <tr v-for="item in items">
                <td>{{ formatDate(item.DATE_M) }}</td>
                <td>
                  <editable v-bind:value="{item:item.PLAN_RF, head:tableHead[1]}"
                            v-bind:id="item.ID"
                            v-bind:column="\`PLAN_RF\`"
                            v-on:editable="handleEditable">
                  </editable>
                </td>
                <td>
                  <editable v-bind:value="{item:item.PLAN_RB, head:tableHead[2]}"
                            v-bind:id="item.ID"
                            v-bind:column="\`PLAN_RB\`"
                            v-on:editable="handleEditable">
                  </editable>
                </td>
                <td>
                  <editable v-bind:value="{item:item.PLAN_KZ, head:tableHead[3]}"
                            v-bind:id="item.ID"
                            v-bind:column="\`PLAN_KZ\`"
                            v-on:editable="handleEditable">
                  </editable>
                </td>
                <td>
                  <editable v-bind:value="{item:item.PLAN_KG, head:tableHead[4]}"
                            v-bind:id="item.ID"
                            v-bind:column="\`PLAN_KG\`"
                            v-on:editable="handleEditable">
                  </editable>
                </td>
                <td>
                  <editable v-bind:value="{item:item.PLAN_UZ, head:tableHead[5]}"
                            v-bind:id="item.ID"
                            v-bind:column="\`PLAN_UZ\`"
                            v-on:editable="handleEditable">
                  </editable>
                </td>
                <td>
                  <button type="button" v-on:click="removeMouth(item.ID)"
                          v-bind:disabled="$bitrix.Data.get('isAdmin') === undefined">
                    {{$Bitrix.Loc.getMessage('DELETE_BUTTON_LABEL')}}
                  </button>
                </td>
              </tr>
              </tbody>
            </table>
            <div v-if="pagination" class="pagination">
              <button v-on:click="getData(page - 1)" v-bind:disabled="page === 1">&laquo;</button>
              <a v-for="pageNumber in totalPages" v-bind:key="pageNumber" v-bind:class="{active: pageNumber === page}"
                 v-on:click="getData(pageNumber)">
                {{ pageNumber }}
              </a>
              <button v-on:click="getData(page + 1)" v-bind:disabled="page === totalPages">&raquo;</button>
            </div>
            <div v-else>
              <p>{{$Bitrix.Loc.getMessage('MONTHLY_PALN_COMPONENT_FAILED_TO_LOAD_PAGINATION')}}</p>
            </div>
            <button type="button" v-on:click="addMouth"
                    v-bind:disabled="$bitrix.Data.get('isAdmin') === undefined">
              {{$Bitrix.Loc.getMessage('MONTHLY_PALN_COMPONENT_ADD_MONTH_LABEL')}}
            </button>
          </div>
        </div>
        <div v-else>
          <p>{{$Bitrix.Loc.getMessage('MONTHLY_PALN_COMPONENT_ERROR_TO_DATABASE')}}</p>
        </div>
      </div>
    `
}