import { Button } from "antd";
import StatusDropdown from "../components/StatusSelect";

export const columns = (onEdit: any) => [
  {
    title: "Title",
    dataIndex: "title",
  },
  {
    title: "Description",
    dataIndex: "description",
  },

  // 🔥 DROPDOWN STATUS
  {
    title: "Status",
    render: (_: any, record: any) => (
      <StatusDropdown todo={record} />
    ),
  },

  // 🔥 ACTIONS
  {
    title: "Actions",
    render: (_: any, record: any) => (
      <Button onClick={() => onEdit(record)}>Edit</Button>
    ),
  },
];