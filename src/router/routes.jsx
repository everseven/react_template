import React, { Suspense, lazy } from 'react';
import {
  AppstoreOutlined,
  BarChartOutlined,
  FileTextOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Spin } from 'antd';

const WorkplacePage = lazy(() => import('../pages/dashboard/WorkplacePage'));
const BigScreenPage = lazy(() => import('../pages/dashboard/BigScreenPage'));
const UserListPage = lazy(() => import('../pages/system/users/UserListPage'));
const UserDetailPage = lazy(() => import('../pages/system/users/UserDetailPage'));
const RoleListPage = lazy(() => import('../pages/system/roles/RoleListPage'));
const ArticleListPage = lazy(() => import('../pages/content/articles/ArticleListPage'));
const ArticleEditorPage = lazy(() => import('../pages/content/articles/ArticleEditorPage'));
const MediaLibraryPage = lazy(() => import('../pages/content/media/MediaLibraryPage'));
const DragBoardPage = lazy(() => import('../pages/drag/DragBoardPage'));

export const routeTree = [
  {
    key: 'dashboard',
    path: 'dashboard',
    title: '工作台',
    titleEn: 'Dashboard',
    icon: <BarChartOutlined />,
    children: [
      {
        key: 'workplace',
        path: 'workplace',
        title: '工作台',
        titleEn: 'Workplace',
        alias: ['workplace'],
        element: WorkplacePage,
      },
      {
        key: 'big-screen',
        path: 'big-screen',
        title: '数据大屏',
        titleEn: 'Big Screen',
        alias: ['big-screen'],
        element: BigScreenPage,
      },
    ],
  },
  {
    key: 'system',
    path: 'system',
    title: '系统管理',
    titleEn: 'System',
    icon: <AppstoreOutlined />,
    children: [
      {
        key: 'users',
        path: 'users',
        title: '用户管理',
        titleEn: 'Users',
        icon: <TeamOutlined />,
        children: [
          {
            key: 'list',
            path: 'list',
            title: '用户列表',
            titleEn: 'User List',
            alias: ['users'],
            element: UserListPage,
          },
          {
            key: 'detail',
            path: 'detail',
            title: '用户详情',
            titleEn: 'User Detail',
            alias: ['user-detail'],
            hidden: true,
            element: UserDetailPage,
          },
        ],
      },
      {
        key: 'roles',
        path: 'roles',
        title: '角色权限',
        titleEn: 'Roles',
        icon: <UserOutlined />,
        children: [
          {
            key: 'list',
            path: 'list',
            title: '角色列表',
            titleEn: 'Role List',
            alias: ['roles'],
            element: RoleListPage,
          },
        ],
      },
    ],
  },
  {
    key: 'content',
    path: 'content',
    title: '内容中心',
    titleEn: 'Content',
    icon: <FileTextOutlined />,
    children: [
      {
        key: 'articles',
        path: 'articles',
        title: '文章管理',
        titleEn: 'Articles',
        children: [
          {
            key: 'list',
            path: 'list',
            title: '文章列表',
            titleEn: 'Article List',
            alias: ['articles', 'list'],
            element: ArticleListPage,
          },
          {
            key: 'editor',
            path: 'editor',
            title: '文章编辑',
            titleEn: 'Editor',
            alias: ['editor'],
            element: ArticleEditorPage,
          },
        ],
      },
      {
        key: 'media',
        path: 'media',
        title: '素材库',
        titleEn: 'Media',
        children: [
          {
            key: 'library',
            path: 'library',
            title: '媒体资源',
            titleEn: 'Library',
            alias: ['media', 'library'],
            element: MediaLibraryPage,
          },
        ],
      },
    ],
  },
  {
    key: 'drag',
    path: 'drag',
    title: '交互演示',
    titleEn: 'Interaction',
    icon: <TeamOutlined />,
    children: [
      {
        key: 'board',
        path: 'board',
        title: '拖拽看板',
        titleEn: 'Drag Board',
        alias: ['drag', 'board'],
        element: DragBoardPage,
      },
    ],
  },
];

export function flattenRouteTree(nodes, parentPath = '') {
  return nodes.flatMap((node) => {
    const currentPath = `${parentPath}/${node.path}`.replace(/\/+/g, '/');
    if (node.element) {
      return [
        {
          ...node,
          path: currentPath.replace(/^\//, ''),
          fullPath: currentPath,
        },
      ];
    }

    return flattenRouteTree(node.children || [], currentPath);
  });
}

export function buildRouteAliases(nodes) {
  const flattenedRoutes = flattenRouteTree(nodes);
  const aliasMap = new Map();
  const lastSegmentCount = flattenedRoutes.reduce((accumulator, route) => {
    const segments = route.fullPath.split('/').filter(Boolean);
    const lastSegment = segments[segments.length - 1];
    accumulator[lastSegment] = (accumulator[lastSegment] || 0) + 1;
    return accumulator;
  }, {});

  flattenedRoutes.forEach((route) => {
    const segments = route.fullPath.split('/').filter(Boolean);
    const lastSegment = segments[segments.length - 1];
    const parentSegment = segments[segments.length - 2];
    const generatedAliases = [];

    if (route.alias?.length) {
      generatedAliases.push(...route.alias);
    }

    if (lastSegmentCount[lastSegment] === 1) {
      generatedAliases.push(lastSegment);
    }

    if (['list', 'detail', 'editor', 'library', 'board'].includes(lastSegment) && parentSegment) {
      generatedAliases.push(parentSegment);
      generatedAliases.push(`${parentSegment}-${lastSegment}`);
    }

    generatedAliases
      .filter(Boolean)
      .forEach((aliasPath) => {
        if (!aliasMap.has(aliasPath)) {
          aliasMap.set(aliasPath, route.fullPath + (aliasPath === 'user-detail' ? '?id=1' : ''));
        }
      });
  });

  return Array.from(aliasMap.entries()).map(([path, to]) => ({ path, to }));
}

export function renderRouteElement(route) {
  const Component = route.element;
  return (
    <Suspense
      fallback={
        <div style={{ minHeight: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Spin size="large" />
        </div>
      }
    >
      <Component route={route} />
    </Suspense>
  );
}

export function getFirstLeafPath(node, parentPath = '') {
  const currentPath = `${parentPath}/${node.path}`.replace(/\/+/g, '/');

  if (!node.children || node.children.length === 0) {
    return currentPath;
  }

  return getFirstLeafPath(node.children[0], currentPath);
}

export function buildMenuItems(nodes, locale) {
  return nodes
    .filter((node) => !node.hidden)
    .map((node) => {
      const label = locale === 'en' ? node.titleEn || node.title : node.title || node.titleEn;
      const children = node.children ? buildMenuItems(node.children, locale) : undefined;

      return {
        key: children && children.length ? `group-${node.key}` : getFirstLeafPath(node),
        icon: node.icon,
        label,
        children,
      };
    });
}

export function getSelectedMenuKey(pathname) {
  return pathname;
}