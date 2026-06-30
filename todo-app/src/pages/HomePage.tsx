import React from 'react';
import { Empty, Typography, Divider } from 'antd';
import { useTodo } from '../reducers/TodoContext';
import { selectFilteredTodos } from '../reducers/todoReducer';
import AddTodoForm from '../components/AddTodoForm';
import FilterBar from '../components/FilterBar';
import StatsBar from '../components/StatsBar';
import TodoItem from '../components/TodoItem';

const { Title } = Typography;

const HomePage: React.FC = () => {
  const { state } = useTodo();
  const filtered = selectFilteredTodos(state);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <Title level={3} style={{ margin: 0 }}>My Tasks</Title>
        <AddTodoForm />
      </div>

      <StatsBar />

      <FilterBar />

      <Divider style={{ margin: '16px 0' }} />

      {filtered.length === 0 ? (
        <Empty
          description={
            state.todos.length === 0
              ? 'No tasks yet. Add your first task!'
              : 'No tasks match your current filter.'
          }
          style={{ padding: '40px 0' }}
        />
      ) : (
        <div>
          {filtered.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
