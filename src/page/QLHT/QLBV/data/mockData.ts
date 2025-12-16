export interface Article {
    id: number;
    title: string;
    author: string;
    department: string;
    status: string;
    publishDate: string;
}

export const mockArticles: Article[] = [
    {
        id: 1,
        title: "Lộ trình sản phẩm Q4 2024",
        author: "Nguyễn Văn A",
        department: "Thiết kế sản phẩm",
        status: "Đã xuất bản",
        publishDate: "2025-11-22",
    },
    {
        id: 2,
        title: "Quy trình đào tạo nhân viên mới",
        author: "Trần Thị B",
        department: "Nhân sự",
        status: "Chờ duyệt",
        publishDate: "2025-11-22",
    },
    {
        id: 3,
        title: "UI/UX Design System v2.0",
        author: "Lê Văn C",
        department: "Thiết kế sản phẩm",
        status: "Nháp",
        publishDate: "2025-11-22",
    },
    {
        id: 4,
        title: "Quy trình kiểm thử độc lập",
        author: "Nguyễn Văn A",
        department: "Hỗ trợ kỹ thuật",
        status: "Đã xuất bản",
        publishDate: "2025-11-22",
    },
    {
        id: 5,
        title: "Xử lý về bổ trợ Tier 1",
        author: "Trần Thị B",
        department: "Hỗ trợ kỹ thuật",
        status: "Đã xuất bản",
        publishDate: "2025-11-22",
    },
    {
        id: 6,
        title: "Hướng dẫn sử dụng hệ thống CRM",
        author: "Phạm Văn D",
        department: "Thiết kế sản phẩm",
        status: "Đã xuất bản",
        publishDate: "2025-11-21",
    },
    {
        id: 7,
        title: "Chính sách nghỉ phép 2025",
        author: "Hoàng Thị E",
        department: "Nhân sự",
        status: "Chờ duyệt",
        publishDate: "2025-11-21",
    },
    {
        id: 8,
        title: "Quy trình báo cáo lỗi phần mềm",
        author: "Võ Văn F",
        department: "Hỗ trợ kỹ thuật",
        status: "Nháp",
        publishDate: "2025-11-20",
    },
    {
        id: 9,
        title: "Chuẩn bị cho buổi họp quý IV",
        author: "Nguyễn Văn A",
        department: "Nhân sự",
        status: "Đã xuất bản",
        publishDate: "2025-11-20",
    },
    {
        id: 10,
        title: "Tối ưu hóa hiệu suất ứng dụng",
        author: "Trần Thị B",
        department: "Thiết kế sản phẩm",
        status: "Chờ duyệt",
        publishDate: "2025-11-19",
    },
    {
        id: 11,
        title: "Hướng dẫn backup dữ liệu",
        author: "Lê Văn C",
        department: "Hỗ trợ kỹ thuật",
        status: "Đã xuất bản",
        publishDate: "2025-11-19",
    },
    {
        id: 12,
        title: "Kế hoạch phát triển năm 2026",
        author: "Phạm Văn D",
        department: "Nhân sự",
        status: "Nháp",
        publishDate: "2025-11-18",
    },
    {
        id: 13,
        title: "Tiêu chuẩn code chung",
        author: "Hoàng Thị E",
        department: "Thiết kế sản phẩm",
        status: "Đã xuất bản",
        publishDate: "2025-11-18",
    },
    {
        id: 14,
        title: "Quy trình xử lý khiếu nại",
        author: "Võ Văn F",
        department: "Hỗ trợ kỹ thuật",
        status: "Chờ duyệt",
        publishDate: "2025-11-17",
    },
    {
        id: 15,
        title: "Hướng dẫn sử dụng Slack",
        author: "Nguyễn Văn A",
        department: "Nhân sự",
        status: "Đã xuất bản",
        publishDate: "2025-11-17",
    },
];

export interface ArticleDetail {
    id: number;
    reviewer: string;
    createdTime: string;
    updatedDate: string;
    updatedTime: string;
    contentTitle: string;
    contentBody: string;
    history: Array<{
        icon: string;
        text: string;
        time: string;
    }>;
    attachments: Array<{
        icon: string;
        name: string;
        size: string;
    }>;
}

export const mockArticleDetails: ArticleDetail[] = [
    {
        id: 1,
        reviewer: "Nguyễn Văn A",
        createdTime: "08:30",
        updatedDate: "21/11/2024",
        updatedTime: "10:15",
        contentTitle: "Tổng quan và Mục tiêu",
        contentBody: "Quý 4 năm 2024 là giai đoạn quan trọng để chúng ta hoàn thiện các tính năng cốt lõi của sản phẩm SkyTech CRM và chuẩn bị cho đợt ra mắt chính thức vào đầu năm 2025. Mục tiêu chính của quý này là tăng cường sự ổn định, cải thiện trải nghiệm người dùng và bổ sung các tính năng được yêu cầu từ khách hàng thử nghiệm.",
        history: [
            {
                icon: "👁️",
                text: "Lê Văn C đã gửi duyệt bài viết.",
                time: "22/11/2024 14:00"
            },
            {
                icon: "✏️",
                text: "Trần Thị B đã sửa nội dung.",
                time: "21/11/2024 10:15"
            },
            {
                icon: "📋",
                text: "Hệ thống tự động lưu nhập.",
                time: "20/11/2024 09:45"
            },
            {
                icon: "➕",
                text: "Lê Văn C đã tạo bài viết.",
                time: "20/11/2024 08:30"
            }
        ],
        attachments: [
            {
                icon: "📄",
                name: "product_brief_q4.pdf",
                size: "1.2 MB"
            },
            {
                icon: "📊",
                name: "technical_specs.docx",
                size: "850 KB"
            },
            {
                icon: "📈",
                name: "technical_specs.xls",
                size: "850 KB"
            }
        ]
    },
    {
        id: 2,
        reviewer: "Trần Thị B",
        createdTime: "09:00",
        updatedDate: "22/11/2024",
        updatedTime: "11:30",
        contentTitle: "Quy trình đào tạo",
        contentBody: "Chương trình đào tạo nhân viên mới được thiết kế để đảm bảo tất cả nhân viên mới có được kiến thức cơ bản về công ty, sản phẩm và quy trình làm việc. Thời gian đào tạo kéo dài từ 2-4 tuần tùy thuộc vào vị trí công việc.",
        history: [
            {
                icon: "👁️",
                text: "Nguyễn Văn A đã gửi duyệt bài viết.",
                time: "22/11/2024 14:00"
            },
            {
                icon: "✏️",
                text: "Trần Thị B đã sửa nội dung.",
                time: "21/11/2024 10:15"
            },
            {
                icon: "📋",
                text: "Hệ thống tự động lưu nhập.",
                time: "20/11/2024 09:45"
            },
            {
                icon: "➕",
                text: "Trần Thị B đã tạo bài viết.",
                time: "20/11/2024 08:30"
            }
        ],
        attachments: [
            {
                icon: "📄",
                name: "training_plan.pdf",
                size: "2.1 MB"
            },
            {
                icon: "📊",
                name: "training_materials.docx",
                size: "1.5 MB"
            }
        ]
    }
];
