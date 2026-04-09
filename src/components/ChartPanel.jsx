import ReactECharts from 'echarts-for-react';
import { Card, Typography } from 'antd';

export default function ChartPanel({ title, subtitle, option, height = 280, className = '' }) {
  return (
    <Card className={`chart-panel ${className}`.trim()} bordered={false}>
      <div className="chart-panel__header">
        <Typography.Title level={5} style={{ margin: 0 }}>
          {title}
        </Typography.Title>
        {subtitle ? <Typography.Text type="secondary">{subtitle}</Typography.Text> : null}
      </div>
      <ReactECharts option={option} style={{ height, width: '100%' }} notMerge lazyUpdate />
    </Card>
  );
}
