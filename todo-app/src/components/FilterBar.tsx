import React from "react";
import { Input, Segmented } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { SearchOutlined } from "@ant-design/icons";
import { setFilter, setSearch } from "../store/reducers/todoSlice";

const FilterBar: React.FC = () => {
  const dispatch = useDispatch();
  const { searchQuery, filter } = useSelector((state: any) => state.todo);

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 10,
        alignItems: "center",
      }}
    >
      {/* 🔍 SEARCH */}
      <Input
        prefix={<SearchOutlined style={{ color: "#bbb" }} />}
        placeholder="Search tasks…"
        value={searchQuery}
        onChange={(e) => dispatch(setSearch(e.target.value))}
        allowClear
        style={{ flex: 1, minWidth: 180 }}
      />

      {/* 🎯 FILTER */}
      <Segmented
        value={filter} // 🔥 IMPORTANT (e mban selected button)
        options={[
          { label: "All", value: "all" },
          { label: "Idle", value: "idle" },
          { label: "Edited", value: "edited" },
          { label: "In Progress", value: "in progress" },
          { label: "Done", value: "done" },
        ]}
        onChange={(value) => dispatch(setFilter(value as any))}
      />
    </div>
  );
};

export default FilterBar;