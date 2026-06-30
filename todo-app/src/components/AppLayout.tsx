import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Layout, Menu, Typography, theme } from 'antd';
import { CheckSquareOutlined, InfoCircleOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { useTodo } from '../reducers/TodoContext';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

const AppLayout: React.FC = () => {
  const location = useLocation();
  const { state } = useTodo();
  const { token } = theme.useToken();
  const active = state.todos.filter((t) => !t.completed).length;

  const navItems = [
    {
      key: '/',
      icon: <UnorderedListOutlined />,
      label: <NavLink to="/">Tasks {active > 0 ? `(${active})` : ''}</NavLink>,
    },
    {
      key: '/about',
      icon: <InfoCircleOutlined />,
      label: <NavLink to="/about">About</NavLink>,
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          padding: '0 24px',
          background: token.colorBgContainer,
          borderBottom: `1px solid ${token.colorBorderSecondary}`,
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <CheckSquareOutlined style={{ fontSize: 22, color: token.colorPrimary }} />
          <Title level={4} style={{ margin: 0, color: token.colorPrimary }}>
            TodoApp
          </Title>
        </div>
        <Menu
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={navItems}
          style={{ flex: 1, border: 'none', minWidth: 0 }}
        />
      </Header>

      <Content style={{ padding: '32px 24px', maxWidth: 720, margin: '0 auto', width: '100%' }}>
        <Outlet />
      </Content>

      <Footer style={{ textAlign: 'center', color: '#aaa', fontSize: 12 }}>
        TodoApp · Built with React + TypeScript + Ant Design
      </Footer>
    </Layout>
  );
};

export default AppLayout;
