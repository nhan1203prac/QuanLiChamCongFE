import React, { useState, useMemo } from "react";
import { Input, Select, DatePicker, Table, Tag, Avatar, Modal, Button, Card, Row, Col } from "antd";
import {
    SearchOutlined,
    DownloadOutlined,
    CheckCircleOutlined,
    CloseCircleOutlined,
    WarningOutlined,
    ClockCircleOutlined,
    UserOutlined,
    EnvironmentOutlined,
    WifiOutlined,
    CameraOutlined
} from "@ant-design/icons";
import { mockAttendanceRecords } from "../../data/mockAttendance";
import { AttendanceRecord, AttendanceStats } from "../../types/attendance";
import "./style.css";

const { RangePicker } = DatePicker;

export default function AttendancePage() {
    const [searchText, setSearchText] = useState("");
    const [selectedDepartment, setSelectedDepartment] = useState("all");
    const [selectedStatus, setSelectedStatus] = useState("all");
    const [selectedRecord, setSelectedRecord] = useState<AttendanceRecord | null>(null);
    const [detailModalOpen, setDetailModalOpen] = useState(false);
    const [exportModalOpen, setExportModalOpen] = useState(false);
    const [exportMonth, setExportMonth] = useState<any>(null);
    const [exportDepartment, setExportDepartment] = useState("all");
    const [exportFormat, setExportFormat] = useState("excel");

    // Calculate statistics
    const stats: AttendanceStats = useMemo(() => {
        const total = mockAttendanceRecords.length;
        const onTime = mockAttendanceRecords.filter(r => r.status === 'on-time').length;
        const late = mockAttendanceRecords.filter(r => r.status === 'late').length;
        const invalid = mockAttendanceRecords.filter(r => r.status === 'invalid').length;
        const incomplete = mockAttendanceRecords.filter(r => r.status === 'incomplete').length;

        return { totalRecords: total, onTime, late, invalid, incomplete };
    }, []);

    // Filter records
    const filteredRecords = useMemo(() => {
        return mockAttendanceRecords.filter(record => {
            const matchSearch = !searchText ||
                record.userName.toLowerCase().includes(searchText.toLowerCase()) ||
                record.userEmail.toLowerCase().includes(searchText.toLowerCase());

            const matchDepartment = selectedDepartment === "all" || record.departmentId === selectedDepartment;
            const matchStatus = selectedStatus === "all" || record.status === selectedStatus;

            return matchSearch && matchDepartment && matchStatus;
        });
    }, [searchText, selectedDepartment, selectedStatus]);

    const handleRowClick = (record: AttendanceRecord) => {
        setSelectedRecord(record);
        setDetailModalOpen(true);
    };

    const handleExport = () => {
        // Filter data based on export options
        let dataToExport = mockAttendanceRecords;

        if (exportDepartment !== "all") {
            dataToExport = dataToExport.filter(r => r.departmentId === exportDepartment);
        }

        if (exportMonth) {
            const monthStr = exportMonth.format('YYYY-MM');
            dataToExport = dataToExport.filter(r => r.date.startsWith(monthStr));
        }

        // Create export data
        const exportData = dataToExport.map(r => ({
            'Tên nhân viên': r.userName,
            'Email': r.userEmail,
            'Phòng ban': r.department,
            'Loại': r.type === 'check-in' ? 'Vào' : 'Ra',
            'Thời gian': r.time,
            'Ngày': r.date,
            'Trạng thái': r.status === 'on-time' ? 'Đúng giờ' : r.status === 'late' ? 'Trễ' : 'Không hợp lệ',
            'FaceID Score': r.validation.faceId.score + '%',
            'GPS Distance': r.validation.gps.distance + 'm',
            'IP Address': r.validation.ip.currentIp,
            'Wifi': r.validation.ip.wifiName || 'N/A'
        }));

        // Convert to CSV or Excel (mock implementation)
        console.log('Exporting data:', exportData);
        console.log('Format:', exportFormat);

        // Show success message
        Modal.success({
            title: 'Xuất báo cáo thành công',
            content: `Đã xuất ${exportData.length} bản ghi sang định dạng ${exportFormat.toUpperCase()}`,
        });

        setExportModalOpen(false);
    };

    const getStatusTag = (status: string) => {
        const statusConfig: Record<string, { color: string; text: string }> = {
            'on-time': { color: '#52c41a', text: 'Đúng giờ' },
            'late': { color: '#faad14', text: 'Trễ' },
            'invalid': { color: '#ff4d4f', text: 'Không hợp lệ' },
            'incomplete': { color: '#8c8c8c', text: 'Chưa hoàn tất' }
        };

        const config = statusConfig[status] || statusConfig['on-time'];
        return (
            <span className="status-badge" style={{ background: config.color }}>
                {config.text}
            </span>
        );
    };

    const columns = [
        {
            title: 'Nhân viên',
            key: 'user',
            width: 280,
            render: (_: any, record: AttendanceRecord) => (
                <div className="user-cell">
                    <Avatar src={record.userAvatar} size={48} />
                    <div className="user-info">
                        <div className="user-name">{record.userName}</div>
                        <div className="user-email">{record.userEmail}</div>
                    </div>
                </div>
            )
        },
        {
            title: 'Phòng ban',
            dataIndex: 'department',
            key: 'department',
            width: 180
        },
        {
            title: 'Loại',
            dataIndex: 'type',
            key: 'type',
            width: 100,
            render: (type: string) => (
                <Tag color={type === 'check-in' ? 'blue' : 'green'}>
                    {type === 'check-in' ? 'Vào' : 'Ra'}
                </Tag>
            )
        },
        {
            title: 'Thời gian',
            dataIndex: 'time',
            key: 'time',
            width: 120
        },
        {
            title: 'Ngày',
            dataIndex: 'date',
            key: 'date',
            width: 130
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            width: 140,
            render: (status: string) => getStatusTag(status)
        },
        {
            title: 'Xác thực',
            key: 'validation',
            width: 120,
            render: (_: any, record: AttendanceRecord) => (
                <div className="validation-icons">
                    <span className={record.validation.faceId.passed ? 'valid-icon' : 'invalid-icon'}>
                        <CameraOutlined />
                    </span>
                    <span className={record.validation.gps.passed ? 'valid-icon' : 'invalid-icon'}>
                        <EnvironmentOutlined />
                    </span>
                    <span className={record.validation.ip.passed ? 'valid-icon' : 'invalid-icon'}>
                        <WifiOutlined />
                    </span>
                </div>
            )
        }
    ];

    return (
        <div className="attendance-page">
            {/* Statistics Cards */}
            <Row gutter={[20, 20]} className="stats-row">
                <Col xs={24} sm={12} lg={6}>
                    <Card className="stat-card stat-total" bordered={false}>
                        <div className="stat-icon-wrapper">
                            <div className="stat-icon">
                                <UserOutlined />
                            </div>
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.totalRecords}</div>
                            <div className="stat-label">Tổng số bản ghi</div>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="stat-card stat-ontime" bordered={false}>
                        <div className="stat-icon-wrapper">
                            <div className="stat-icon">
                                <CheckCircleOutlined />
                            </div>
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.onTime}</div>
                            <div className="stat-percentage">{Math.round(stats.onTime / stats.totalRecords * 100)}%</div>
                            <div className="stat-label">Đúng giờ</div>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="stat-card stat-late" bordered={false}>
                        <div className="stat-icon-wrapper">
                            <div className="stat-icon">
                                <ClockCircleOutlined />
                            </div>
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.late}</div>
                            <div className="stat-percentage">{Math.round(stats.late / stats.totalRecords * 100)}%</div>
                            <div className="stat-label">Trễ</div>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="stat-card stat-invalid" bordered={false}>
                        <div className="stat-icon-wrapper">
                            <div className="stat-icon">
                                <CloseCircleOutlined />
                            </div>
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.invalid}</div>
                            <div className="stat-percentage">{Math.round(stats.invalid / stats.totalRecords * 100)}%</div>
                            <div className="stat-label">Không hợp lệ</div>
                        </div>
                    </Card>
                </Col>
            </Row>

            {/* Page Header */}
            <div className="page-header">
                <div>
                    <h1>Quản lý chấm công</h1>
                    <p>Theo dõi và quản lý dữ liệu chấm công của nhân viên</p>
                </div>
                <Button
                    type="primary"
                    icon={<DownloadOutlined />}
                    size="large"
                    onClick={() => setExportModalOpen(true)}
                >
                    Xuất báo cáo
                </Button>
            </div>

            {/* Filters */}
            <Card className="filter-card" bordered={false}>
                <div className="filter-bar">
                    <Input
                        placeholder="Tìm kiếm theo tên, email..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        size="large"
                        className="search-input"
                    />
                    <Select
                        value={selectedDepartment}
                        onChange={setSelectedDepartment}
                        size="large"
                        className="filter-select"
                    >
                        <Select.Option value="all">Tất cả phòng ban</Select.Option>
                        <Select.Option value="product">Thiết kế sản phẩm</Select.Option>
                        <Select.Option value="hr">Nhân sự</Select.Option>
                        <Select.Option value="support">Hỗ trợ kỹ thuật</Select.Option>
                    </Select>
                    <Select
                        value={selectedStatus}
                        onChange={setSelectedStatus}
                        size="large"
                        className="filter-select"
                    >
                        <Select.Option value="all">Tất cả trạng thái</Select.Option>
                        <Select.Option value="on-time">Đúng giờ</Select.Option>
                        <Select.Option value="late">Trễ</Select.Option>
                        <Select.Option value="invalid">Không hợp lệ</Select.Option>
                    </Select>
                    <RangePicker size="large" className="date-picker" />
                </div>
            </Card>

            {/* Table */}
            <Card className="table-card" bordered={false}>
                <Table
                    columns={columns}
                    dataSource={filteredRecords}
                    rowKey="id"
                    onRow={(record) => ({
                        onClick: () => handleRowClick(record),
                        className: 'table-row-clickable'
                    })}
                    pagination={{
                        pageSize: 20,
                        showSizeChanger: true,
                        showTotal: (total) => `Tổng ${total} bản ghi`,
                        className: 'custom-pagination'
                    }}
                />
            </Card>

            {/* Detail Modal */}
            <Modal
                title={<span className="modal-title">Chi tiết chấm công</span>}
                open={detailModalOpen}
                onCancel={() => setDetailModalOpen(false)}
                width={900}
                footer={null}
                className="detail-modal"
            >
                {selectedRecord && (
                    <div className="record-detail">
                        <Row gutter={[24, 24]}>
                            {/* User Info */}
                            <Col xs={24} md={10}>
                                <Card className="detail-card user-card" bordered={false}>
                                    <div className="user-detail-header">
                                        <Avatar src={selectedRecord.userAvatar} size={80} />
                                        <div className="user-detail-info">
                                            <h3>{selectedRecord.userName}</h3>
                                            <p className="email">{selectedRecord.userEmail}</p>
                                            <Tag color="blue">{selectedRecord.role}</Tag>
                                        </div>
                                    </div>
                                    <div className="user-detail-meta">
                                        <div className="meta-item">
                                            <span className="meta-label">Phòng ban:</span>
                                            <span className="meta-value">{selectedRecord.department}</span>
                                        </div>
                                        <div className="meta-item">
                                            <span className="meta-label">Thời gian:</span>
                                            <span className="meta-value">{selectedRecord.time}</span>
                                        </div>
                                        <div className="meta-item">
                                            <span className="meta-label">Ngày:</span>
                                            <span className="meta-value">{selectedRecord.date}</span>
                                        </div>
                                        <div className="meta-item">
                                            <span className="meta-label">Trạng thái:</span>
                                            {getStatusTag(selectedRecord.status)}
                                        </div>
                                    </div>
                                </Card>
                            </Col>

                            {/* Validation Details */}
                            <Col xs={24} md={14}>
                                <Card className="detail-card validation-card" bordered={false} title="Chi tiết xác thực">
                                    {/* FaceID */}
                                    <div className={`validation-item ${selectedRecord.validation.faceId.passed ? 'valid' : 'invalid'}`}>
                                        <div className="validation-icon">
                                            <CameraOutlined />
                                        </div>
                                        <div className="validation-content">
                                            <div className="validation-title">
                                                <strong>FaceID Validation</strong>
                                                {selectedRecord.validation.faceId.passed ?
                                                    <CheckCircleOutlined className="status-icon valid" /> :
                                                    <CloseCircleOutlined className="status-icon invalid" />
                                                }
                                            </div>
                                            <p>Match Score: <strong>{selectedRecord.validation.faceId.score}%</strong></p>
                                        </div>
                                    </div>

                                    {/* GPS */}
                                    <div className={`validation-item ${selectedRecord.validation.gps.passed ? 'valid' : 'invalid'}`}>
                                        <div className="validation-icon">
                                            <EnvironmentOutlined />
                                        </div>
                                        <div className="validation-content">
                                            <div className="validation-title">
                                                <strong>GPS Validation</strong>
                                                {selectedRecord.validation.gps.passed ?
                                                    <CheckCircleOutlined className="status-icon valid" /> :
                                                    <CloseCircleOutlined className="status-icon invalid" />
                                                }
                                            </div>
                                            <p>Distance: <strong>{selectedRecord.validation.gps.distance}m</strong> (Allowed: {selectedRecord.validation.gps.allowedRange}m)</p>
                                        </div>
                                    </div>

                                    {/* IP/Wifi */}
                                    <div className={`validation-item ${selectedRecord.validation.ip.passed ? 'valid' : 'invalid'}`}>
                                        <div className="validation-icon">
                                            <WifiOutlined />
                                        </div>
                                        <div className="validation-content">
                                            <div className="validation-title">
                                                <strong>Wifi/IP Validation</strong>
                                                {selectedRecord.validation.ip.passed ?
                                                    <CheckCircleOutlined className="status-icon valid" /> :
                                                    <CloseCircleOutlined className="status-icon invalid" />
                                                }
                                            </div>
                                            <p>IP: <strong>{selectedRecord.validation.ip.currentIp}</strong></p>
                                            {selectedRecord.validation.ip.wifiName && <p>Wifi: <strong>{selectedRecord.validation.ip.wifiName}</strong></p>}
                                        </div>
                                    </div>
                                </Card>
                            </Col>
                        </Row>
                    </div>
                )}
            </Modal>

            {/* Export Modal */}
            <Modal
                title={<span className="modal-title">Xuất báo cáo chấm công</span>}
                open={exportModalOpen}
                onCancel={() => setExportModalOpen(false)}
                onOk={handleExport}
                okText="Xuất báo cáo"
                cancelText="Hủy"
                width={600}
                className="export-modal"
            >
                <div className="export-options">
                    <div className="export-option">
                        <label>Chọn tháng:</label>
                        <DatePicker
                            picker="month"
                            placeholder="Chọn tháng"
                            value={exportMonth}
                            onChange={setExportMonth}
                            size="large"
                            style={{ width: '100%' }}
                            format="MM/YYYY"
                        />
                        <p className="option-hint">Để trống để xuất tất cả</p>
                    </div>

                    <div className="export-option">
                        <label>Phòng ban:</label>
                        <Select
                            value={exportDepartment}
                            onChange={setExportDepartment}
                            size="large"
                            style={{ width: '100%' }}
                        >
                            <Select.Option value="all">Tất cả phòng ban</Select.Option>
                            <Select.Option value="product">Thiết kế sản phẩm</Select.Option>
                            <Select.Option value="hr">Nhân sự</Select.Option>
                            <Select.Option value="support">Hỗ trợ kỹ thuật</Select.Option>
                        </Select>
                    </div>

                    <div className="export-option">
                        <label>Định dạng:</label>
                        <Select
                            value={exportFormat}
                            onChange={setExportFormat}
                            size="large"
                            style={{ width: '100%' }}
                        >
                            <Select.Option value="excel">Excel (.xlsx)</Select.Option>
                            <Select.Option value="csv">CSV (.csv)</Select.Option>
                        </Select>
                    </div>

                    <div className="export-summary">
                        <p><strong>Thông tin xuất:</strong></p>
                        <ul>
                            <li>Tháng: {exportMonth ? exportMonth.format('MM/YYYY') : 'Tất cả'}</li>
                            <li>Phòng ban: {exportDepartment === 'all' ? 'Tất cả' : exportDepartment}</li>
                            <li>Định dạng: {exportFormat.toUpperCase()}</li>
                        </ul>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
