const mockDepartments = [
  {
    id: 1,
    department: "Ban lãnh đạo",
    roles: [
      { id: 1, name: "Tổng Giám đốc (CEO)" },
      { id: 2, name: "Giám đốc điều hành (COO)" },
      { id: 3, name: "Giám đốc tài chính (CFO)" },
      { id: 4, name: "Giám đốc công nghệ (CTO)" },
      { id: 5, name: "Giám đốc marketing (CMO)" },
      { id: 6, name: "Giám đốc nhân sự (CHRO)" },
    ],
  },
  {
    id: 2,
    department: "Phòng Nhân sự (HR)",
    roles: [
      { id: 1, name: "Trưởng phòng nhân sự" },
      { id: 2, name: "Chuyên viên tuyển dụng" },
      { id: 3, name: "Chuyên viên đào tạo" },
      { id: 4, name: "Chuyên viên C&B (Lương thưởng phúc lợi)" },
      { id: 5, name: "Chuyên viên quan hệ lao động" },
      { id: 6, name: "Nhân viên hành chính nhân sự" },
    ],
  },
  {
    id: 3,
    department: "Phòng Hành chính",
    roles: [
      { id: 1, name: "Trưởng phòng hành chính" },
      { id: 2, name: "Nhân viên hành chính" },
      { id: 3, name: "Lễ tân" },
      { id: 4, name: "Thư ký" },
      { id: 5, name: "Nhân viên quản trị văn phòng" },
    ],
  },
  {
    id: 4,
    department: "Phòng Kế toán",
    roles: [
      { id: 1, name: "Kế toán trưởng" },
      { id: 2, name: "Kế toán tổng hợp" },
      { id: 3, name: "Kế toán công nợ" },
      { id: 4, name: "Kế toán thuế" },
      { id: 5, name: "Kế toán kho" },
      { id: 6, name: "Trợ lý kế toán" },
    ],
  },
  {
    id: 5,
    department: "Phòng Tài chính",
    roles: [
      { id: 1, name: "Trưởng phòng tài chính" },
      { id: 2, name: "Chuyên viên tài chính" },
      { id: 3, name: "Chuyên viên phân tích tài chính" },
      { id: 4, name: "Nhân viên ngân quỹ" },
      { id: 5, name: "Kiểm soát nội bộ" },
    ],
  },
  {
    id: 6,
    department: "Phòng Công nghệ thông tin (IT)",
    roles: [
      { id: 1, name: "Trưởng phòng IT" },
      { id: 2, name: "Kỹ sư hệ thống" },
      { id: 3, name: "Quản trị mạng" },
      { id: 4, name: "Nhân viên IT Support" },
      { id: 5, name: "Kỹ sư an ninh mạng" },
      { id: 6, name: "Helpdesk" },
    ],
  },
  {
    id: 7,
    department: "Phòng Phát triển phần mềm",
    roles: [
      { id: 1, name: "Trưởng nhóm kỹ thuật" },
      { id: 2, name: "Kiến trúc sư giải pháp (Solution Architect)" },
      { id: 3, name: "Lập trình viên Frontend" },
      { id: 4, name: "Lập trình viên Backend" },
      { id: 5, name: "Lập trình viên Fullstack" },
      { id: 6, name: "Lập trình viên Mobile" },
      { id: 7, name: "QA/QC Tester" },
      { id: 8, name: "Tester tự động (Automation)" },
      { id: 9, name: "Kỹ sư DevOps" },
    ],
  },
  {
    id: 8,
    department: "Phòng Sản phẩm (Product)",
    roles: [
      { id: 1, name: "Quản lý sản phẩm (Product Manager)" },
      { id: 2, name: "Chủ sản phẩm (Product Owner)" },
      { id: 3, name: "Chuyên viên phân tích nghiệp vụ (BA)" },
      { id: 4, name: "Scrum Master" },
      { id: 5, name: "UX/UI Designer" },
      { id: 6, name: "Nghiên cứu trải nghiệm người dùng (User Researcher)" },
    ],
  },
  {
    id: 9,
    department: "Phòng Kinh doanh (Sales)",
    roles: [
      { id: 1, name: "Trưởng phòng kinh doanh" },
      { id: 2, name: "Nhân viên kinh doanh" },
      { id: 3, name: "Chuyên viên phát triển thị trường" },
      { id: 4, name: "Account Manager" },
      { id: 5, name: "Telesales" },
      { id: 6, name: "Chăm sóc khách hàng (CRM)" },
    ],
  },
  {
    id: 10,
    department: "Phòng Marketing",
    roles: [
      { id: 1, name: "Trưởng phòng Marketing" },
      { id: 2, name: "Chuyên viên Digital Marketing" },
      { id: 3, name: "Chuyên viên Content" },
      { id: 4, name: "Chuyên viên SEO" },
      { id: 5, name: "Nhân viên Social Media" },
      { id: 6, name: "Thiết kế đồ họa (Designer)" },
      { id: 7, name: "Quản lý thương hiệu (Brand Manager)" },
    ],
  },
  {
    id: 11,
    department: "Phòng Chăm sóc khách hàng (CSKH)",
    roles: [
      { id: 1, name: "Trưởng bộ phận CSKH" },
      { id: 2, name: "Nhân viên CSKH" },
      { id: 3, name: "Nhân viên hỗ trợ kỹ thuật" },
      { id: 4, name: "Tổng đài viên" },
      { id: 5, name: "Chuyên viên trải nghiệm khách hàng" },
    ],
  },
  {
    id: 12,
    department: "Phòng Vận hành (Operations)",
    roles: [
      { id: 1, name: "Trưởng phòng vận hành" },
      { id: 2, name: "Nhân viên vận hành" },
      { id: 3, name: "Chuyên viên quy trình" },
      { id: 4, name: "Nhân viên kiểm soát chất lượng" },
    ],
  },
  {
    id: 13,
    department: "Kho & Logistics",
    roles: [
      { id: 1, name: "Trưởng bộ phận kho" },
      { id: 2, name: "Thủ kho" },
      { id: 3, name: "Nhân viên kho" },
      { id: 4, name: "Nhân viên giao nhận" },
      { id: 5, name: "Kiểm kê hàng hóa" },
      { id: 6, name: "Điều phối vận chuyển" },
    ],
  },
  {
    id: 14,
    department: "Phòng Sản xuất",
    roles: [
      { id: 1, name: "Quản lý sản xuất" },
      { id: 2, name: "Tổ trưởng sản xuất" },
      { id: 3, name: "Công nhân vận hành máy" },
      { id: 4, name: "Nhân viên kiểm tra chất lượng (QC)" },
    ],
  },
  {
    id: 15,
    department: "Phòng Pháp chế",
    roles: [
      { id: 1, name: "Trưởng phòng pháp chế" },
      { id: 2, name: "Chuyên viên pháp lý" },
      { id: 3, name: "Chuyên viên tuân thủ" },
      { id: 4, name: "Nhân viên soạn thảo hợp đồng" },
    ],
  },
  {
    id: 16,
    department: "Phòng R&D (Nghiên cứu & Phát triển)",
    roles: [
      { id: 1, name: "Trưởng phòng R&D" },
      { id: 2, name: "Kỹ sư nghiên cứu" },
      { id: 3, name: "Chuyên viên nghiên cứu sản phẩm" },
      { id: 4, name: "Kỹ sư chế tạo mẫu" },
    ],
  },
  {
    id: 17,
    department: "Phòng Truyền thông (PR)",
    roles: [
      { id: 1, name: "Trưởng phòng truyền thông" },
      { id: 2, name: "Chuyên viên PR" },
      { id: 3, name: "Chuyên viên quan hệ báo chí" },
      { id: 4, name: "Nhân viên truyền thông nội bộ" },
    ],
  },
];

// avatar được lưu riêng
const currentUserData = {
  uid: "user-19521",
  fullName: "Đào Hữu Quân",
  email: "uvnb195@gmail.com",
  phone: "0399818565",
  departmentId: 7,
  positionId: 3,
  gender: 0,
  dateOfBirth: "2001-05-19T07:55:00",
  address: "123 Đường Tôn Đức Thắng, Quận Liên Chiểu, TP.Đà Nẵng",
  joiningDate: "2025-12-07T07:55:00",
};

export { mockDepartments, currentUserData };
