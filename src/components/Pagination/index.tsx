import React from "react";
import { Pagination } from "antd";

interface PaginationProps {
  current: number;
  pageSize: number;
  total: number;
  onChange: (page: number, pageSize?: number) => void;
  pageSizeOptions?: number[];
}

export default function CustomPagination({
  current,
  pageSize,
  total,
  onChange,
  pageSizeOptions = [10, 20, 50, 100],
}: PaginationProps) {
  return (
    <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
      <div style={{ color: "#374151", fontSize: 14 }}>
        Hiển thị {(current - 1) * pageSize + 1}-{Math.min(current * pageSize, total)} của {total}
      </div>
      <Pagination
        current={current}
        pageSize={pageSize}
        total={total}
        onChange={onChange}
        showSizeChanger
        pageSizeOptions={pageSizeOptions.map(String)}
      />
    </div>
  );
}
