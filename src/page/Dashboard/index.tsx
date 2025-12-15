import React, { useState } from 'react';
import { Card, Row, Col, Button, Form, Input, Select, DatePicker, Timeline, Progress, Statistic } from 'antd';
import {
    CheckCircleOutlined,
    ClockCircleOutlined,
    TeamOutlined,
    ProjectOutlined,
    PlusOutlined,
    RiseOutlined,
    FallOutlined,
    UserOutlined,
    CalendarOutlined,
    FileTextOutlined,
    ScheduleOutlined,
    ArrowUpOutlined,
    ArrowDownOutlined
} from '@ant-design/icons';
import './style.css';

const { Option } = Select;

const Dashboard: React.FC = () => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const handleTaskSubmit = (values: any) => {
        setLoading(true);
        console.log('Task submitted:', values);
        setTimeout(() => {
            setLoading(false);
            form.resetFields();
        }, 1000);
    };

    // Mock statistics data
    const stats = [
        {
            title: 'Tổng công việc',
            value: 156,
            prefix: <CheckCircleOutlined />,
            valueStyle: { color: '#3f8600' },
            suffix: <ArrowUpOutlined />
        },
        {
            title: 'Nhân viên',
            value: 48,
            prefix: <TeamOutlined />,
            valueStyle: { color: '#1890ff' }
        },
        {
            title: 'Dự án đang chạy',
            value: 12,
            prefix: <ProjectOutlined />,
            valueStyle: { color: '#cf1322' }
        },
        {
            title: 'Chấm công hôm nay',
            value: 42,
            prefix: <ScheduleOutlined />,
            valueStyle: { color: '#722ed1' }
        }
    ];

    // Mock activity data
    const activities = [
        {
            user: 'Nguyễn Văn A',
            action: 'đã hoàn thành task',
            task: 'Thiết kế UI Dashboard',
            time: '5 phút trước',
            color: 'green'
        },
        {
            user: 'Trần Thị B',
            action: 'đã tạo task mới',
            task: 'Review code module Auth',
            time: '15 phút trước',
            color: 'blue'
        },
        {
            user: 'Lê Văn C',
            action: 'đã comment vào',
            task: 'Fix bug login page',
            time: '30 phút trước',
            color: 'orange'
        },
        {
            user: 'Phạm Thị D',
            action: 'đã được assign task',
            task: 'Tối ưu performance',
            time: '1 giờ trước',
            color: 'purple'
        }
    ];

    return (
        <div className="dashboard-page">
            {/* Page Header */}
            <div className="page-header">
                <div>
                    <h2 className="page-title">Dashboard</h2>
                    <p className="page-description">
                        Tổng quan hệ thống và quản lý công việc
                    </p>
                </div>
            </div>

            {/* Statistics Cards */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                {stats.map((stat, index) => (
                    <Col xs={24} sm={12} lg={6} key={index}>
                        <Card bordered={false} className="stat-card-simple">
                            <Statistic
                                title={stat.title}
                                value={stat.value}
                                prefix={stat.prefix}
                                valueStyle={stat.valueStyle}
                                suffix={stat.suffix}
                            />
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Main Content */}
            <Row gutter={[16, 16]}>
                {/* Task Assignment Module */}
                <Col xs={24} lg={12}>
                    <Card
                        title="Giao việc nhanh"
                        bordered={false}
                        className="content-card"
                    >
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={handleTaskSubmit}
                        >
                            <Form.Item
                                label="Tên công việc"
                                name="taskName"
                                rules={[{ required: true, message: 'Vui lòng nhập tên công việc!' }]}
                            >
                                <Input
                                    prefix={<FileTextOutlined />}
                                    placeholder="Nhập tên công việc..."
                                />
                            </Form.Item>

                            <Form.Item
                                label="Giao cho"
                                name="assignee"
                                rules={[{ required: true, message: 'Vui lòng chọn người thực hiện!' }]}
                            >
                                <Select
                                    placeholder="Chọn nhân viên"
                                    suffixIcon={<UserOutlined />}
                                >
                                    <Option value="user1">Nguyễn Văn A</Option>
                                    <Option value="user2">Trần Thị B</Option>
                                    <Option value="user3">Lê Văn C</Option>
                                    <Option value="user4">Phạm Thị D</Option>
                                </Select>
                            </Form.Item>

                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item
                                        label="Độ ưu tiên"
                                        name="priority"
                                        rules={[{ required: true, message: 'Chọn độ ưu tiên!' }]}
                                    >
                                        <Select placeholder="Chọn độ ưu tiên">
                                            <Option value="high">🔴 Cao</Option>
                                            <Option value="medium">🟡 Trung bình</Option>
                                            <Option value="low">🟢 Thấp</Option>
                                        </Select>
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        label="Hạn hoàn thành"
                                        name="dueDate"
                                        rules={[{ required: true, message: 'Chọn hạn hoàn thành!' }]}
                                    >
                                        <DatePicker
                                            style={{ width: '100%' }}
                                            placeholder="Chọn ngày"
                                            suffixIcon={<CalendarOutlined />}
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Form.Item>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    icon={<PlusOutlined />}
                                    loading={loading}
                                    block
                                >
                                    Tạo công việc
                                </Button>
                            </Form.Item>
                        </Form>
                    </Card>
                </Col>

                {/* Activity Feed */}
                <Col xs={24} lg={12}>
                    <Card
                        title="Hoạt động gần đây"
                        bordered={false}
                        className="content-card"
                    >
                        <Timeline>
                            {activities.map((activity, index) => (
                                <Timeline.Item
                                    key={index}
                                    color={activity.color}
                                >
                                    <div className="activity-item">
                                        <div className="activity-content">
                                            <strong>{activity.user}</strong> {activity.action}
                                            <div className="activity-task">"{activity.task}"</div>
                                        </div>
                                        <div className="activity-time">{activity.time}</div>
                                    </div>
                                </Timeline.Item>
                            ))}
                        </Timeline>
                    </Card>
                </Col>
            </Row>

            {/* Task Progress Overview */}
            <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <Col xs={24}>
                    <Card title="Tiến độ công việc tháng này" bordered={false} className="content-card">
                        <Row gutter={[16, 16]}>
                            <Col xs={24} md={8}>
                                <div className="progress-item">
                                    <div className="progress-header">
                                        <span>Hoàn thành</span>
                                        <strong>78/156</strong>
                                    </div>
                                    <Progress percent={50} status="active" strokeColor="#52c41a" />
                                </div>
                            </Col>
                            <Col xs={24} md={8}>
                                <div className="progress-item">
                                    <div className="progress-header">
                                        <span>Đang thực hiện</span>
                                        <strong>45/156</strong>
                                    </div>
                                    <Progress percent={29} status="active" strokeColor="#1890ff" />
                                </div>
                            </Col>
                            <Col xs={24} md={8}>
                                <div className="progress-item">
                                    <div className="progress-header">
                                        <span>Chưa bắt đầu</span>
                                        <strong>33/156</strong>
                                    </div>
                                    <Progress percent={21} strokeColor="#faad14" />
                                </div>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Dashboard;
