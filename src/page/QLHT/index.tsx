import Header from "../../components/header";
import { SidebarMenuItem } from "../../types";
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import {
  BankOutlined,
  EditOutlined,
  IdcardOutlined,
  EnvironmentOutlined,
  ApartmentOutlined,
} from "@ant-design/icons";
import Sidebar from "../../components/sideBar";
import CustomBreadcrumb from "../../components/breadcrumb";
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import "./style.css"

const AdminPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const currentUser = {
        id: 1,
        name: "Admin",
        role: "Admin",
    }

    const categorySidebar: SidebarMenuItem[] = [
    {
      id: "category-issuer-agency",
      label: "Cơ quan ban hành",
      icon: <BankOutlined />,
      onClick: () => navigate("/admin/category-management/issuer-agency"),
    },
    {
      id: "category-signer",
      label: "Người ký",
      icon: <EditOutlined />,
      onClick: () => navigate("/admin/category-management/signer"),
    },
    {
      id: "category-title",
      label: "Chức danh",
      icon: <IdcardOutlined />,
      onClick: () => navigate("/admin/category-management/title"),
    },
    {
      id: "category-location",
      label: "Địa bàn",
      icon: <EnvironmentOutlined />,
      onClick: () => navigate("/admin/category-management/location"),
    },
    {
      id: "category-industry",
      label: "Ngành",
      icon: <ApartmentOutlined />,
      onClick: () => navigate("/admin/category-management/industry"),
    },
  ];
    const adminSidebar: SidebarMenuItem[] = [
        {
            id: "staff-infor",
            label: "Thông tin nhân viên",
            icon: <AccountCircleOutlinedIcon />,
            onClick: () => navigate("/admin/employee-infor"),
        },
        {
            id: "article-management",
            label: "Quản lý bài viết",
            icon: <ArticleOutlinedIcon />,
            onClick: () => navigate("/admin/article-management"),
        },
        {
            id: "attendance",
            label: "Chấm công",
            icon: <AssessmentOutlinedIcon />,
            onClick: () => navigate("/admin/attendance"),
        },
        {
            id: "events",
            label: "Giao việc",
            icon: <AssessmentOutlinedIcon />,
            onClick: () => navigate("/admin/events"),
        },
        {
            id: "qlcc",
            label: "Quản lý công việc",
            icon: <BusinessCenterOutlinedIcon />,
            onClick: () => navigate("/admin/qlcc"),
        },
        {
            id: "account-management",
            label: "Quản lý tài khoản",
            icon: <ManageAccountsOutlinedIcon />,
            onClick: () => navigate("/admin/account-management"),
        },
        {
            id: "department-management",
            label: "Quản lý phòng ban",
            icon: <AssessmentOutlinedIcon />,
            onClick: () => navigate("/admin/department-management"),
        },
        {
            id: "setting",
            label: "Cài đặt",
            icon: <SettingsOutlinedIcon />,
            onClick: () => navigate("/admin/setting"),
        }
    ];

    // Don't show breadcrumb on home page
    const showBreadcrumb = location.pathname !== '/admin';


    const sidebarItems = location.pathname.startsWith(
    "/admin/category-management"
  )
    ? categorySidebar
    : adminSidebar;
    return (
        <div className="admin-layout">
            <Header
                user={currentUser}
                onSearch={(value) => console.log("Search:", value)}
                onNotificationClick={() => console.log("Notification clicked")}
                onProfileClick={() => console.log("Profile clicked")}
            />
            <div className="layout-body">
                <Sidebar items={sidebarItems} />
                <div className="layout-content">
                    {showBreadcrumb && <CustomBreadcrumb />}
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AdminPage;
