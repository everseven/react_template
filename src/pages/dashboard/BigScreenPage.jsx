import { Col, Progress, Row, Space, Statistic, Table, Tag, Typography } from 'antd';
import ChartPanel from '../../components/ChartPanel';

const warningColumns = [
  { title: '站点', dataIndex: 'site', key: 'site' },
  { title: '告警类型', dataIndex: 'type', key: 'type' },
  { title: '等级', dataIndex: 'level', key: 'level', render: (value) => <Tag color={value === '高' ? 'red' : value === '中' ? 'orange' : 'blue'}>{value}</Tag> },
  { title: '状态', dataIndex: 'status', key: 'status' },
];

const warningData = [
  { key: '1', site: '华东一号仓', type: '温湿度异常', level: '高', status: '处理中' },
  { key: '2', site: '深圳前置仓', type: '设备离线', level: '中', status: '待确认' },
  { key: '3', site: '成都分拨中心', type: '库存预警', level: '低', status: '已恢复' },
  { key: '4', site: '苏州门店', type: '客流拥堵', level: '中', status: '处理中' },
];

const mapOption = {
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category', boundaryGap: false, data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'] },
  yAxis: { type: 'value' },
  series: [
    { type: 'line', smooth: true, areaStyle: { color: 'rgba(0,255,240,0.18)' }, lineStyle: { color: '#14f1ff' }, data: [120, 132, 201, 154, 290, 330, 280] },
  ],
};

const donutOption = {
  legend: { bottom: 0, textStyle: { color: '#9fb4d9' } },
  series: [
    {
      type: 'pie',
      radius: ['50%', '72%'],
      label: { color: '#d8ebff' },
      data: [
        { value: 42, name: '仓储' },
        { value: 28, name: '运输' },
        { value: 18, name: '门店' },
        { value: 12, name: '线上' },
      ],
    },
  ],
};

const barOption = {
  grid: { left: 40, right: 16, top: 24, bottom: 24 },
  xAxis: { type: 'category', data: ['沪', '深', '杭', '成', '武'], axisLabel: { color: '#9fb4d9' } },
  yAxis: { type: 'value', axisLabel: { color: '#9fb4d9' } },
  series: [
    {
      type: 'bar',
      data: [86, 92, 78, 69, 88],
      itemStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: '#27f7ff' },
            { offset: 1, color: '#2f7bff' },
          ],
        },
        borderRadius: [8, 8, 0, 0],
      },
    },
  ],
};

const radarOption = {
  radar: {
    indicator: [
      { name: '稳定性', max: 100 },
      { name: '履约率', max: 100 },
      { name: '满意度', max: 100 },
      { name: '效率', max: 100 },
      { name: '成本', max: 100 },
    ],
    splitArea: { areaStyle: { color: ['rgba(25,45,82,0.6)', 'rgba(18,33,60,0.9)'] } },
    axisName: { color: '#b8d1ff' },
  },
  series: [{ type: 'radar', data: [{ value: [92, 84, 88, 79, 70], areaStyle: { color: 'rgba(39,247,255,0.28)' }, lineStyle: { color: '#27f7ff' } }] }],
};

export default function BigScreenPage() {
  return (
    <div className="big-screen-page">
      <div className="big-screen-hero">
        <div>
          <Typography.Title level={2} style={{ color: '#f3fbff', marginBottom: 8 }}>
            智能运营指挥中心
          </Typography.Title>
          <Typography.Text style={{ color: '#8fb6d9' }}>
            大屏示例页采用深色霓虹风格，适合作为监控、物流、园区、能源等可视化项目起点。
          </Typography.Text>
        </div>
        <Space size={24} wrap>
          <div className="big-screen-kpi">
            <span>今日订单</span>
            <strong>28,491</strong>
          </div>
          <div className="big-screen-kpi">
            <span>活跃设备</span>
            <strong>1,284</strong>
          </div>
          <div className="big-screen-kpi">
            <span>异常事件</span>
            <strong>17</strong>
          </div>
        </Space>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={6}>
          <div className="screen-card stat-stack">
            <Statistic title="仓储利用率" value={78.6} suffix="%" valueStyle={{ color: '#e6f6ff' }} />
            <Progress percent={78.6} strokeColor="#27f7ff" trailColor="rgba(255,255,255,0.08)" />
            <Statistic title="平均出库时效" value={42} suffix="min" valueStyle={{ color: '#e6f6ff' }} />
            <Progress percent={66} strokeColor="#2f7bff" trailColor="rgba(255,255,255,0.08)" />
          </div>
        </Col>
        <Col xs={24} xl={12}>
          <ChartPanel title="全域实时流量" subtitle="24 小时监控曲线" option={mapOption} height={340} className="screen-card screen-card--dark" />
        </Col>
        <Col xs={24} xl={6}>
          <ChartPanel title="渠道占比" subtitle="业务结构分布" option={donutOption} height={340} className="screen-card screen-card--dark" />
        </Col>
        <Col xs={24} xl={8}>
          <ChartPanel title="城市履约评分" subtitle="重点区域排名" option={barOption} height={300} className="screen-card screen-card--dark" />
        </Col>
        <Col xs={24} xl={8}>
          <ChartPanel title="综合能力雷达" subtitle="多维运营评估" option={radarOption} height={300} className="screen-card screen-card--dark" />
        </Col>
        <Col xs={24} xl={8}>
          <div className="screen-card screen-card--dark screen-table-card">
            <Typography.Title level={5} style={{ color: '#f3fbff', marginTop: 0 }}>
              实时告警列表
            </Typography.Title>
            <Table columns={warningColumns} dataSource={warningData} pagination={false} size="small" className="screen-table" />
          </div>
        </Col>
      </Row>
    </div>
  );
}
