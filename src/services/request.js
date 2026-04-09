import axios from 'axios';
import { message } from 'antd';

const service = axios.create({
  baseURL: '/api',
  timeout: 8000,
});

function mockAdapter(config) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const url = config.url || '';
      const method = (config.method || 'get').toLowerCase();
      const payload = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;

      if (url === '/auth/login' && method === 'post') {
        if (payload.username === 'admin' && payload.password === '123456') {
          resolve({
            data: {
              code: 0,
              message: 'ok',
              data: {
                token: 'demo-token-admin',
                user: { id: '1', name: 'Admin', role: 'Super Admin' },
              },
            },
            status: 200,
            statusText: 'OK',
            headers: {},
            config,
          });
          return;
        }

        resolve({
          data: { code: 401, message: '用户名或密码错误' },
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        });
        return;
      }

      if (url === '/dashboard/stats' && method === 'get') {
        resolve({
          data: {
            code: 0,
            data: {
              totalUsers: 1280,
              activeProjects: 36,
              conversionRate: '18.6%',
              pendingTasks: 9,
            },
          },
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        });
        return;
      }

      if (url === '/auth/logout' && method === 'post') {
        resolve({
          data: { code: 0, message: 'ok' },
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        });
        return;
      }

      reject(new Error(`Mock API not found: ${method.toUpperCase()} ${url}`));
    }, 500);
  });
}

service.defaults.adapter = mockAdapter;

service.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin-demo-token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

service.interceptors.response.use(
  (response) => {
    const payload = response.data;

    if (payload.code !== 0) {
      message.error(payload.message || 'Request failed');
      return Promise.reject(payload);
    }

    return payload.data;
  },
  (error) => {
    message.error(error.message || 'Network error');
    return Promise.reject(error);
  },
);

export default service;