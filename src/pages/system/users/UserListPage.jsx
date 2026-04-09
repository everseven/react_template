import { Button, Space, Table, Tag, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';

const dataSource = [
  { key: '1', name: '张敏', role: '管理员', status: '启用' },
  { key: '2', name: 'Jason', role: '运营', status: '启用' },
  { key: '3', name: 'Luna', role: '审核员', status: '停用' },
];

export default function UserListPage() {
  const navigate = useNavigate();

  return (
    <Space direction="vertical" size={20} style={{ width: '100%' }}>
      <Typography.Title level={3}>用户列表</Typography.Title>
      <Typography.Paragraph type="secondary">
        这是三级菜单示例页面：系统管理 / 用户管理 / 用户列表。
      </Typography.Paragraph>
      <Table
        rowKey="key"
        dataSource={dataSource}
        pagination={false}
        columns={[
          { title: '姓名', dataIndex: 'name' },
          { title: '角色', dataIndex: 'role' },
          {
            title: '状态',
            dataIndex: 'status',
            render: (value) => <Tag color={value === '启用' ? 'green' : 'red'}>{value}</Tag>,
          },
          {
            title: '操作',
            render: (_, record) => (
              <Button type="link" onClick={() => navigate(`/system/users/detail?id=${record.key}`)}>
                查看详情
              </Button>
            ),
          },
        ]}
      />
    </Space>
  );
}