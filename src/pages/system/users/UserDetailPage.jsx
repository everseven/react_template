import { Card, Descriptions, Space, Typography } from 'antd';
import { useLocation } from 'react-router-dom';

export default function UserDetailPage() {
  const query = new URLSearchParams(useLocation().search);
  const userId = query.get('id') || '1';

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Typography.Title level={3}>用户详情</Typography.Title>
      <Card>
        <Descriptions column={1} bordered>
          <Descriptions.Item label="用户 ID">{userId}</Descriptions.Item>
          <Descriptions.Item label="来源">动态路由页面</Descriptions.Item>
          <Descriptions.Item label="说明">
            当前路由虽然不显示在菜单中，但依然由统一配置生成并受登录鉴权控制。
          </Descriptions.Item>
        </Descriptions>
      </Card>
    </Space>
  );
}