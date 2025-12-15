import React, { useState } from 'react';
import {
    SaveOutlined,
    ClockCircleOutlined,
    TeamOutlined,
    FileTextOutlined,
    ApartmentOutlined,
    InboxOutlined
} from '@ant-design/icons';
import {
    Tabs,
    Form,
    Button,
    Upload,
    Switch,
    message,
    TimePicker,
    InputNumber,
    Select,
    Space,
    Typography,
    Divider
} from 'antd';
import type { UploadProps } from 'antd';
import dayjs from 'dayjs';

const { TabPane } = Tabs;
const { Option } = Select;
const { Title, Text } = Typography;
const { Dragger } = Upload;

const SettingPage: React.FC = () => {
    const [loading, setLoading] = useState(false);

    const uploadProps: UploadProps = {
        name: 'file',
        multiple: false,
        maxCount: 1,
        beforeUpload: (file) => {
            const isValidType = file.type === 'image/png' || file.type === 'image/jpeg' || file.type === 'image/jpg';
            if (!isValidType) {
                message.error('Chỉ hỗ trợ file PNG, JPG!');
            }
            const isLt2M = file.size / 1024 / 1024 < 2;
            if (!isLt2M) {
                message.error('File phải nhỏ hơn 2MB!');
            }
            return isValidType && isLt2M;
        },
        onChange(info) {
            const { status } = info.file;
            if (status === 'done') {
                message.success(`${info.file.name} tải lên thành công.`);
            } else if (status === 'error') {
                message.error(`${info.file.name} tải lên thất bại.`);
            }
        },
    };

    const onSave = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            message.success('Cập nhật cấu hình thành công!');
        }, 1000);
    };

    return (
        <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ marginBottom: '24px', background: '#fff', padding: '24px', borderRadius: '8px' }}>
                    <Title level={3} style={{ margin: 0 }}>Cài đặt hệ thống</Title>
                    <Text type="secondary">Quản lý cấu hình ứng dụng và tính năng</Text>
                </div>

                <Tabs
                    defaultActiveKey="1"
                    style={{ background: '#fff', padding: '16px 24px', borderRadius: '8px' }}
                    tabBarStyle={{ marginBottom: '24px' }}
                >
                    <TabPane
                        tab={<span><TeamOutlined />Nhân viên</span>}
                        key="1"
                    >
                        <Title level={5}>Cấu hình yêu cầu hồ sơ nhân viên</Title>
                        <Divider />

                        <Space direction="vertical" style={{ width: '100%' }} size="large">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ flex: 1 }}>
                                    <Text strong>Yêu cầu upload ảnh đại diện</Text>
                                    <br />
                                    <Text type="secondary" style={{ fontSize: '13px' }}>
                                        Nhân viên bắt buộc phải có ảnh đại diện khi tạo hồ sơ
                                    </Text>
                                </div>
                                <Switch defaultChecked />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ flex: 1 }}>
                                    <Text strong>Yêu cầu sơ yếu lý lịch</Text>
                                    <br />
                                    <Text type="secondary" style={{ fontSize: '13px' }}>
                                        Nhân viên phải upload file sơ yếu lý lịch (.pdf, .doc)
                                    </Text>
                                </div>
                                <Switch />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ flex: 1 }}>
                                    <Text strong>Yêu cầu giấy khám sức khỏe</Text>
                                    <br />
                                    <Text type="secondary" style={{ fontSize: '13px' }}>
                                        Nhân viên phải upload giấy khám sức khỏe
                                    </Text>
                                </div>
                                <Switch />
                            </div>

                            <Divider />

                            <div>
                                <Text strong style={{ display: 'block', marginBottom: '12px' }}>Logo công ty mặc định</Text>
                                <Text type="secondary" style={{ fontSize: '13px', display: 'block', marginBottom: '16px' }}>
                                    Logo này sẽ hiển thị trên hồ sơ nhân viên và các tài liệu
                                </Text>
                                <Dragger {...uploadProps}>
                                    <p className="ant-upload-drag-icon">
                                        <InboxOutlined style={{ fontSize: '48px', color: '#d9d9d9' }} />
                                    </p>
                                    <p className="ant-upload-text">
                                        Kéo và thả hoặc <span style={{ color: '#1890ff', fontWeight: 500 }}>chọn tệp</span> để tải lên
                                    </p>
                                    <p className="ant-upload-hint">
                                        Hỗ trợ: PDF, PNG, JPG, DOCX
                                    </p>
                                </Dragger>
                            </div>
                        </Space>

                        <Divider />
                        <Button type="primary" icon={<SaveOutlined />} onClick={onSave} loading={loading}>
                            Lưu cấu hình
                        </Button>
                    </TabPane>

                    <TabPane
                        tab={<span><FileTextOutlined />Bài viết</span>}
                        key="2"
                    >
                        <Title level={5}>Cấu hình quản lý bài viết</Title>
                        <Divider />

                        <Form layout="vertical">
                            <Form.Item
                                label={<Text strong>Số bài viết tối đa mỗi ngày</Text>}
                            >
                                <InputNumber
                                    min={1}
                                    max={50}
                                    defaultValue={5}
                                    style={{ width: '100%' }}
                                />
                                <Text type="secondary" style={{ fontSize: '13px' }}>
                                    Giới hạn số lượng bài viết một người có thể đăng mỗi ngày
                                </Text>
                            </Form.Item>

                            <Form.Item
                                label={<Text strong>Người phê duyệt bài viết</Text>}
                            >
                                <Select defaultValue="manager" style={{ width: '100%' }}>
                                    <Option value="manager">Quản lý trực tiếp</Option>
                                    <Option value="admin">Quản trị viên</Option>
                                    <Option value="editor">Biên tập viên</Option>
                                </Select>
                                <Text type="secondary" style={{ fontSize: '13px' }}>
                                    Chọn vai trò có quyền phê duyệt bài viết
                                </Text>
                            </Form.Item>

                            <Divider />

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                                <div style={{ flex: 1 }}>
                                    <Text strong>Tự động phê duyệt</Text>
                                    <br />
                                    <Text type="secondary" style={{ fontSize: '13px' }}>
                                        Bài viết được tự động phê duyệt mà không cần kiểm duyệt
                                    </Text>
                                </div>
                                <Switch />
                            </div>

                            <Button type="primary" icon={<SaveOutlined />} onClick={onSave} loading={loading}>
                                Lưu cấu hình
                            </Button>
                        </Form>
                    </TabPane>

                    <TabPane
                        tab={<span><ApartmentOutlined />Phòng ban</span>}
                        key="3"
                    >
                        <Title level={5}>Cấu hình phòng ban</Title>
                        <Divider />

                        <Form layout="vertical">
                            <Form.Item
                                label={<Text strong>Số lượng thành viên tối đa mỗi phòng ban</Text>}
                            >
                                <InputNumber
                                    min={1}
                                    max={500}
                                    defaultValue={50}
                                    style={{ width: '100%' }}
                                />
                                <Text type="secondary" style={{ fontSize: '13px' }}>
                                    Giới hạn số lượng nhân viên trong một phòng ban
                                </Text>
                            </Form.Item>

                            <Divider />

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                                <div style={{ flex: 1 }}>
                                    <Text strong>Yêu cầu trưởng phòng</Text>
                                    <br />
                                    <Text type="secondary" style={{ fontSize: '13px' }}>
                                        Mỗi phòng ban bắt buộc phải có ít nhất một trưởng phòng
                                    </Text>
                                </div>
                                <Switch defaultChecked />
                            </div>

                            <Button type="primary" icon={<SaveOutlined />} onClick={onSave} loading={loading}>
                                Lưu cấu hình
                            </Button>
                        </Form>
                    </TabPane>

                    <TabPane
                        tab={<span><ClockCircleOutlined />Chấm công</span>}
                        key="4"
                    >
                        <Title level={5}>Cấu hình thời gian chấm công</Title>
                        <Divider />

                        <Form layout="vertical">
                            <Form.Item label={<Text strong>Giờ bắt đầu ca sáng</Text>}>
                                <TimePicker
                                    defaultValue={dayjs('08:00', 'HH:mm')}
                                    format="HH:mm"
                                    style={{ width: '100%' }}
                                />
                            </Form.Item>

                            <Form.Item label={<Text strong>Giờ kết thúc ca sáng</Text>}>
                                <TimePicker
                                    defaultValue={dayjs('12:00', 'HH:mm')}
                                    format="HH:mm"
                                    style={{ width: '100%' }}
                                />
                            </Form.Item>

                            <Form.Item label={<Text strong>Giờ bắt đầu ca chiều</Text>}>
                                <TimePicker
                                    defaultValue={dayjs('13:00', 'HH:mm')}
                                    format="HH:mm"
                                    style={{ width: '100%' }}
                                />
                            </Form.Item>

                            <Form.Item label={<Text strong>Giờ kết thúc ca chiều</Text>}>
                                <TimePicker
                                    defaultValue={dayjs('17:30', 'HH:mm')}
                                    format="HH:mm"
                                    style={{ width: '100%' }}
                                />
                            </Form.Item>

                            <Divider />

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                                <div style={{ flex: 1 }}>
                                    <Text strong>Cho phép chấm công muộn</Text>
                                    <br />
                                    <Text type="secondary" style={{ fontSize: '13px' }}>
                                        Nhân viên có thể chấm công trong vòng 15 phút sau giờ quy định
                                    </Text>
                                </div>
                                <Switch defaultChecked />
                            </div>

                            <Button type="primary" icon={<SaveOutlined />} onClick={onSave} loading={loading}>
                                Lưu cấu hình chấm công
                            </Button>
                        </Form>
                    </TabPane>
                </Tabs>
            </div>
        </div>
    );
};

export default SettingPage;
