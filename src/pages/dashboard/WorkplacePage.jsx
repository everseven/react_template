import {
  ArrowUpOutlined,
  ApiOutlined,
  CheckCircleOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { Col, Row, Space, Statistic, Tag, Typography } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ChartPanel from '../../components/ChartPanel';
import { getDashboardStatsApi } from '../../services/auth';

function buildCharts(primaryColor) {
  return [
    {
      title: '折线图',
      subtitle: '近七日流量趋势',
      option: {
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
        yAxis: { type: 'value' },
        series: [{ type: 'line', smooth: true, data: [120, 182, 191, 234, 290, 330, 310], lineStyle: { color: primaryColor }, areaStyle: { color: 'rgba(22,119,255,0.15)' } }],
      },
    },
    {
      title: '柱状图',
      subtitle: '渠道转化对比',
      option: {
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: ['搜索', '广告', '社群', '活动', '自然'] },
        yAxis: { type: 'value' },
        series: [{ type: 'bar', data: [88, 126, 74, 110, 96], itemStyle: { color: primaryColor, borderRadius: [6, 6, 0, 0] } }],
      },
    },
    {
      title: '堆叠柱状图',
      subtitle: '部门月度业绩',
      option: {
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        legend: { bottom: 0 },
        xAxis: { type: 'category', data: ['一月', '二月', '三月', '四月'] },
        yAxis: { type: 'value' },
        series: [
          { name: '销售', type: 'bar', stack: 'total', data: [120, 132, 101, 134] },
          { name: '运营', type: 'bar', stack: 'total', data: [220, 182, 191, 234] },
          { name: '客服', type: 'bar', stack: 'total', data: [150, 232, 201, 154] },
        ],
      },
    },
    {
      title: '饼图',
      subtitle: '用户地域分布',
      option: {
        tooltip: { trigger: 'item' },
        legend: { bottom: 0 },
        series: [{ type: 'pie', radius: '62%', data: [{ value: 335, name: '华东' }, { value: 310, name: '华南' }, { value: 234, name: '华北' }, { value: 185, name: '西南' }] }],
      },
    },
    {
      title: '环形图',
      subtitle: '会员层级占比',
      option: {
        tooltip: { trigger: 'item' },
        legend: { bottom: 0 },
        series: [{ type: 'pie', radius: ['45%', '70%'], avoidLabelOverlap: false, data: [{ value: 410, name: '普通' }, { value: 235, name: '白银' }, { value: 180, name: '黄金' }, { value: 90, name: '黑金' }] }],
      },
    },
    {
      title: '散点图',
      subtitle: '客单价与复购率',
      option: {
        tooltip: { trigger: 'item' },
        xAxis: { name: '客单价', type: 'value' },
        yAxis: { name: '复购率', type: 'value' },
        series: [{ type: 'scatter', symbolSize: (val) => val[2], data: [[20, 35, 12], [38, 58, 18], [55, 66, 26], [72, 82, 30], [92, 70, 22]] }],
      },
    },
    {
      title: '雷达图',
      subtitle: '团队能力雷达',
      option: {
        radar: { indicator: [{ name: '执行', max: 100 }, { name: '协作', max: 100 }, { name: '分析', max: 100 }, { name: '创新', max: 100 }, { name: '效率', max: 100 }] },
        series: [{ type: 'radar', data: [{ value: [88, 76, 84, 72, 90], name: '本月' }, { value: [72, 80, 70, 88, 76], name: '上月' }] }],
      },
    },
    {
      title: '仪表盘',
      subtitle: '服务健康度',
      option: {
        series: [{ type: 'gauge', progress: { show: true, width: 18 }, axisLine: { lineStyle: { width: 18 } }, detail: { valueAnimation: true, formatter: '{value}%' }, data: [{ value: 86, name: 'SLA' }] }],
      },
    },
    {
      title: '漏斗图',
      subtitle: '销售转化漏斗',
      option: {
        tooltip: { trigger: 'item' },
        series: [{ type: 'funnel', left: '10%', top: 20, bottom: 20, width: '80%', data: [{ value: 100, name: '曝光' }, { value: 80, name: '点击' }, { value: 60, name: '咨询' }, { value: 40, name: '下单' }, { value: 24, name: '复购' }] }],
      },
    },
    {
      title: 'K 线图',
      subtitle: '商品价格波动',
      option: {
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: ['03-25', '03-26', '03-27', '03-28', '03-29'] },
        yAxis: { scale: true, type: 'value' },
        series: [{ type: 'candlestick', data: [[20, 34, 10, 38], [40, 35, 30, 50], [31, 38, 33, 44], [38, 15, 5, 42], [15, 29, 10, 33]] }],
      },
    },
  ];
}

export default function WorkplacePage() {
  const { t } = useTranslation();
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeProjects: 0,
    conversionRate: '0%',
    pendingTasks: 0,
  });

  useEffect(() => {
    getDashboardStatsApi().then(setStats);
  }, []);

  const chartCards = useMemo(() => buildCharts('#1677ff'), []);

  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <div>
        <Typography.Title level={2}>{t('welcome')}</Typography.Title>
        <Typography.Paragraph type="secondary">
          首页接入了 ECharts，下面展示 10 种常见图表类型，方便你继续扩展为真实业务看板。
        </Typography.Paragraph>
      </div>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12} xl={6}>
          <Statistic title="用户总数" value={stats.totalUsers} prefix={<TeamOutlined />} />
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Statistic title="进行中项目" value={stats.activeProjects} prefix={<ApiOutlined />} />
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Statistic title="转化率" value={stats.conversionRate} prefix={<ArrowUpOutlined />} />
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Statistic title="待办事项" value={stats.pendingTasks} prefix={<CheckCircleOutlined />} />
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        {chartCards.map((chart) => (
          <Col key={chart.title} xs={24} md={12} xxl={8}>
            <ChartPanel title={chart.title} subtitle={chart.subtitle} option={chart.option} />
          </Col>
        ))}
      </Row>
      <Space wrap>
        <Tag color="blue">ECharts</Tag>
        <Tag color="cyan">折线 / 柱状 / 堆叠柱状</Tag>
        <Tag color="geekblue">饼图 / 环形图</Tag>
        <Tag color="purple">散点 / 雷达 / 仪表盘</Tag>
        <Tag color="magenta">漏斗 / K线</Tag>
      </Space>
    </Space>
  );
}
