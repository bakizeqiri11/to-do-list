import React from 'react';
import { Input, Segmented, Button, Tooltip } from 'antd';
import { SearchOutlined, ClearOutlined } from '@ant-design/icons';
import { useTodo } from '../reducers/TodoContext';
import type { FilterStatus } from '../types/todo';

const FilterBar: React.FC = () => {
  const { state, dispatch } = useTodo();
  const completedCount = state.todos.filter((t) => t.completed).length;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
      <Input
        prefix={<SearchOutlined style={{ color: '#bbb' }} />}
        placeholder="Search tasks…"
        value={state.searchQuery}
        onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
        allowClear
        style={{ flex: 1, minWidth: 180 }}
      />

      <Segmented
        options={[
          { label: 'All', value: 'all' },
          { label: 'Active', value: 'active' },
          { label: 'Completed', value: 'completed' },
        ]}
        value={state.filter}
        onChange={(val) => dispatch({ type: 'SET_FILTER', payload: val as FilterStatus })}
      />

      {completedCount > 0 && (
        <Tooltip title={`Remove ${completedCount} completed task${completedCount > 1 ? 's' : ''}`}>
          <Button
            icon={<ClearOutlined />}
            size="small"
            onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
          >
            Clear completed ({completedCount})
          </Button>
        </Tooltip>
      )}
    </div>
  );
};

export default FilterBar;
