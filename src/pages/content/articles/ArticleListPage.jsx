import {
  Button,
  Card,
  Col,
  DatePicker,
  Input,
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Tag,
  Typography,
} from 'antd';
import {
  EditOutlined,
  EyeOutlined,
  FileTextOutlined,
  PlusOutlined,
  ReloadOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const { RangePicker } = DatePicker;

const articleData = [
  {
    key: '1001',
    title: '春季大促活动方案',
    category: '营销活动',
    author: 'Admin',
    status: '已发布',
    views: 12890,
    publishAt: '2026-03-28 10:20',
  },
  {
    key: '1002',
    title: '用户增长周报',
    category: '数据分析',
    author: 'Luna',
    status: '草稿',
    views: 0,
    publishAt: '2026-03-29 14:05',
  },
  {
    key: '1003',
    title: '品牌焕新传播计划',
    category: '品牌运营',
    author: 'Jason',
    status: '审核中',
    views: 540,
    publishAt: '2026-03-30 09:30',
  },
  {
    key: '1004',
    title: '新品上线 FAQ',
    category: '产品公告',
    author: 'Mia',
    status: '已发布',
    views: 8630,
    publishAt: '2026-03-30 17:40',
  },
  {
    key: '1005',
    title: '直播投放复盘报告',
    category: '营销活动',
    author: 'Kevin',
    status: '已下线',
    views: 4210,
    publishAt: '2026-03-31 11:00',
  },
  {
    key: '1006',
    title: '四月内容排期表',
    category: '内容策划',
    author: 'Admin',
    status: '草稿',
    views: 0,
    publishAt: '2026-03-31 15:25',
  },
];

const statusColors = {
  已发布: 'green',
  草稿: 'default',
  审核中: 'processing',
  已下线: 'red',
};

export default function ArticleListPage() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [status, setStatus] = useState('all');
  const [category, setCategory] = useState('all');

  const filteredArticles = useMemo(() => {
    return articleData.filter((item) => {
      const matchKeyword =
        !keyword ||
        item.title.toLowerCase().includes(keyword.toLowerCase()) ||
        item.author.toLowerCase().includes(keyword.toLowerCase());
      const matchStatus = status === 'all' || item.status === status;
      const matchCategory = category === 'all' || item.category === category;
      return matchKeyword && matchStatus && matchCategory;
    });
  }, [keyword, status, category]);

  const stats = useMemo(() => {
    return {
      total: articleData.length,
      published: articleData.filter((item) => item.status === '已发布').length,
      drafts: articleData.filter((item) => item.status === '草稿').length,
      totalViews: articleData.reduce((sum, item) => sum + item.views, 0),
    };
  }, []);

  return (
    <Space direction="vertical" size={20} style={{ width: '100%' }}>
      <Space style={{ justifyContent: 'space-between', width: '100%' }} align="start">
        <div>
          <Typography.Title level={3} style={{ margin: 0 }}>
            文章列表
          </Typography.Title>
          <Typography.Paragraph type="secondary" style={{ marginTop: 8, marginBottom: 0 }}>
            支持文章搜索、状态筛选、分类筛选、浏览量统计和快捷操作，适合作为后台内容管理页面基础模板。
          </Typography.Paragraph>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/content/articles/editor')}>
          新建文章
        </Button>
      </Space>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12} xl={6}>
          <Card bordered={false}>
            <Statistic title="文章总数" value={stats.total} prefix={<FileTextOutlined />} />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card bordered={false}>
            <Statistic title="已发布" value={stats.published} />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card bordered={false}>
            <Statistic title="草稿箱" value={stats.drafts} />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card bordered={false}>
            <Statistic title="总浏览量" value={stats.totalViews} />
          </Card>
        </Col>
      </Row>

      <Card bordered={false}>
        <Space wrap size={[12, 12]} style={{ width: '100%', justifyContent: 'space-between' }}>
          <Space wrap>
            <Input
              allowClear
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              prefix={<SearchOutlined />}
              placeholder="搜索标题 / 作者"
              style={{ width: 240 }}
            />
            <Select
              value={status}
              onChange={setStatus}
              style={{ width: 140 }}
              options={[
                { label: '全部状态', value: 'all' },
                { label: '已发布', value: '已发布' },
                { label: '草稿', value: '草稿' },
                { label: '审核中', value: '审核中' },
                { label: '已下线', value: '已下线' },
              ]}
            />
            <Select
              value={category}
              onChange={setCategory}
              style={{ width: 160 }}
              options={[
                { label: '全部分类', value: 'all' },
                { label: '营销活动', value: '营销活动' },
                { label: '数据分析', value: '数据分析' },
                { label: '品牌运营', value: '品牌运营' },
                { label: '产品公告', value: '产品公告' },
                { label: '内容策划', value: '内容策划' },
              ]}
            />
            <RangePicker />
          </Space>
          <Button
            icon={<ReloadOutlined />}
            onClick={() => {
              setKeyword('');
              setStatus('all');
              setCategory('all');
            }}
          >
            重置筛选
          </Button>
        </Space>
      </Card>

      <Card bordered={false}>
        <Table
          rowKey="key"
          dataSource={filteredArticles}
          pagination={{
            total: filteredArticles.length,
            pageSize: 5,
            showSizeChanger: false,
            showTotal: (total) => `共 ${total} 篇文章`,
          }}
          columns={[
            {
              title: '标题',
              dataIndex: 'title',
              render: (value, record) => (
                <Space direction="vertical" size={2}>
                  <Typography.Text strong>{value}</Typography.Text>
                  <Typography.Text type="secondary">分类：{record.category}</Typography.Text>
                </Space>
              ),
            },
            { title: '作者', dataIndex: 'author', width: 120 },
            {
              title: '状态',
              dataIndex: 'status',
              width: 120,
              render: (value) => <Tag color={statusColors[value]}>{value}</Tag>,
            },
            {
              title: '浏览量',
              dataIndex: 'views',
              width: 120,
              sorter: (a, b) => a.views - b.views,
            },
            {
              title: '发布时间',
              dataIndex: 'publishAt',
              width: 180,
            },
            {
              title: '操作',
              key: 'action',
              width: 180,
              render: (_, record) => (
                <Space>
                  <Button type="link" icon={<EyeOutlined />}>
                    预览
                  </Button>
                  <Button
                    type="link"
                    icon={<EditOutlined />}
                    onClick={() => navigate('/content/articles/editor', { state: { articleId: record.key } })}
                  >
                    编辑
                  </Button>
                </Space>
              ),
            },
          ]}
        />
      </Card>
    </Space>
  );
}