import { List, Space, Tag, Typography } from 'antd';

const roles = [
  { name: '超级管理员', permissions: ['仪表盘', '用户管理', '内容管理'] },
  { name: '运营人员', permissions: ['仪表盘', '文章管理'] },
  { name: '审核员', permissions: ['内容审核', '媒体资源'] },
];

export default function RoleListPage() {
  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Typography.Title level={3}>角色列表</Typography.Title>
      <List
        dataSource={roles}
        renderItem={(item) => (
          <List.Item>
            <List.Item.Meta
              title={item.name}
              description={item.permissions.map((value) => (
                <Tag key={value}>{value}</Tag>
              ))}
            />
          </List.Item>
        )}
      />
    </Space>
  );
}