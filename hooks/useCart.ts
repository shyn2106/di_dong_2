// hooks/useCart.ts
import { useState, useEffect, useMemo } from 'react';
import { CartItem, Phone } from '../src/types/types'; // Đảm bảo đường dẫn đúng

export const useCart = () => {
    // Khởi tạo state giỏ hàng, đọc từ Local Storage (hoặc AsyncStorage trong RN)
    // Lưu ý: Trong React Native, bạn sẽ dùng AsyncStorage thay vì localStorage.
    const [cart, setCart] = useState<CartItem[]>([]);

    // Hàm thêm sản phẩm vào giỏ
    const handleAddToCart = (phone: Phone, selectedColor: string = phone.colors[0]) => {
        setCart(prevCart => {
            const existingItemIndex = prevCart.findIndex(item => 
                item.phone.id === phone.id && item.selectedColor === selectedColor
            );

            if (existingItemIndex > -1) {
                const newCart = [...prevCart];
                newCart[existingItemIndex].quantity += 1;
                // Thêm toast thông báo ở đây nếu cần (ví dụ: toast.success('Đã thêm vào giỏ!'))
                return newCart;
            } else {
                // Thêm toast thông báo ở đây nếu cần
                return [...prevCart, { phone, quantity: 1, selectedColor }];
            }
        });
    };

    // Hàm xóa sản phẩm khỏi giỏ
    const handleRemoveFromCart = (phoneId: string, color: string) => {
        setCart(prevCart => 
            prevCart.filter(item => !(item.phone.id === phoneId && item.selectedColor === color))
        );
    };

    // Hàm cập nhật số lượng
    const handleUpdateQuantity = (phoneId: string, color: string, newQuantity: number) => {
        if (newQuantity <= 0) {
            handleRemoveFromCart(phoneId, color);
            return;
        }
        setCart(prevCart => prevCart.map(item => 
            (item.phone.id === phoneId && item.selectedColor === color) 
            ? { ...item, quantity: newQuantity } 
            : item
        ));
    };
    
    // Tính tổng số lượng sản phẩm trong giỏ (dùng cho icon giỏ hàng trên header)
    const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

    return { 
        cart, 
        handleAddToCart, 
        handleRemoveFromCart, 
        handleUpdateQuantity, 
        cartCount
    };
};