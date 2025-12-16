import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Select, Upload, Button } from "antd";
import { DeleteOutlined, PlusOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import Editor from "../../../../components/Editor/Editor";
import "./createArticle.css";

export default function CreateArticleFormPage() {
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const [fileList, setFileList] = useState<any[]>([]);
    const [content, setContent] = useState("");

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            console.log("New article:", { ...values, files: fileList });
            navigate(-1);
        } catch (error) {
            console.error("Form validation failed:", error);
        }
    };

    const handleCancel = () => {
        navigate(-1);
    };

    const handleUpload = ({ fileList: newFileList }: any) => {
        setFileList(newFileList);
    };

    const handleRemoveFile = (index: number) => {
        setFileList(fileList.filter((_, i) => i !== index));
    };

    return (
        <div className="create-article-page">
            <div className="page-header">
                <button className="back-btn" onClick={handleCancel}>
                    <ArrowLeftOutlined /> Quay lại
                </button>
                <h1>Tạo bài viết mới</h1>
            </div>

            <div className="page-content">
                <Form form={form} layout="vertical">
                    <div className="form-section">
                        <h3>Thông tin bài viết</h3>

                        <Form.Item
                            label="Tiêu đề bài viết"
                            name="title"
                            rules={[{ required: true, message: "Vui lòng nhập tiêu đề" }]}
                        >
                            <Input placeholder="Nhập tiêu đề bài viết" />
                        </Form.Item>

                        <div className="form-row">
                            <Form.Item
                                label="Phòng ban đăng"
                                name="department"
                                rules={[{ required: true, message: "Vui lòng chọn phòng ban" }]}
                                className="form-col"
                            >
                                <Select placeholder="Phòng Thiết kế sản phẩm">
                                    <Select.Option value="product">Thiết kế sản phẩm</Select.Option>
                                    <Select.Option value="hr">Nhân sự</Select.Option>
                                    <Select.Option value="support">Hỗ trợ kỹ thuật</Select.Option>
                                </Select>
                            </Form.Item>

                            <Form.Item
                                label="Phạm vi hiển thị"
                                name="visibility"
                                rules={[{ required: true, message: "Vui lòng chọn phạm vi" }]}
                                className="form-col"
                            >
                                <Select placeholder="Toàn bộ nhân viên">
                                    <Select.Option value="all">Toàn bộ nhân viên</Select.Option>
                                    <Select.Option value="department">Trong phòng ban</Select.Option>
                                    <Select.Option value="private">Riêng tư</Select.Option>
                                </Select>
                            </Form.Item>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Định kèm tập tin</h3>
                        <Upload
                            multiple
                            fileList={fileList}
                            onChange={handleUpload}
                            beforeUpload={() => false}
                            accept=".pdf,.png,.jpg,.jpeg,.docx"
                        >
                            <div className="upload-area">
                                <PlusOutlined className="upload-icon" />
                                <p className="upload-text">Kéo và thả hoặc <span className="upload-link">chọn tập để tải lên</span></p>
                                <p className="upload-hint">Hỗ trợ: PDF, PNG, JPG, DOCX</p>
                            </div>
                        </Upload>

                        {fileList.length > 0 && (
                            <div className="file-list">
                                {fileList.map((file, index) => (
                                    <div key={index} className="file-item">
                                        <span className="file-icon">📄</span>
                                        <span className="file-name">{file.name}</span>
                                        <DeleteOutlined
                                            className="file-delete"
                                            onClick={() => handleRemoveFile(index)}
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="form-section">
                        <h3>Nội dung bài viết</h3>
                        <Editor
                            value={content}
                            onChange={setContent}
                            placeholder="Bắt đầu viết nội dung của bạn ở đây..."
                        />
                    </div>

                    <div className="form-actions">
                        <Button onClick={handleCancel}>
                            Lưu nháp
                        </Button>
                        <Button type="primary" onClick={handleSubmit}>
                            Đăng ngay
                        </Button>
                    </div>
                </Form>
            </div>
        </div>
    );
}
