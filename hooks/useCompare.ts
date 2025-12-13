// hooks/useCompare.ts
// Hook giả để tránh lỗi import trong khi tập trung vào Trang Chủ
import { useState, useMemo } from 'react';
import { Phone } from '../src/types/types';

export const useCompare = (allPhones: Phone[]) => {
    // Luôn trả về mảng rỗng và hàm giả để code chạy
    const [compareList, setCompareList] = useState<string[]>([]);

    const handleToggleCompare = (phoneId: string) => {
        // console.log(`So sánh sản phẩm ID: ${phoneId}`); 
        // Logic sẽ được thêm sau
    };

    return { 
        compareList, 
        handleToggleCompare, 
    };
};