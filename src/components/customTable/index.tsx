import React from "react";
import { Table, Empty } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import { CustomTableProps } from "../../types";
import "./style.css";

export default function CustomTable<T>({
    columns,
    data,
    loading = false,
    rowKey = "id",
    pagination, // Allow override
    scroll = { x: "max-content" },
    className = "custom-table-wrapper",
    onRow
}: CustomTableProps<T>) {
    // Only show pagination if there are 10 or more records
    const showPagination = data && data.length >= 1;

    return (
        <div className={className}>
            <Table
                className="custom-table"
                columns={columns}
                dataSource={data}
                loading={loading}
                rowKey={rowKey}
                pagination={showPagination ? {
                    pageSize: 10,
                    showSizeChanger: true,
                    showTotal: (total, range) => (
                        <div className="pagination-total-text">
                            Hiển thị {range[0]}-{range[1]} <span className="info-icon ">ⓘ</span>
                        </div>
                    ),
                    locale: { items_per_page: "/ trang" },
                    position: ["bottomRight"],
                    ...pagination, // Allow passing specific logic like total, current, onChange
                } : false}
                scroll={scroll}
                locale={{
                    emptyText: (
                        <Empty
                            image={<InboxOutlined style={{ fontSize: 64, color: '#d9d9d9' }} />}
                            description={
                                <span style={{ color: '#999', fontSize: '14px' }}>
                                    No data
                                </span>
                            }
                        />
                    ),
                }}
                onRow={onRow}
            />
        </div>
    );
}
