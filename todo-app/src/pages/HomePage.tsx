import React, { useState } from "react";
import { Typography, Divider, Empty } from "antd";
import AddTodoForm from "../components/UpsertTodo";
import FilterBar from "../components/FilterBar";
import StatsBar from "../components/StatsBar";
import { useSelector } from "react-redux";
import { columns } from "../constats/TodoListColumns";
import CustomTable from "../components/CustomTable";

const { Title } = Typography;

const HomePage: React.FC = () => {
  const { todos, filter, searchQuery } = useSelector(
    (state: any) => state.todo
  );

  const [open, setOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);

  // ✏️ EDIT
  const handleEdit = (record: any) => {
    setSelectedRecord(record);
    setOpen(true);
  };

  // ➕ NEW TASK (FIX shumë i rëndësishëm)
  const handleNew = () => {
    setSelectedRecord(null);
    setOpen(true);
  };

  // 🔍 FILTER + SEARCH
  const filteredTodos = (todos || [])
    .filter((t: any) => {
      if (filter === "all") return true;
      return t.status === filter;
    })
    .filter((t: any) =>
      (t.title ?? "")
        .toLowerCase()
        .includes((searchQuery ?? "").toLowerCase())
    );

  return (
    <div>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <Title level={3} style={{ margin: 0 }}>
          My Tasks
        </Title>

        {/* 🔥 IMPORTANT: përdor handleNew */}
        <AddTodoForm
          open={open}
          setOpen={setOpen}
          initialValues={selectedRecord}
        />
      </div>

      {/* STATS */}
      <StatsBar />

      {/* FILTER + SEARCH */}
      <FilterBar />

      <Divider />

      {/* EMPTY STATE */}
      {filteredTodos.length === 0 ? (
        <Empty description="No tasks found" />
      ) : (
        <CustomTable
          dataSource={filteredTodos}
          columns={columns(handleEdit)}
        />
      )}
    </div>
  );
};

export default HomePage;