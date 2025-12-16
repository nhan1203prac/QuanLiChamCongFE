import React, { useEffect, useState } from "react";
import Header from "../../components/header";
import { SidebarMenuItem } from "../../types";
import Sidebar from "../../components/sideBar";
import "./style.css";
import CustomBreadcrumb from "../../components/breadcrumb";
import { useNavigate, Outlet, useLocation } from "react-router-dom";

// Icons
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LockIcon from "@mui/icons-material/Lock";
import TuneIcon from "@mui/icons-material/Tune";
import SettingsIcon from "@mui/icons-material/Settings";
import { IdcardFilled } from "@ant-design/icons";

const Profile: React.FC = () => {
  const currentUser = {
    id: 1,
    name: "Admin",
    role: "Admin",
  };

  const sidebarItems: SidebarMenuItem[] = [
    {
      id: "details",
      label: "Chi tiết tài khoản",
      icon: <AccountCircleIcon />,
      onClick: () => navigate("/profile/details"),
    },
    {
      id: "change-password",
      label: "Thay đổi mật khẩu",
      icon: <LockIcon />,
      onClick: () => navigate("/profile/change-password"),
    },
    {
      id: "module-switch",
      label: "Xác thực Tài khoản",
      icon: <IdcardFilled />,
      onClick: () => navigate("/profile/KYC"),
    },
  ];

  const [activeId, setActiveId] = useState<string | undefined>(undefined);

  useEffect(() => {
    setActiveId(sidebarItems[0].id);
  }, []);

  const navigate = useNavigate();

  return (
    <div className="profile-layout">
      <Header
        user={currentUser}
        onSearch={(value) => console.log("Search:", value)}
        onNotificationClick={() => console.log("Notification clicked")}
        onProfileClick={() => console.log("Profile clicked")}
      />
      <div className="layout-body">
        <Sidebar
          activeId={activeId}
          onActiveChange={(value) => setActiveId(value)}
          items={sidebarItems}
        />
        <div className="layout-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Profile;
