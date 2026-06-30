import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { ConfigProvider, App as AntApp } from 'antd';
import { router } from './router';
import { TodoProvider } from './reducers/TodoContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1677ff',
          borderRadius: 8,
        },
      }}
    >
      <AntApp>
        <TodoProvider>
          <RouterProvider router={router} />
        </TodoProvider>
      </AntApp>
    </ConfigProvider>
  </React.StrictMode>
);
