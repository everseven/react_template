import {
  BellOutlined,
  GlobalOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  MoonOutlined,
  SunOutlined,
} from '@ant-design/icons';
import {
  Avatar,
  Badge,
  Button,
  Card,
  ColorPicker,
  Dropdown,
  Layout,
  Menu,
  Space,
  Typography,
} from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { useThemeContext } from '../contexts/ThemeContext';
import { buildMenuItems, getSelectedMenuKey, routeTree } from '../router/routes';

const { Header, Content, Sider } = Layout;

function getMenuOpenKeys(pathname) {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) {
    return ['group-dashboard'];
  }

  const topKey = `group-${segments[0]}`;
  const secondKey = segments[1] ? `group-${segments[1]}` : null;
  return [topKey, secondKey].filter(Boolean);
}

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const { logout, user } = useAuth();
  const { mode, primaryColor, setMode, setPrimaryColor } = useThemeContext();
  const [collapsed, setCollapsed] = useState(false);
  const [openKeys, setOpenKeys] = useState(getMenuOpenKeys(location.pathname));
  const menuItems = useMemo(() => buildMenuItems(routeTree, i18n.language), [i18n.language]);

  useEffect(() => {
    setOpenKeys(getMenuOpenKeys(location.pathname));
  }, [location.pathname]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        trigger={null}
        collapsed={collapsed}
        width={250}
        style={{
          background: mode === 'dark' ? '#111827' : 'linear-gradient(180deg, #0f172a 0%, #1d4ed8 100%)',
        }}
      >
        <div className="brand-block">
          <div className="brand-mark" style={{ background: primaryColor }} />
          {!collapsed && (
            <div>
              <Typography.Title level={4} style={{ margin: 0, color: '#fff' }}>
                {t('appName')}
              </Typography.Title>
              <Typography.Text style={{ color: 'rgba(255,255,255,0.72)' }}>
                React + Ant Design
              </Typography.Text>
            </div>
          )}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          items={menuItems}
          selectedKeys={[getSelectedMenuKey(location.pathname)]}
          openKeys={openKeys}
          onOpenChange={setOpenKeys}
          onClick={({ key }) => {
            if (!String(key).startsWith('group-')) {
              navigate(key);
            }
          }}
          style={{ background: 'transparent', borderInlineEnd: 'none' }}
        />
      </Sider>
      <Layout>
        <Header className="header-bar">
          <Space size="middle">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed((value) => !value)}
            />
            <Typography.Text strong>{t('dynamicRouteTip')}</Typography.Text>
          </Space>
          <Space size="middle">
            <Badge dot>
              <Button type="text" icon={<BellOutlined />} />
            </Badge>
            <Dropdown
              menu={{
                selectable: true,
                selectedKeys: [i18n.language],
                items: [
                  { key: 'zh', label: '简体中文' },
                  { key: 'en', label: 'English' },
                ],
                onClick: ({ key }) => {
                  localStorage.setItem('app-locale', key);
                  i18n.changeLanguage(key);
                },
              }}
            >
              <Button type="text" icon={<GlobalOutlined />}>
                {t('language')}
              </Button>
            </Dropdown>
            <Space>
              <Button
                type="text"
                icon={mode === 'dark' ? <MoonOutlined /> : <SunOutlined />}
                onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
              >
                {mode === 'dark' ? t('darkMode') : t('lightMode')}
              </Button>
              <ColorPicker
                value={primaryColor}
                showText
                onChange={(color) => setPrimaryColor(color.toHexString())}
              />
            </Space>
            <Dropdown
              menu={{
                items: [
                  {
                    key: 'logout',
                    label: t('logout'),
                    icon: <LogoutOutlined />,
                  },
                ],
                onClick: async ({ key }) => {
                  if (key === 'logout') {
                    await logout();
                    navigate('/login', { replace: true });
                  }
                },
              }}
            >
              <Space style={{ cursor: 'pointer' }}>
                <Avatar style={{ background: primaryColor }}>
                  {(user?.name || 'A').slice(0, 1)}
                </Avatar>
                <Typography.Text>{user?.name || 'Admin'}</Typography.Text>
              </Space>
            </Dropdown>
          </Space>
        </Header>
        <Content className="content-shell">
          <Card className="content-card">
            <Outlet />
          </Card>
        </Content>
      </Layout>
    </Layout>
  );
}
