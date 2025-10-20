import {ConversionReport} from "./conversion-report";
import {RevenueReport} from "./revenue-report";
import {Loc} from 'main.core';

export const DailyReport = {
    name: 'DailyReport',
    data() {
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
            toolbar: [
                {
                    type: 'select',
                    k: 'font-family',
                    v: ['Arial', 'Verdana']
                },
                {
                    type: 'select',
                    k: 'font-size',
                    v: ['9px', '10px', '11px', '12px', '13px', '14px', '15px', '16px', '17px', '18px', '19px', '20px']
                },
                {
                    type: 'i',
                    content: 'format_align_left',
                    k: 'text-align',
                    v: 'left'
                },
                {
                    type: 'i',
                    content: 'format_align_center',
                    k: 'text-align',
                    v: 'center'
                },
                {
                    type: 'i',
                    content: 'format_align_right',
                    k: 'text-align',
                    v: 'right'
                },
                {
                    type: 'i',
                    content: 'format_bold',
                    k: 'font-weight',
                    v: 'bold'
                },
                {
                    type: 'color',
                    content: 'format_color_text',
                    k: 'color'
                },
                {
                    type: 'color',
                    content: 'format_color_fill',
                    k: 'background-color'
                },
            ]
        }
    },
    components: {
        'RevenueReport': RevenueReport,
        'ConversionReport': ConversionReport
    },
    // language=Vue
    template: `
      <div id="daily-report">
        <div>
          <RevenueReport
              v-bind:search="this.search"
              v-bind:columnDrag="this.columnDrag"
              v-bind:allowComments="this.allowComments"
              v-bind:defaultColWidth="this.defaultColWidth"
              v-bind:about="this.about"
              v-bind:text="this.text"
              v-bind:toolbar="this.toolbar"
              v-bind:tableOverflow="this.tableOverflow"
              v-bind:rowResize="this.rowResize"
              v-bind:columnSorting="this.columnSorting"
          />
        </div>
        <div>
          <ConversionReport
              v-bind:search="this.search"
              v-bind:columnDrag="this.columnDrag"
              v-bind:allowComments="this.allowComments"
              v-bind:defaultColWidth="this.defaultColWidth"
              v-bind:about="this.about"
              v-bind:text="this.text"
              v-bind:toolbar="this.toolbar"
              v-bind:rowResize="this.rowResize"
              v-bind:columnSorting="this.columnSorting"
          />
        </div>
      </div>
    `
}