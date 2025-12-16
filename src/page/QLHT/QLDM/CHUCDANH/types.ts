

// Kiểu dữ liệu cho một mục Chức danh
export interface TitleItem {
    id: number;
    nameVi: string;
    nameEn: string;
    code: string;
    order: number;
    active: boolean;
}

// Kiểu dữ liệu cho bộ lọc tìm kiếm
export interface SearchFilter {
    keyword: string;
    status: 'ALL' | 'ACTIVE' | 'INACTIVE';
}

// Kiểu dữ liệu Props cho TitleSearchBar
export interface SearchBarProps {
    filters: SearchFilter;
    onChange: (filters: SearchFilter) => void;
    onSearch: () => void;
    onReset: () => void;
}