import React from "react";
import { Breadcrumb } from "antd";
import { Link, useLocation } from "react-router-dom";
import { HomeOutlined } from "@ant-design/icons";

interface BreadcrumbItem {
  path: string;
  title: string;
}

const breadcrumbNameMap: Record<string, string> = {
  "/admin": "Trang chủ",
  "/admin/employee-infor": "Thông tin nhân viên",
  "/admin/article-management": "Quản lý bài viết",
  "/admin/qlbv": "Quản lý bài viết",
  "/admin/qlcc": "Quản lý chấm công",
  "/admin/account-management": "Quản lý tài khoản",
  "/admin/qltk": "Quản lý tài khoản",
  "/admin/department-management": "Quản lý phòng ban",
  "/admin/qlpb": "Quản lý phòng ban",
  "/admin/setting": "Cài đặt",
  "/admin/view-article": "Xem bài viết",
  "/admin/edit-article": "Chỉnh sửa bài viết",
  "/admin/create-article": "Tạo bài viết",
  "/admin/category-management": "Quản lý danh mục",
  "/admin/category-management/issuer-agency": "Cơ quan phát hành",
  "/admin/category-management/signer": "Người ký",
  "/admin/category-management/title": "Chức danh",
  "/admin/category-management/location": "Địa bàn",
  "/admin/category-management/industry": "Ngành",
};

const CustomBreadcrumb: React.FC = () => {
  const location = useLocation();
  const pathSnippets = location.pathname.split("/").filter((i) => i);

  const breadcrumbItems: BreadcrumbItem[] = pathSnippets.map((_, index) => {
    const url = `/${pathSnippets.slice(0, index + 1).join("/")}`;
    return {
      path: url,
      title: breadcrumbNameMap[url] || pathSnippets[index],
    };
  });

  return (
    <Breadcrumb
      style={{
        padding: "12px 0",
        marginBottom: "16px",
      }}>
      <Breadcrumb.Item>
        <Link to="/admin">
          <HomeOutlined style={{ marginRight: "4px" }} />
          Trang chủ
        </Link>
      </Breadcrumb.Item>
      {breadcrumbItems.slice(1).map((item, index) => {
        const isLast = index === breadcrumbItems.length - 2;
        return (
          <Breadcrumb.Item key={item.path}>
            {isLast ? (
              <span style={{ color: "#1890ff", fontWeight: 500 }}>
                {item.title}
              </span>
            ) : (
              <Link to={item.path}>{item.title}</Link>
            )}
          </Breadcrumb.Item>
        );
      })}
    </Breadcrumb>
  );
};

export default CustomBreadcrumb;
