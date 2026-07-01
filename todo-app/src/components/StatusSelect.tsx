import { Select } from "antd";
import { useDispatch } from "react-redux";
import { changeStatus } from "../store/reducers/todoSlice";

const StatusDropdown = ({ todo }: any) => {
  const dispatch = useDispatch();

  return (
    <Select
      value={todo.status}
      style={{ width: 140 }}
      onChange={(value) =>
        dispatch(changeStatus({ id: todo.id, status: value }))
      }
    >
      <Select.Option value="idle">Idle</Select.Option>
      <Select.Option value="edited">Edited</Select.Option>
      <Select.Option value="in progress">In Progress</Select.Option>
      <Select.Option value="done">Done</Select.Option>
    </Select>
  );
};

export default StatusDropdown;