import React, { useState } from "react";
import CustomPagination from "./index";

export default function PaginationDemo() {
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const totalItems = 1076;

  return (
    <div>
      <h3>Demo Pagination</h3>
      <CustomPagination
        current={current}
        pageSize={pageSize}
        total={totalItems}
        onChange={(page, size) => {
          setCurrent(page);
          if (size) setPageSize(size);
          console.log("Trang hiện tại:", page, "PageSize:", size);
        }}
      />
    </div>
  );
}
