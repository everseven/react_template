import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  zh: {
    translation: {
      appName: '运营管理台 Demo',
      loginTitle: '欢迎回来',
      loginSubtitle: '使用 axios 模拟接口完成登录鉴权',
      username: '用户名',
      password: '密码',
      login: '登录',
      logout: '退出登录',
      language: '语言',
      theme: '主题',
      dashboard: '工作台',
      welcome: '欢迎使用 React 管理后台 Demo',
      dragTitle: '拖拽看板',
      dynamicRouteTip: '当前页面路由与菜单均由配置动态生成',
      requestDemo: '接口请求示例',
      loginDemoTip: '示例账号：admin / 123456',
      darkMode: '暗色',
      lightMode: '亮色',
    },
  },
  en: {
    translation: {
      appName: 'Operations Console Demo',
      loginTitle: 'Welcome Back',
      loginSubtitle: 'Use an axios mock API to complete authentication',
      username: 'Username',
      password: 'Password',
      login: 'Sign In',
      logout: 'Sign Out',
      language: 'Language',
      theme: 'Theme',
      dashboard: 'Dashboard',
      welcome: 'Welcome to the React admin demo',
      dragTitle: 'Drag Board',
      dynamicRouteTip: 'Routes and menus are generated dynamically from config',
      requestDemo: 'Request Example',
      loginDemoTip: 'Demo account: admin / 123456',
      darkMode: 'Dark',
      lightMode: 'Light',
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem('app-locale') || 'zh',
  fallbackLng: 'zh',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;