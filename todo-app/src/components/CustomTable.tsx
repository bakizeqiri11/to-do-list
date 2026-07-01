import { Table } from "antd";
import type { TableProps } from "antd";

type Props<RecordType> = {
  dataSource: RecordType[];
  columns: TableProps<RecordType>["columns"];
};

function CustomTable<RecordType extends object>({
  dataSource,
  columns,
}: Props<RecordType>) {
  return (
    <Table
      rowKey="id"
      dataSource={dataSource}
      columns={columns}
      pagination={{ pageSize: 5 }}
    />
  );
}

export default CustomTable;