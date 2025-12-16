import React from "react";
import { useNavigate } from "react-router-dom";
import {
    TeamOutlined,
    SolutionOutlined,
    ScheduleOutlined,
    ProjectOutlined,
    AppstoreOutlined,
    SettingOutlined,
    BarChartOutlined,
    CloudServerOutlined,
    ShopOutlined,
    SecurityScanOutlined,
    SafetyCertificateOutlined,
    DollarOutlined,
    UnorderedListOutlined
} from "@ant-design/icons";
import Header from "../../components/header";
import "./style.css";

const modulesSample = [
    {
        icon: <AppstoreOutlined />,
        title: "Bảng điều khiển",
        description: "Tổng quan & Phân tích",
        color: "color-indigo",
        navigateTo: "/admin"
    },
    {
        icon: <UnorderedListOutlined />, 
        title: "Quản lý danh mục",
        description: "Cơ quan ban hành, Chức danh, Địa bàn...", 
        color: "color-blue",
        navigateTo: "/admin/category-management"
    },
    {
        icon: <TeamOutlined />,
        title: "Quản lý nhân sự",
        description: "Nhân viên & Tài khoản",
        color: "color-pink",
        navigateTo: "/admin/employee-infor"
    },
    {
        icon: <ShopOutlined />,
        title: "Phòng ban",
        description: "Quản lý phòng ban",
        color: "color-blue",
        navigateTo: "/admin/department-management"
    },
    {
        icon: <SafetyCertificateOutlined />,
        title: "Vai trò & Quyền hạn",
        description: "Kiểm soát truy cập",
        color: "color-orange",
        navigateTo: "/admin/account-management"
    },
    {
        icon: <ProjectOutlined />,
        title: "Quản lý công việc",
        description: "Công việc & Dự án",
        color: "color-teal",
        navigateTo: "/admin/article-management"
    },
    {
        icon: <ScheduleOutlined />,
        title: "Chấm công",
        description: "Theo dõi giờ làm",
        color: "color-green",
        navigateTo: "/admin/qlcc"
    },
    {
        icon: <DollarOutlined />,
        title: "Bảng lương",
        description: "Quản lý lương",
        color: "color-red",
        navigateTo: "/admin"
    },
    {
        icon: <CloudServerOutlined />,
        title: "Kho AI",
        description: "Lưu trữ & Hỗ trợ AI",
        color: "color-purple",
        navigateTo: "/admin"
    },
    {
        icon: <BarChartOutlined />,
        title: "Báo cáo",
        description: "Phân tích & Báo cáo",
        color: "color-purple",
        navigateTo: "/admin"
    },
    {
        icon: <SettingOutlined />,
        title: "Cài đặt",
        description: "Cấu hình hệ thống",
        color: "color-indigo",
        navigateTo: "/admin/setting"
    }
];

const HomePage: React.FC = () => {
    const navigate = useNavigate();

    const currentUser = {
        id: 1,
        name: "Admin Skytech",
        role: "Quản lý nội bộ"
    };

    return (
        <div className="home-layout">
            <Header
                user={currentUser}
                onSearch={(value) => console.log("Search:", value)}
                onNotificationClick={() => console.log("Notification clicked")}
                onProfileClick={() => console.log("Profile clicked")}
            />
            <div className="home-container">
                <div className="section-header">
                    <h3>Các Module Chính</h3>
                    <p>Truy cập nhanh các tính năng thường dùng</p>
                </div>

                {/* Modules Grid */}
                <div className="home-modules">
                    <div className="module-grid">
                        {modulesSample.map((module, index) => (
                            <div
                                key={index}
                                className={`module-card ${module.color}`}
                                onClick={() => navigate(module.navigateTo)}
                            >
                                <div className="module-icon-wrapper">
                                    {module.icon}
                                </div>
                                <h3 className="module-title">{module.title}</h3>
                                <p className="module-desc">{module.description}</p>
                                <div className="card-shine"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
