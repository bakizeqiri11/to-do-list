import React from "react";
import { Modal, Form, Input, DatePicker, Button, Select } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { addTodo, editTodo } from "../store/reducers/todoSlice";

const { TextArea } = Input;

type Props = {
  initialValues?: any;
  open: boolean;
  setOpen: (v: boolean) => void;
};

const AddTodoForm: React.FC<Props> = ({
  initialValues,
  open,
  setOpen,
}) => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    } else {
      form.resetFields(); // 🔥 reset kur është NEW
    }
  }, [initialValues, form]);

  const handleSubmit = () => {
    const allValues = form.getFieldsValue();

    if (initialValues && initialValues.id) {
      dispatch(editTodo({ ...allValues, id: initialValues.id }));
    } else {
      dispatch(addTodo(allValues));
    }

    form.resetFields();
    setOpen(false);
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
        title="Add/Edit Task"
        open={open}
        onOk={handleSubmit}
        onCancel={() => {
          setOpen(false);
          form.resetFields();
        }}
        okText="Save"
        width={480}
        destroyOnHidden
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: "Title is required" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="description" label="Description">
            <TextArea rows={3} />
          </Form.Item>

          <Form.Item name="dueDate" label="Due Date">
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          {/* 🔥 DROPDOWN STATUS (vetëm në formë, jo në tabelë) */}
          <Form.Item
            name="status"
            label="Status"
            initialValue="idle"
          >
            <Select>
              <Select.Option value="idle">Idle</Select.Option>
              <Select.Option value="edited">Edited</Select.Option>
              <Select.Option value="in progress">In Progress</Select.Option>
              <Select.Option value="done">Done</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default AddTodoForm;