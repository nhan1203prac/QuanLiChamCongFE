import { Modal, Form, Input, InputNumber, message } from "antd";
import { TitleItem } from "../types";
import { useEffect } from "react";


type FormValues = Omit<TitleItem, 'id' | 'active'>;

interface Props {
    open: boolean;
    initialData: TitleItem | null; 
    onClose: () => void;
    onSave: (values: FormValues) => void;
}

export default function CreateEditModal({ open, initialData, onClose, onSave }: Props) {
    const [form] = Form.useForm<FormValues>();
    const isEditing = !!initialData;
    const title = isEditing ? "Chỉnh sửa chức danh" : "Thêm mới chức danh";

    useEffect(() => {
        if (open) {
            form.setFieldsValue(initialData || {});
        } else {
            form.resetFields();
        }
    }, [open, initialData, form]);

    const handleOk = async () => {
        try {
            const values = await form.validateFields();
            onSave(values);
            // message.success(`${isEditing ? 'Cập nhật' : 'Thêm mới'} chức danh thành công`); // Message handled in TitlePage
            onClose(); 
        } catch (error) {
            console.error('Validation Failed:', error);
            message.error('Vui lòng kiểm tra lại thông tin nhập liệu');
        }
    };

    return (
        <Modal
            open={open}
            title={title}
            okText={isEditing ? "Lưu" : "Thêm"}
            cancelText="Hủy"
            onOk={handleOk}
            onCancel={onClose}
            width={600}
        >
            <Form
                form={form}
                layout="vertical"
            >
                <Form.Item
                    label="Tên tiếng Việt"
                    name="nameVi"
                    rules={[{ required: true, message: "Bắt buộc nhập" }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item label="Tên tiếng Anh" name="nameEn">
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Mã"
                    name="code"
                    rules={[{ required: true, message: "Bắt buộc nhập" }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Thứ tự hiển thị"
                    name="order"
                    rules={[{ required: true, message: "Bắt buộc nhập" }]}
                >
                    <InputNumber min={1} style={{ width: "100%" }} />
                </Form.Item>
            </Form>
        </Modal>
    );
}