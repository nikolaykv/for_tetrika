import './chart.css';

export const Chart = {
    name: 'Chart',
    data(): object {
        return {
            dealsAuth: this.deals(),
            dealsAuth1: this.deals1(),
        };
    },
    methods: {
        deals() {
            let res = null;
            BX.ajax({
                url: "/bitrix/services/main/ajax.php?mode=class&c=devresource:dashboard.new&action=chart&sessid=" + BX.bitrix_sessid(),
                dataType: 'json',
                async: false,
                onsuccess: function (data) {
                    res = data;
                }
            })

            return res;
        },
        deals1() {
            let res = null;
            BX.ajax({
                url: "/bitrix/services/main/ajax.php?mode=class&c=devresource:dashboard.new&action=chart1&sessid=" + BX.bitrix_sessid(),
                dataType: 'json',
                async: false,
                onsuccess: function (data) {
                    res = data;
                }
            })

            return res;
        }
    },
    mounted() {

        let chart = am4core.create("chartdiv", am4charts.XYChart);
        let data = [];

        for (let i = 0; i < 366; i++) {
            data.push({ date1: new Date(2023, 0, i), value1: this.dealsAuth.data[i]});
        }
        for (let i = 0; i < 366; i++) {
            data.push({  date2: new Date(2023, 0, i), value2: this.dealsAuth1.data[i]});
        }

        chart.data = data;

        let dateAxis = chart.xAxes.push(new am4charts.DateAxis());
        dateAxis.renderer.grid.template.location = 0;
        dateAxis.renderer.labels.template.fill = am4core.color("#e59165");

        let dateAxis2 = chart.xAxes.push(new am4charts.DateAxis());
        dateAxis2.renderer.grid.template.location = 0;
        dateAxis2.renderer.labels.template.fill = am4core.color("#dfcc64");


        let valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
        valueAxis.tooltip.disabled = true;
        valueAxis.renderer.labels.template.fill = am4core.color("#e59165");

        valueAxis.renderer.minWidth = 60;

        let valueAxis2 = chart.yAxes.push(new am4charts.ValueAxis());
        valueAxis2.tooltip.disabled = true;
        valueAxis2.renderer.labels.template.fill = am4core.color("#dfcc64");
        valueAxis2.renderer.minWidth = 60;
        valueAxis2.syncWithAxis = valueAxis;


        let series = chart.series.push(new am4charts.LineSeries());
        series.name = "Авторизовано";
        series.dataFields.dateX = "date1";
        series.dataFields.valueY = "value1";
        series.tooltipText = "{valueY.value}";
        series.fill = am4core.color("#e59165");
        series.stroke = am4core.color("#e59165");


        let series2 = chart.series.push(new am4charts.LineSeries());
        series2.name = "Подано в банки";
        series2.dataFields.dateX = "date2";
        series2.dataFields.valueY = "value2";
        series2.yAxis = valueAxis2;
        series2.xAxis = dateAxis2;
        series2.tooltipText = "{valueY.value}";
        series2.fill = am4core.color("#dfcc64");
        series2.stroke = am4core.color("#dfcc64");

        chart.cursor = new am4charts.XYCursor();
        chart.cursor.xAxis = dateAxis2;

        let scrollbarX = new am4charts.XYChartScrollbar();
        scrollbarX.series.push(series);
        chart.scrollbarX = scrollbarX;

        chart.legend = new am4charts.Legend();
        chart.legend.parent = chart.plotContainer;
        chart.legend.zIndex = 100;

        valueAxis2.renderer.grid.template.strokeOpacity = 0.07;
        dateAxis2.renderer.grid.template.strokeOpacity = 0.07;
        dateAxis.renderer.grid.template.strokeOpacity = 0.07;
        valueAxis.renderer.grid.template.strokeOpacity = 0.07;


    },
    beforeDestroy() {
        if (this.chart) {
            this.chart.dispose();
        }
    },

    // language=Vue
    template: `<div id="chartdiv"></div>`
}