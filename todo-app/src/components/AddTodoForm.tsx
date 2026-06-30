import React, { useState } from 'react';
import { Modal, Form, Input, DatePicker, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useTodo } from '../reducers/TodoContext';

const { TextArea } = Input;

const AddTodoForm: React.FC = () => {
  const { dispatch } = useTodo();
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      dispatch({
        type: 'ADD_TODO',
        payload: {
          title: values.title.trim(),
          description: values.description?.trim() || undefined,
          completed: false,
          dueDate: values.dueDate
            ? values.dueDate.format('YYYY-MM-DD')
            : undefined,
        },
      });

      form.resetFields();
      setOpen(false);
    });
  };

  return (
    <>
      <Button
        type="primary"
        icon={<PlusOutlined />}
        size="large"
        onClick={() => setOpen(true)}
      >
        New Task
      </Button>

      <Modal
        title="Add New Task"
        open={open}
        onOk={handleSubmit}
        onCancel={() => {
          setOpen(false);
          form.resetFields();
        }}
        okText="Add Task"
        width={480}
        destroyOnClose
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: 'Please enter a title' }]}
          >
            <Input placeholder="What needs to be done?" autoFocus />
          </Form.Item>

          <Form.Item name="description" label="Description">
            <TextArea placeholder="Add details (optional)" rows={3} />
          </Form.Item>

          <Form.Item name="dueDate" label="Due Date">
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default AddTodoForm;