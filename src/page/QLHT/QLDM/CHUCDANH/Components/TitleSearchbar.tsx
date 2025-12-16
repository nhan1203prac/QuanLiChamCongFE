import { Button, Input, Select } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { SearchBarProps } from "../types";

export default function TitleSearchBar({
    filters,
    onChange,
    onSearch,
    onReset,
}: SearchBarProps) {
    return (
        <div
            style={{
                background: "#fff",
                padding: "16px 20px",
                borderRadius: 8,
                marginBottom: 16,
            }}
        >
        
            <div
                style={{
                    fontWeight: 600,
                    marginBottom: 16,
                    fontSize: 15,
                }}
            >
                Tìm kiếm
            </div>

     
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 260px",
                    gap: 16,
                    marginBottom: 16,
                }}
            >
              
                <div>
                    <div style={{ marginBottom: 6, fontSize: 13 }}>Từ khóa</div>
                    <Input
                        placeholder="Nhập tên tiếng Việt, tiếng Anh, Mã"
                        value={filters.keyword}
                        onChange={(e) =>
                            onChange({ ...filters, keyword: e.target.value })
                        }
                    />
                </div>

                <div>
                    <div style={{ marginBottom: 6, fontSize: 13 }}>
                        Trạng thái sử dụng
                    </div>
                    <Select
                        value={filters.status}
                        style={{ width: "100%" }}
                        onChange={(value) =>
                            onChange({ ...filters, status: value })
                        }
                        options={[
                            { label: "Tất cả", value: "ALL" },
                            { label: "Hoạt động", value: "ACTIVE" },
                            { label: "Không hoạt động", value: "INACTIVE" },
                        ]}
                    />
                </div>
            </div>

            <div
                style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: 8,
                }}
            >
                <Button
                    type="primary"
                    icon={<SearchOutlined />}
                    onClick={onSearch}
                >
                    Tìm kiếm
                </Button>

                <Button
                    icon={<ReloadOutlined />}
                    onClick={onReset}
                >
                    Làm mới
                </Button>
            </div>
        </div>
    );
}