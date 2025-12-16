import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Form, Input, Select, Upload, Button, Tag } from "antd";
import { DeleteOutlined, PlusOutlined, HistoryOutlined } from "@ant-design/icons";
import Editor from "../../../../components/Editor/Editor";
import { mockArticles } from "../data/mockData";
import "./editArticle.css";

export default function EditArticle() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [form] = Form.useForm();
    const [fileList, setFileList] = useState<any[]>([]);
    const [content, setContent] = useState("");

    const article = mockArticles.find((a: any) => a.id === id);

    React.useEffect(() => {
        if (article) {
            form.setFieldsValue({
                title: (article as any).title,
                department: "product",
                visibility: "all",
            });
            setContent((article as any).content || "");
        }
    }, [article, form]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            console.log("Update article:", { ...values, files: fileList, content });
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
        <div className="edit-article-page">
            <div className="edit-header">
                <div>
                    <h1>Lộ trình sản phẩm Q4 2024</h1>
                    <Tag color="orange" style={{ width: "fit-content" }}>Dạng chỉ duyệt</Tag>
                </div>
                <Button 
                    icon={<HistoryOutlined />} 
                    onClick={() => console.log("View version history")}
                    style={{ backgroundColor: "#f3f4f6", borderColor: "#d1d5db", color: "#374151" }}
                >
                    Lịch sử phiên bản
                </Button>
            </div>

            <div className="edit-container">
                <div className="edit-left">
                    <Form form={form} layout="vertical">
                        <div className="form-group">
                            <h3>Thông tin chung</h3>
                            <div className="form-divider"></div>
                            <h4>Tiêu đề bài viết</h4>
                            <p className="article-title-display">{form.getFieldValue("title") || ""}</p>
                            <Form.Item
                                name="title"
                                rules={[{ required: true, message: "Vui lòng nhập tiêu đề" }]}
                            >
                                <Input placeholder="Nhập tiêu đề bài viết" />
                            </Form.Item>
                        </div>

                        <div className="form-group">
                            <h3>Phòng ban</h3>
                            <Form.Item
                                name="department"
                                rules={[{ required: true, message: "Vui lòng chọn phòng ban" }]}
                            >
                                <Select placeholder="Phòng Thiết kế sản phẩm">
                                    <Select.Option value="product">Thiết kế sản phẩm</Select.Option>
                                    <Select.Option value="hr">Nhân sự</Select.Option>
                                    <Select.Option value="support">Hỗ trợ kỹ thuật</Select.Option>
                                </Select>
                            </Form.Item>
                        </div>

                        <div className="form-group">
                            <h3>Phạm vi hiển thị</h3>
                            <Form.Item
                                name="visibility"
                                rules={[{ required: true, message: "Vui lòng chọn phạm vi" }]}
                            >
                                <Select placeholder="Toàn bộ nhân viên">
                                    <Select.Option value="all">Toàn bộ nhân viên</Select.Option>
                                    <Select.Option value="department">Trong phòng ban</Select.Option>
                                    <Select.Option value="private">Riêng tư</Select.Option>
                                </Select>
                            </Form.Item>
                        </div>

                        <div className="form-group">
                            <h3>Định kèm tập tin</h3>
                            <Upload
                                multiple
                                fileList={fileList}
                                onChange={handleUpload}
                                beforeUpload={() => false}
                                accept=".pdf,.png,.jpg,.jpeg,.docx"
                            >
                                <div className="upload-area-small">
                                    <PlusOutlined /> Chọn tập để tải lên
                                </div>
                            </Upload>

                            {fileList.length > 0 && (
                                <div className="file-list-small">
                                    {fileList.map((file, index) => (
                                        <div key={index} className="file-item-small">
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
                    </Form>
                </div>

                <div className="edit-right">
                    <h3>Nội dung bài viết</h3>
                    <Editor
                        value={content}
                        onChange={setContent}
                        placeholder="Bắt đầu viết nội dung của bạn ở đây..."
                    />
                </div>
            </div>

            <div className="edit-footer">
                <Button onClick={handleCancel}>
                    Hủy
                </Button>
                <Button type="primary" onClick={handleSubmit}>
                    Lưu thay đổi
                </Button>
            </div>
        </div>
    );
}