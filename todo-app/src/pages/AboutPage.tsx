import React from 'react';
import { Typography, Card, List, Tag } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const features = [
  'Add, edit, and delete tasks',
  'Mark tasks as complete / active',
  'Set priorities: High, Medium, Low',
  'Assign optional due dates with overdue detection',
  'Filter by All / Active / Completed',
  'Search tasks by title or description',
  'Clear all completed tasks at once',
  'Stats overview: total, completed, overdue',
  'Persistent storage via localStorage',
];

const AboutPage: React.FC = () => (
  <div>
    <Title level={3}>About This App</Title>
    <Paragraph type="secondary">
      A feature-rich Todo application built with <Text strong>React + TypeScript</Text>, state managed
      by <Text strong>useReducer</Text>, navigation with <Text strong>React Router v6</Text>, and a
      polished UI from <Text strong>Ant Design</Text>.
    </Paragraph>

    <Card title="Tech Stack" style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {['React 18', 'TypeScript', 'Vite', 'React Router v6', 'useReducer', 'Context API', 'Ant Design 5', 'dayjs'].map(
          (t) => <Tag key={t} color="blue">{t}</Tag>
        )}
      </div>
    </Card>

    <Card title="Features">
      <List
        dataSource={features}
        renderItem={(item) => (
          <List.Item style={{ padding: '6px 0', border: 'none' }}>
            <CheckCircleOutlined style={{ color: '#52c41a', marginRight: 8 }} />
            {item}
          </List.Item>
        )}
      />
    </Card>
  </div>
);

export default AboutPage;
