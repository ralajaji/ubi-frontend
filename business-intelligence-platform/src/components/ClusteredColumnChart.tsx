import { useEffect, useRef, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import * as am5 from '@amcharts/amcharts5';
import * as am5xy from '@amcharts/amcharts5/xy';
import am5themes_Animated from '@amcharts/amcharts5/themes/Animated';
import type { MonthlyData } from '../types/trademarkAppeals';

interface ClusteredColumnChartProps {
  data: MonthlyData[];
  statusFields: { field: string; name: string; color?: string }[];
}

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

export default function ClusteredColumnChart({ data, statusFields }: ClusteredColumnChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const chartData = useMemo(() => {
    const months = isRTL ? MONTHS_AR : MONTHS_EN;
    return data.map(item => {
      const monthNum = typeof item.month === 'number' ? item.month : parseInt(String(item.month), 10);
      const monthIndex = (monthNum >= 1 && monthNum <= 12) ? monthNum - 1 : 0;
      return {
        ...item,
        month: months[monthIndex] || String(item.month),
      };
    });
  }, [data, isRTL]);

  useEffect(() => {
    if (!chartRef.current || chartData.length === 0) return;

    const root = am5.Root.new(chartRef.current);
    root.setThemes([am5themes_Animated.new(root)]);

    const chart = root.container.children.push(
      am5xy.XYChart.new(root, {
        panX: false,
        panY: false,
        paddingLeft: 20,
        paddingRight: 30,
        paddingTop: 30,
        paddingBottom: 10,
        wheelX: 'panX',
        wheelY: 'zoomX',
        layout: root.verticalLayout,
      })
    );

    // Legend
    const legend = chart.children.push(
      am5.Legend.new(root, {
        centerX: am5.p50,
        x: am5.p50,
        layout: root.horizontalLayout,
        marginTop: 15,
        marginBottom: 10,
      })
    );

    legend.labels.template.setAll({
      fontSize: 13,
      oversizedBehavior: 'none',
      minWidth: 60,
      textAlign: isRTL ? 'right' : 'left',
    });

    legend.itemContainers.template.setAll({
      paddingLeft: 10,
      paddingRight: 10,
    });

    legend.markers.template.setAll({
      width: 12,
      height: 12,
    });

    // X Axis
    const xRenderer = am5xy.AxisRendererX.new(root, {
      cellStartLocation: 0.1,
      cellEndLocation: 0.9,
      minorGridEnabled: true,
    });

    xRenderer.labels.template.setAll({
      text: '{category}',
      fontSize: 12,
      paddingTop: 5,
      oversizedBehavior: 'wrap',
      maxWidth: 80,
      textAlign: 'center',
    });

    xRenderer.grid.template.setAll({
      location: 1,
    });

    const xAxis = chart.xAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: 'month',
        renderer: xRenderer,
      })
    );

    xAxis.data.setAll(chartData);

    // Y Axis
    const yRenderer = am5xy.AxisRendererY.new(root, {
      strokeOpacity: 0.1,
      minGridDistance: 30,
    });

    yRenderer.labels.template.setAll({
      fontSize: 12,
      paddingRight: 10,
    });

    const yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        renderer: yRenderer,
      })
    );

    // Series
    statusFields.forEach((status) => {
      const series = chart.series.push(
        am5xy.ColumnSeries.new(root, {
          name: status.name,
          xAxis: xAxis,
          yAxis: yAxis,
          valueYField: status.field,
          categoryXField: 'month',
        })
      );

      series.columns.template.setAll({
        width: am5.percent(90),
        strokeOpacity: 0,
        fill: status.color ? am5.color(status.color) : undefined,
        tooltipHTML: `
          <div style="
            padding: 8px 12px;
            font-size: 13px;
            direction: ${isRTL ? 'rtl' : 'ltr'};
            text-align: ${isRTL ? 'right' : 'left'};
            min-width: 120px;
            max-width: 250px;
            word-wrap: break-word;
          ">
            <div style="font-weight: 600; margin-bottom: 4px;">{name}</div>
            <div>{categoryX}: {valueY}</div>
          </div>
        `,
        tooltip: am5.Tooltip.new(root, {
          pointerOrientation: 'horizontal',
          paddingTop: 0,
          paddingBottom: 0,
          paddingLeft: 0,
          paddingRight: 0,
        }),
      });

      series.data.setAll(chartData);
      series.appear();

      series.bullets.push(function () {
        return am5.Bullet.new(root, {
          locationY: 0,
          sprite: am5.Label.new(root, {
            text: '{valueY}',
            fill: root.interfaceColors.get('alternativeText'),
            centerY: 0,
            centerX: am5.p50,
            populateText: true,
          }),
        });
      });

      legend.data.push(series);
    });

    chart.appear(1000, 100);

    return () => {
      root.dispose();
    };
  }, [chartData, statusFields, isRTL]);

  return <div ref={chartRef} className="w-full h-[400px]" />;
}
