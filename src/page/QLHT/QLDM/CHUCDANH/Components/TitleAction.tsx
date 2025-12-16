import { Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";

interface Props {
    onAddClick: () => void;
}

export default function TitleAction({ onAddClick }: Props) {
    return (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h2>Quản lý chức danh</h2>
            <Button type="primary" icon={<PlusOutlined />} onClick={onAddClick}>
                Thêm mới
            </Button>
        </div>
    );
}