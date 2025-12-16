import { EditOutlined, DeleteOutlined, EyeOutlined } from "@ant-design/icons";
import { Tooltip } from "antd";

export const getArticleColumns = (onEdit?: (record: any) => void, onView?: (record: any) => void) => [
    {
        title: "Tiêu đề",
        dataIndex: "title",
        render: (value: any) => (
            <div style={{ fontWeight: 600, color: "#1f2937" }}>{value}</div>
        ),
    },

    {
        title: "Tác giả",
        dataIndex: "author",
        render: (value: any) => <span>{value}</span>,
    },

    {
        title: "Phòng ban",
        dataIndex: "department",
        render: (value: any) => <span className={`dept ${value.toLowerCase()}`}>{value}</span>,
    },

    {
        title: "Trạng thái",
        dataIndex: "status",
        render: (value: any) => (
            <span className={`status-badge ${value.toLowerCase().replace(/\s+/g, '-')}`}>
                {value}
            </span>
        ),
    },

    {
        title: "Cập nhật lần cuối",
        dataIndex: "publishDate",
    },

    {
        title: "Hành động",
        render: (_: any, record: any) => (
            <div style={{ display: "flex", gap: "8px" }}>
                <Tooltip title="Xem chi tiết">
                    <EyeOutlined
                        className="action-icon"
                        onClick={() => onView?.(record)}
                        style={{ cursor: "pointer" }}
                    />
                </Tooltip>
                <Tooltip title="Chỉnh sửa">
                    <EditOutlined
                        className="action-icon"
                        onClick={() => onEdit?.(record)}
                        style={{ cursor: "pointer" }}
                    />
                </Tooltip>
                <Tooltip title="Xóa bài viết">
                    <DeleteOutlined
                        className="action-icon"
                        style={{ cursor: "pointer", color: "#ef4444" }}
                    />
                </Tooltip>
            </div>
        ),
    },
];
