import React, { useMemo } from "react";
import { Dropdown, Menu } from "antd";
import {
  UserOutlined,
  LockOutlined,
  AppstoreOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import CustomSearchBox from "../searchBox";
import "./style.css";
import { HeaderProps } from "../../types";
import CustomNotifButton from "../customNotifButton";
import { useNavigate } from "react-router-dom";

export default function Header({
  user,
  onSearch,
  onNotificationClick,
  onProfileClick,
  notificationCount = 1,
  className,
}: HeaderProps) {
  const initials = useMemo(() => {
    if (!user?.name) return "A";
    const parts = user.name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }, [user]);

  const hasUnread = Boolean(notificationCount && notificationCount > 0);

  const navigate = useNavigate();

  const userMenu = (
    <Menu>
      <Menu.Item
        key="profile"
        icon={<UserOutlined />}
        onClick={() => navigate("/profile")}>
        Chi tiết tài khoản
      </Menu.Item>
      <Menu.Item key="password" icon={<LockOutlined />}>
        Đổi mật khẩu
      </Menu.Item>
      <Menu.Item key="module" icon={<AppstoreOutlined />}>
        Đổi Module
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="logout" icon={<LogoutOutlined />} danger>
        Đăng xuất
      </Menu.Item>
    </Menu>
  );

  return (
    <header
      className={["ft-header", className].filter(Boolean).join(" ")}
      role="banner">
      <div className="ft-header__left">
        <div className="ft-header__logo" aria-hidden>
          <svg
            width="36"
            height="36"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden>
            <rect width="48" height="48" rx="10" fill="#027CFF" />
            <path d="M14 26h8v8h-8zM26 14h8v8h-8z" fill="#fff" opacity="0.95" />
          </svg>
        </div>
        <div className="ft-header__brand">
          <div className="ft-header__brand-title">
            {user?.name ?? "Admin"} Skytech
          </div>
          <div className="ft-header__brand-sub">Quản lý nội bộ</div>
        </div>
      </div>

      <div className="ft-header__center" role="search" aria-label="Search">
        <CustomSearchBox
          placeholder="Tìm kiếm chức năng..."
          onSearch={(v) => onSearch?.(v)}
          className="ft-searchbox"
        />
      </div>

      <div className="ft-header__right">
        <CustomNotifButton
          notificationCount={notificationCount}
          onClick={() => {
            console.log("Notification button clicked");
          }}
        />

        <div className="ft-header__divider" aria-hidden="true" />

        <Dropdown
          overlay={userMenu}
          trigger={["click"]}
          placement="bottomRight">
          <div
            className="ft-user"
            role="button"
            tabIndex={0}
            aria-haspopup="true"
            aria-label={`${user?.name ?? "User"} profile`}>
            <div className="ft-avatar" aria-hidden>
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={`${user.name} avatar`}
                  draggable={false}
                />
              ) : (
                <span className="ft-avatar__initials">{initials}</span>
              )}
            </div>

            <div className="ft-user__meta">
              <div className="ft-user__name">{user?.name ?? "Admin"}</div>
              <div className="ft-user__role">{user?.role ?? "Admin"}</div>
            </div>
          </div>
        </Dropdown>
      </div>
    </header>
  );
}
