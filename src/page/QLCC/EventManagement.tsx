import React, { useState, useMemo } from "react";
import { Card, Button, Select, Input, Modal, Form, DatePicker, TimePicker, Avatar, Tag, Row, Col } from "antd";
import {
    PlusOutlined,
    SearchOutlined,
    CalendarOutlined,
    ClockCircleOutlined,
    UserOutlined,
    TeamOutlined
} from "@ant-design/icons";
import { mockEvents, mockMembers } from "../../data/mockEvents";
import { Event, EventMember, User } from "../../types/event";
import { canEditEvent, canDeleteEvent, getAvailableMembers, calculateEventStatus } from "../../utils/eventUtils";
import moment from "moment";
import "./EventManagement.css";

export default function EventManagement() {
    const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('week');
    const [selectedDate, setSelectedDate] = useState(moment());
    const [searchText, setSearchText] = useState("");
    const [selectedMember, setSelectedMember] = useState<number | undefined>(undefined);
    const [selectedDepartment, setSelectedDepartment] = useState("all");
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const [detailModalOpen, setDetailModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [form] = Form.useForm();

    // Mock current user (should come from auth context)
    const currentUser: User = {
        id: 1,
        name: "Admin",
        email: "admin@company.com",
        role: "admin",
        department: "Thiết kế sản phẩm",
        departmentId: "product"
    };

    // Filter events
    const filteredEvents = useMemo(() => {
        return mockEvents.filter(event => {
            const matchSearch = !searchText || event.title.toLowerCase().includes(searchText.toLowerCase());
            const matchMember = !selectedMember || event.members.some(m => m.id === selectedMember);
            const matchDepartment = selectedDepartment === "all" || event.departmentId === selectedDepartment;

            // Date filtering based on view mode
            const eventDate = moment(event.date);
            let matchDate = false;

            if (viewMode === 'day') {
                matchDate = eventDate.isSame(selectedDate, 'day');
            } else if (viewMode === 'week') {
                matchDate = eventDate.isSame(selectedDate, 'week');
            } else {
                matchDate = eventDate.isSame(selectedDate, 'month');
            }

            return matchSearch && matchMember && matchDepartment && matchDate;
        });
    }, [searchText, selectedMember, selectedDepartment, viewMode, selectedDate]);

    const handleCreateEvent = async () => {
        try {
            const values = await form.validateFields();
            console.log('Creating event:', values);

            Modal.success({
                title: 'Tạo sự kiện thành công',
                content: 'Sự kiện đã được tạo và gửi thông báo đến các thành viên',
            });

            setCreateModalOpen(false);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    const handleEventClick = (event: Event) => {
        setSelectedEvent(event);
        setDetailModalOpen(true);
    };

    const getStatusTag = (status: string) => {
        const config: Record<string, { color: string; text: string }> = {
            'upcoming': { color: 'blue', text: 'Sắp diễn ra' },
            'ongoing': { color: 'green', text: 'Đang diễn ra' },
            'completed': { color: 'default', text: 'Đã hoàn thành' },
            'cancelled': { color: 'red', text: 'Đã hủy' }
        };
        const { color, text } = config[status] || config['upcoming'];
        return <Tag color={color}>{text}</Tag>;
    };

    const availableMembers = getAvailableMembers(currentUser, mockMembers);

    return (
        <div className="event-management-page">
            {/* Header */}
            <div className="page-header">
                <div>
                    <h1>Quản lý giao việc</h1>
                    <p>Lịch làm việc và phân công nhiệm vụ</p>
                </div>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    size="large"
                    onClick={() => setCreateModalOpen(true)}
                >
                    Tạo sự kiện
                </Button>
            </div>

            {/* Filters */}
            <Card className="filter-card" bordered={false}>
                <Row gutter={[16, 16]}>
                    <Col xs={24} md={8}>
                        <Input
                            placeholder="Tìm kiếm sự kiện..."
                            prefix={<SearchOutlined />}
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            size="large"
                        />
                    </Col>
                    <Col xs={24} md={4}>
                        <Select
                            value={selectedMember}
                            onChange={setSelectedMember}
                            size="large"
                            style={{ width: '100%' }}
                            placeholder="Thành viên"
                            allowClear
                        >
                            {availableMembers.map(member => (
                                <Select.Option key={member.id} value={member.id}>
                                    {member.name}
                                </Select.Option>
                            ))}
                        </Select>
                    </Col>
                    {currentUser.role === 'admin' && (
                        <Col xs={24} md={4}>
                            <Select
                                value={selectedDepartment}
                                onChange={setSelectedDepartment}
                                size="large"
                                style={{ width: '100%' }}
                            >
                                <Select.Option value="all">Tất cả phòng ban</Select.Option>
                                <Select.Option value="product">Thiết kế sản phẩm</Select.Option>
                                <Select.Option value="hr">Nhân sự</Select.Option>
                                <Select.Option value="support">Hỗ trợ kỹ thuật</Select.Option>
                            </Select>
                        </Col>
                    )}
                    <Col xs={24} md={8}>
                        <div className="view-controls">
                            <Button.Group>
                                <Button
                                    type={viewMode === 'day' ? 'primary' : 'default'}
                                    onClick={() => setViewMode('day')}
                                >
                                    Ngày
                                </Button>
                                <Button
                                    type={viewMode === 'week' ? 'primary' : 'default'}
                                    onClick={() => setViewMode('week')}
                                >
                                    Tuần
                                </Button>
                                <Button
                                    type={viewMode === 'month' ? 'primary' : 'default'}
                                    onClick={() => setViewMode('month')}
                                >
                                    Tháng
                                </Button>
                            </Button.Group>
                            <DatePicker
                                value={selectedDate}
                                onChange={(date) => date && setSelectedDate(date)}
                                size="large"
                                style={{ marginLeft: 12 }}
                            />
                        </div>
                    </Col>
                </Row>
            </Card>

            {/* Events List */}
            <Card className="events-card" bordered={false}>
                <div className="events-header">
                    <h3>
                        <CalendarOutlined /> {selectedDate.format('DD/MM/YYYY')} - {viewMode === 'day' ? 'Hôm nay' : viewMode === 'week' ? 'Tuần này' : 'Tháng này'}
                    </h3>
                    <span className="event-count">{filteredEvents.length} sự kiện</span>
                </div>

                <div className="events-list">
                    {filteredEvents.length === 0 ? (
                        <div className="empty-state">
                            <CalendarOutlined style={{ fontSize: 48, color: '#d9d9d9' }} />
                            <p>Không có sự kiện nào</p>
                        </div>
                    ) : (
                        filteredEvents.map(event => (
                            <div
                                key={event.id}
                                className="event-card"
                                onClick={() => handleEventClick(event)}
                            >
                                <div className="event-time">
                                    <ClockCircleOutlined />
                                    <span>{event.startTime} - {event.endTime}</span>
                                </div>
                                <div className="event-content">
                                    <h4>{event.title}</h4>
                                    <p>{event.description}</p>
                                    <div className="event-meta">
                                        <Tag icon={<UserOutlined />}>{event.owner.name}</Tag>
                                        <Tag icon={<TeamOutlined />}>{event.members.length} thành viên</Tag>
                                        {getStatusTag(calculateEventStatus(event))}
                                    </div>
                                </div>
                                <div className="event-members">
                                    <Avatar.Group maxCount={3}>
                                        {event.members.map(member => (
                                            <Avatar key={member.id} src={member.avatar} />
                                        ))}
                                    </Avatar.Group>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </Card>

            {/* Create Event Modal */}
            <Modal
                title={<span className="modal-title">Tạo sự kiện mới</span>}
                open={createModalOpen}
                onCancel={() => setCreateModalOpen(false)}
                onOk={handleCreateEvent}
                okText="Tạo sự kiện"
                cancelText="Hủy"
                width={700}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        label="Tiêu đề"
                        name="title"
                        rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
                    >
                        <Input placeholder="Nhập tiêu đề sự kiện" size="large" />
                    </Form.Item>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Ngày"
                                name="date"
                                rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}
                            >
                                <DatePicker style={{ width: '100%' }} size="large" />
                            </Form.Item>
                        </Col>
                        <Col span={6}>
                            <Form.Item
                                label="Giờ bắt đầu"
                                name="startTime"
                                rules={[{ required: true, message: 'Chọn giờ' }]}
                            >
                                <TimePicker format="HH:mm" style={{ width: '100%' }} size="large" />
                            </Form.Item>
                        </Col>
                        <Col span={6}>
                            <Form.Item
                                label="Giờ kết thúc"
                                name="endTime"
                                rules={[{ required: true, message: 'Chọn giờ' }]}
                            >
                                <TimePicker format="HH:mm" style={{ width: '100%' }} size="large" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item
                        label="Mô tả"
                        name="description"
                    >
                        <Input.TextArea rows={3} placeholder="Mô tả chi tiết sự kiện" />
                    </Form.Item>

                    <Form.Item
                        label="Thành viên"
                        name="members"
                        rules={[{ required: true, message: 'Vui lòng chọn ít nhất 1 thành viên' }]}
                    >
                        <Select
                            mode="multiple"
                            placeholder="Chọn thành viên tham gia"
                            size="large"
                        >
                            {availableMembers.map(member => (
                                <Select.Option key={member.id} value={member.id}>
                                    <Avatar src={member.avatar} size="small" style={{ marginRight: 8 }} />
                                    {member.name} - {member.department}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label="Phạm vi hiển thị"
                        name="visibility"
                        initialValue="department"
                    >
                        <Select size="large">
                            <Select.Option value="department">Trong phòng ban</Select.Option>
                            <Select.Option value="all">Toàn công ty</Select.Option>
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>

            {/* Event Details Modal */}
            <Modal
                title={<span className="modal-title">Chi tiết sự kiện</span>}
                open={detailModalOpen}
                onCancel={() => setDetailModalOpen(false)}
                footer={selectedEvent && canEditEvent(selectedEvent, currentUser) ? [
                    <Button key="delete" danger onClick={() => console.log('Delete')}>
                        Xóa
                    </Button>,
                    <Button key="edit" type="primary" onClick={() => console.log('Edit')}>
                        Chỉnh sửa
                    </Button>
                ] : null}
                width={700}
            >
                {selectedEvent && (
                    <div className="event-details">
                        <div className="detail-section">
                            <h3>{selectedEvent.title}</h3>
                            {getStatusTag(calculateEventStatus(selectedEvent))}
                        </div>

                        <div className="detail-section">
                            <p><strong>Ngày:</strong> {moment(selectedEvent.date).format('DD/MM/YYYY')}</p>
                            <p><strong>Thời gian:</strong> {selectedEvent.startTime} - {selectedEvent.endTime}</p>
                        </div>

                        {selectedEvent.description && (
                            <div className="detail-section">
                                <p><strong>Mô tả:</strong></p>
                                <p>{selectedEvent.description}</p>
                            </div>
                        )}

                        <div className="detail-section">
                            <p><strong>Người tạo:</strong></p>
                            <div className="owner-info">
                                <Avatar src={selectedEvent.owner.avatar} size={40} />
                                <div>
                                    <div>{selectedEvent.owner.name}</div>
                                    <div className="text-muted">{selectedEvent.owner.department}</div>
                                </div>
                            </div>
                        </div>

                        <div className="detail-section">
                            <p><strong>Thành viên ({selectedEvent.members.length}):</strong></p>
                            <div className="members-list">
                                {selectedEvent.members.map(member => (
                                    <div key={member.id} className="member-item">
                                        <Avatar src={member.avatar} />
                                        <span>{member.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
