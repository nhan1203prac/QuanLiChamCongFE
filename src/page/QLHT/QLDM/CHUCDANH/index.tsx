import { useEffect, useState } from "react";
import { message } from "antd";
import TitleAction from "./Components/TitleAction";
import TitleSearchBar from "./Components/TitleSearchbar";
import TitleTable from "./Components/TitleTable";
import CreateEditModal from "./Components/CreateEditMode";
import { SearchFilter, TitleItem } from "./types";
import { DEMO_DATA } from "./DemoData";

export default function TitlePage() {
    const [loading, setLoading] = useState(false);
    const [originalData, setOriginalData] = useState<TitleItem[]>([]); 
    const [displayData, setDisplayData] = useState<TitleItem[]>([]); 
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<TitleItem | null>(null); 

    const [filters, setFilters] = useState<SearchFilter>({
        keyword: "",
        status: "ALL",
    });

  
    const applyFilters = (dataToFilter: TitleItem[], currentFilters: SearchFilter) => {
        return dataToFilter.filter(item => {
            const matchKeyword =
                item.nameVi.toLowerCase().includes(currentFilters.keyword.toLowerCase()) ||
                item.nameEn.toLowerCase().includes(currentFilters.keyword.toLowerCase()) ||
                item.code.toLowerCase().includes(currentFilters.keyword.toLowerCase());

            const matchStatus =
                currentFilters.status === "ALL" ||
                (currentFilters.status === "ACTIVE" && item.active) ||
                (currentFilters.status === "INACTIVE" && !item.active);

            return matchKeyword && matchStatus;
        });
    };

    
    useEffect(() => {
        setLoading(true);
        // setTimeout(() => {
            setOriginalData(DEMO_DATA);
            setDisplayData(DEMO_DATA);
            setLoading(false);
        // }, 500);
    }, []);


    const handleSearch = () => {
        setLoading(true);
        // setTimeout(() => {
            const result = applyFilters(originalData, filters);
            setDisplayData(result);
            setLoading(false);
        // }, 200);
    };

    
    const handleReset = () => {
        const initialFilters:SearchFilter = { keyword: "", status: "ALL" };
        setFilters(initialFilters);
        
        const result = applyFilters(originalData, initialFilters); 
        setDisplayData(result);
    };


    const handleAdd = (values: Omit<TitleItem, 'id' | 'active'>) => {
        const newId = (Math.max(...originalData.map(i => i.id)) || 0) + 1;
        const finalItem: TitleItem = { ...values, id: newId, active: true };

        const newOriginalData = [...originalData, finalItem];
        setOriginalData(newOriginalData);
        
    
        setDisplayData(applyFilters(newOriginalData, filters));
        message.success("Thêm mới chức danh thành công");
    };

    const handleUpdate = (updatedItem: TitleItem) => {
        const newOriginalData = originalData.map(item =>
            item.id === updatedItem.id ? updatedItem : item
        );
        setOriginalData(newOriginalData);
        
  
        setDisplayData(applyFilters(newOriginalData, filters));
      
    };
    

    const openCreateModal = () => {
        setEditingItem(null); 
        setIsModalOpen(true);
    };

    const openEditModal = (item: TitleItem) => {
        setEditingItem(item);
        setIsModalOpen(true);
    };


    const handleSaveModal = (values: Omit<TitleItem, 'id' | 'active'>) => {
        if (editingItem) {
             handleUpdate({ ...editingItem, ...values }); 
             message.success("Cập nhật chức danh thành công");
        } else {
            handleAdd(values);
        }
    };

    return (
        <>
            <TitleSearchBar
                filters={filters}
                onChange={setFilters}
                onSearch={handleSearch}
                onReset={handleReset}
            />
            <TitleAction onAddClick={openCreateModal} />

            <div style={{ background: "#fff", padding: 20, borderRadius: 8 }}>
                <TitleTable 
                    data={displayData} 
                    loading={loading} 
                    onEdit={openEditModal} 
                    onDataChange={handleUpdate} 
                />
            </div>

            <CreateEditModal
                open={isModalOpen}
                initialData={editingItem}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveModal}
            />
        </>
    );
}