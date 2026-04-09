import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Alert, Button, Card, Form, Input, Space, Typography } from 'antd';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const [error, setError] = useState('');
  const { t } = useTranslation();
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  async function handleFinish(values) {
    setError('');
    try {
      await login(values);
      navigate(location.state?.from || '/', { replace: true });
    } catch (loginError) {
      setError(loginError.message || '登录失败，请重试');
    }
  }

  return (
    <div className="login-page">
      <div className="login-hero">
        <Typography.Title level={1}>{t('appName')}</Typography.Title>
        <Typography.Paragraph>
          React + Axios + Ant Design + React DnD 的后台管理示例，包含动态路由、三级菜单、
          国际化、主题切换与登录鉴权。
        </Typography.Paragraph>
      </div>
      <Card className="login-card" bordered={false}>
        <Space direction="vertical" size={8} style={{ width: '100%', marginBottom: 24 }}>
          <Typography.Title level={3} style={{ marginBottom: 0 }}>
            {t('loginTitle')}
          </Typography.Title>
          <Typography.Text type="secondary">{t('loginSubtitle')}</Typography.Text>
          <Typography.Text>{t('loginDemoTip')}</Typography.Text>
          {error && <Alert type="error" showIcon message={error} />}
        </Space>
        <Form layout="vertical" initialValues={{ username: 'admin', password: '123456' }} onFinish={handleFinish}>
          <Form.Item
            label={t('username')}
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="admin" />
          </Form.Item>
          <Form.Item
            label={t('password')}
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="123456" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            {t('login')}
          </Button>
        </Form>
      </Card>
    </div>
  );
}