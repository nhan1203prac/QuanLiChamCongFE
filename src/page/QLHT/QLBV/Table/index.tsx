import "./style.css"
import React from "react";
import { useNavigate } from "react-router-dom";
import CustomSearchBox from "../../../../components/searchBox";
import CustomComboBox from "../../../../components/customComboBox";
import CustomTable from "../../../../components/customTable";
import CustomButton from "../../../../components/customButton";
import { FileAddOutlined, EditOutlined } from "@ant-design/icons";
import { mockArticles, Article } from "../data/mockData";
import { statusOptions, departmentOptions } from "../../../../utils/articleFilters";
import { getArticleColumns } from "../../../../utils/articleColumns";
import Pagination from "../../../../components/Pagination";

export default function ArticleContent({
    articles = mockArticles,
    filters: initialFilters,
    onFilterChange = () => { },
    onSearch = () => { },
    onAdd = () => { },
}: any) {
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = React.useState(1);
    const [searchText, setSearchText] = React.useState("");
    const [filters, setFilters] = React.useState({
        status: "all",
        department: "all",
        ...initialFilters
    });

    const handleViewArticle = (record: any) => {
        navigate(`/admin/view-article/${record.id}`);
    };

    const handleEditArticle = (record: any) => {
        console.log("Edit article:", record);
        navigate(`/admin/edit-article/${record.id}`);
    };

    const columns = getArticleColumns(handleEditArticle, handleViewArticle);

    const filteredData = React.useMemo(() => {
        return articles.filter((article: Article) => {
            const searchLower = searchText.toLowerCase();
            const matchSearch = !searchText ||
                article.title.toLowerCase().includes(searchLower) ||
                article.author.toLowerCase().includes(searchLower);

            const matchStatus = filters.status === "all" ||
                (filters.status === "published" && article.status === "Đã xuất bản") ||
                (filters.status === "pending" && article.status === "Chờ duyệt") ||
                (filters.status === "draft" && article.status === "Nháp");

            const matchDepartment = filters.department === "all" ||
                (filters.department === "product" && article.department === "Thiết kế sản phẩm") ||
                (filters.department === "hr" && article.department === "Nhân sự") ||
                (filters.department === "support" && article.department === "Hỗ trợ kỹ thuật");

            return matchSearch && matchStatus && matchDepartment;
        });
    }, [articles, searchText, filters]);

    // Pagination logic moved to CustomTable


    const handleFilterChange = (key: string, value: string) => {
        setFilters((prev: any) => ({ ...prev, [key]: value }));
        setCurrentPage(1);
        onFilterChange(key, value);
    };

    const handleSearch = (value: string) => {
        setSearchText(value);
        setCurrentPage(1);
        onSearch(value);
    };

    return (
        <div className="flex flex-col gap-6 w-full">
            <div className="head-content">
                <div>
                    <h2 className="text-2xl font-semibold text-gray-800">
                        Quản lý bài viết
                    </h2>

                </div>
                <div>
                    <button
                        onClick={() => navigate("/admin/create-article")}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "8px 16px",
                            backgroundColor: "#3b82f6",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontSize: "14px",
                            fontWeight: "500"
                        }}
                    >
                        <FileAddOutlined /> Tạo bài viết
                    </button>
                </div>
            </div>

            <div className="filter-box flex items-center justify-between gap-4 flex-wrap">

                <CustomSearchBox
                    placeholder="Tìm kiếm"
                    onSearch={handleSearch}
                />

                <CustomComboBox
                    placeholder="Trạng thái: Tất cả"
                    value={filters.status}
                    options={statusOptions}
                    onChange={(value: string) => handleFilterChange("status", value)}
                />

                <CustomComboBox
                    placeholder="Phòng ban: Tất cả"
                    value={filters.department}
                    options={departmentOptions}
                    onChange={(value: string) => handleFilterChange("department", value)}
                />

            </div>

            <CustomTable<Article>
                columns={columns}
                data={filteredData}
                pagination={{
                    current: currentPage,
                    pageSize: 10,
                    total: filteredData.length,
                    onChange: (page: number) => setCurrentPage(page)
                }}
            />

        </div>
    );
}
