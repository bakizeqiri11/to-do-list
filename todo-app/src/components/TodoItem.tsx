import React, { useState } from 'react';
import {
  Card,
  Checkbox,
  Button,
  Tooltip,
  Modal,
  Form,
  Input,
  DatePicker,
  Typography,
} from 'antd';
import { DeleteOutlined, EditOutlined, CalendarOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { Todo } from '../types/todo';
import { useTodo } from '../reducers/TodoContext';

const { Text, Paragraph } = Typography;
const { TextArea } = Input;

interface Props {
  todo: Todo;
}

const TodoItem: React.FC<Props> = ({ todo }) => {
  const { dispatch } = useTodo();
  const [editOpen, setEditOpen] = useState(false);
  const [form] = Form.useForm();

  const handleEdit = () => {
    form.setFieldsValue({
      title: todo.title,
      description: todo.description,
      dueDate: todo.dueDate ? dayjs(todo.dueDate) : undefined,
    });
    setEditOpen(true);
  };

  const handleEditSubmit = () => {
    form.validateFields().then((values) => {
      dispatch({
        type: 'EDIT_TODO',
        payload: {
          id: todo.id,
          updates: {
            title: values.title.trim(),
            description: values.description?.trim() || undefined,
            dueDate: values.dueDate ? values.dueDate.format('YYYY-MM-DD') : undefined,
          },
        },
      });
      setEditOpen(false);
    });
  };

  const isOverdue =
    todo.dueDate &&
    !todo.completed &&
    dayjs(todo.dueDate).isBefore(dayjs(), 'day');

  return (
    <>
      <Card
        size="small"
        style={{
          marginBottom: 10,
          opacity: todo.completed ? 0.65 : 1,
          borderLeft: `4px solid #1677ff`,
          transition: 'opacity 0.2s',
        }}
        bodyStyle={{ padding: '12px 16px' }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <Checkbox
            checked={todo.completed}
            onChange={() =>
              dispatch({ type: 'TOGGLE_TODO', payload: todo.id })
            }
            style={{ marginTop: 2 }}
          />

          <div style={{ flex: 1, minWidth: 0 }}>
            <Text
              strong
              delete={todo.completed}
              style={{
                fontSize: 15,
                display: 'block',
                wordBreak: 'break-word',
              }}
            >
              {todo.title}
            </Text>

            {todo.description && (
              <Paragraph
                type="secondary"
                style={{ margin: '4px 0 6px', fontSize: 13 }}
                ellipsis={{ rows: 2, expandable: true }}
              >
                {todo.description}
              </Paragraph>
            )}

            {todo.dueDate && (
              <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                <CalendarOutlined />
                <span style={{ color: isOverdue ? 'red' : undefined }}>
                  {isOverdue ? 'Overdue · ' : ''}
                  {todo.dueDate}
                </span>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
            <Tooltip title="Edit">
              <Button
                type="text"
                size="small"
                icon={<EditOutlined />}
                onClick={handleEdit}
              />
            </Tooltip>

            <Tooltip title="Delete">
              <Button
                type="text"
                size="small"
                danger
                icon={<DeleteOutlined />}
                onClick={() =>
                  dispatch({ type: 'DELETE_TODO', payload: todo.id })
                }
              />
            </Tooltip>
          </div>
        </div>
      </Card>

      <Modal
        title="Edit Task"
        open={editOpen}
        onOk={handleEditSubmit}
        onCancel={() => setEditOpen(false)}
        okText="Save Changes"
        width={480}
        destroyOnClose
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: 'Please enter a title' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="description" label="Description">
            <TextArea rows={3} />
          </Form.Item>

          <Form.Item name="dueDate" label="Due Date">
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default TodoItem;