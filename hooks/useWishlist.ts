// hooks/useWishlist.ts
import { useState, useMemo } from 'react';
import { Phone } from '../src/types/types';

// Hook này chỉ cần lưu trữ các ID của sản phẩm được yêu thích
export const useWishlist = (allPhones: Phone[]) => {
    // Lưu trữ danh sách ID các điện thoại được yêu thích
    const [wishlist, setWishlist] = useState<string[]>([]); // Ví dụ: ['1', '3', '6']

    const handleToggleWishlist = (phoneId: string) => {
        setWishlist(prevWishlist => {
            if (prevWishlist.includes(phoneId)) {
                // Xóa khỏi danh sách
                return prevWishlist.filter(id => id !== phoneId);
            } else {
                // Thêm vào danh sách
                return [...prevWishlist, phoneId];
            }
        });
    };

    // Tính tổng số lượng sản phẩm yêu thích (dùng cho icon yêu thích trên header)
    const wishlistCount = useMemo(() => wishlist.length, [wishlist]);
    
    // Lấy ra danh sách các Phone object đầy đủ (nếu cần)
    const wishlistPhones = useMemo(() => allPhones.filter(phone => wishlist.includes(phone.id)), [allPhones, wishlist]);

    return { 
        wishlist, 
        handleToggleWishlist, 
        wishlistCount,
        wishlistPhones
    };
};

// *** Ghi chú: Bạn cũng cần tạo useCompare.ts tương tự ***