import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';

// Giả định bạn có các icons tương đương từ thư viện RN (ví dụ: lucide-react-native)
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react-native'; 

// Import types
import { CartItem } from '../../../data/dummyData'; // Đảm bảo đường dẫn import này đúng

// Giả định bạn có một component xử lý Image Fallback/Loading tương đương
const ImageWithFallback = Image; 

// Lấy chiều rộng màn hình để tính toán chiều rộng drawer (max-w-md = 448px)
const SCREEN_WIDTH = Dimensions.get('window').width;
const DRAWER_WIDTH = Math.min(SCREEN_WIDTH, 448);

interface CartProps {
    items: CartItem[];
    onClose: () => void;
    // Lưu ý: Các hàm này nhận phoneId và color (string)
    onUpdateQuantity: (phoneId: string, color: string, quantity: number) => void;
    onRemove: (phoneId: string, color: string) => void;
    onCheckout: () => void;
}

export function Cart({ items, onClose, onUpdateQuantity, onRemove, onCheckout }: CartProps) {
    const total = items.reduce((sum, item) => sum + item.phone.price * item.quantity, 0);
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

    const handleCheckout = () => {
        onClose();
        onCheckout();
    };

    return (
        <>
            {/* Backdrop: Dùng View và style absolute fill */}
            <TouchableOpacity
                style={styles.backdrop}
                onPress={onClose}
                activeOpacity={1} // Ngăn chặn hiệu ứng mờ khi bấm
            />

            {/* Drawer */}
            <View style={styles.drawer}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerText}>Giỏ hàng ({totalQuantity})</Text>
                    <TouchableOpacity
                        onPress={onClose}
                        style={styles.closeButton}
                    >
                        {/* <X className="w-6 h-6" /> */}
                        <X size={24} color="#333" />
                    </TouchableOpacity>
                </View>

                {/* Items (Sử dụng ScrollView cho phần cuộn) */}
                <ScrollView contentContainerStyle={styles.itemsContainer}>
                    {items.length === 0 ? (
                        <View style={styles.emptyCart}>
                            {/* <ShoppingBag className="w-16 h-16 mb-4 text-gray-300" /> */}
                            <ShoppingBag size={64} color="#d1d5db" style={styles.emptyIcon} />
                            <Text style={styles.emptyText}>Giỏ hàng trống</Text>
                        </View>
                    ) : (
                        <View style={styles.itemsList}>
                            {items.map((item) => (
                                <View
                                    key={`${item.phone.id}-${item.selectedColor}`}
                                    style={styles.cartItem}
                                >
                                    {/* Image */}
                                    <View style={styles.imageWrapper}>
                                        <ImageWithFallback
                                            source={{ uri: item.phone.image }}
                                            style={styles.itemImage}
                                            resizeMode="cover"
                                        />
                                    </View>

                                    {/* Details & Quantity Control */}
                                    <View style={styles.itemDetails}>
                                        <Text style={styles.itemName} numberOfLines={1}>{item.phone.name}</Text>
                                        <Text style={styles.itemColor}>{item.selectedColor}</Text>
                                        <View style={styles.quantityControl}>
                                            <TouchableOpacity
                                                onPress={() => onUpdateQuantity(item.phone.id, item.selectedColor, item.quantity - 1)}
                                                style={styles.quantityButton}
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus size={16} color="#333" />
                                            </TouchableOpacity>
                                            <Text style={styles.quantityText}>{item.quantity}</Text>
                                            <TouchableOpacity
                                                onPress={() => onUpdateQuantity(item.phone.id, item.selectedColor, item.quantity + 1)}
                                                style={styles.quantityButton}
                                            >
                                                <Plus size={16} color="#333" />
                                            </TouchableOpacity>
                                        </View>
                                    </View>

                                    {/* Price & Remove Button */}
                                    <View style={styles.priceRemoveSection}>
                                        <TouchableOpacity
                                            onPress={() => onRemove(item.phone.id, item.selectedColor)}
                                            style={styles.removeButton}
                                        >
                                            <Trash2 size={16} color="#ef4444" />
                                        </TouchableOpacity>
                                        <Text style={styles.itemPrice}>${(item.phone.price * item.quantity).toFixed(2)}</Text>
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}
                </ScrollView>

                {/* Footer */}
                {items.length > 0 && (
                    <View style={styles.footer}>
                        <View style={styles.totalRow}>
                            <Text style={styles.totalLabel}>Tổng cộng</Text>
                            <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
                        </View>
                        <TouchableOpacity
                            onPress={handleCheckout}
                            style={styles.checkoutButton}
                        >
                            <Text style={styles.checkoutButtonText}>Thanh toán</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // bg-black/50
        zIndex: 40,
    },
    drawer: {
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        width: DRAWER_WIDTH, // max-w-md
        backgroundColor: 'white',
        zIndex: 50,
        flex: 1,
        shadowColor: '#000',
        shadowOffset: { width: -2, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 10,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16, // p-4
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb', // border-gray-200
    },
    headerText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    closeButton: {
        padding: 8, // p-2
        borderRadius: 9999, // rounded-full
        transitionProperty: 'background-color',
    },
    itemsContainer: {
        flexGrow: 1,
        padding: 16, // p-4
    },
    emptyCart: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        minHeight: 200, // Đảm bảo chiều cao tối thiểu khi trống
    },
    emptyIcon: {
        marginBottom: 16, // mb-4
    },
    emptyText: {
        color: '#6b7280', // text-gray-500
    },
    itemsList: {
        rowGap: 16, // space-y-4
    },
    cartItem: {
        backgroundColor: '#f9fafb', // bg-gray-50
        borderRadius: 12, // rounded-xl
        padding: 12, // p-3
        flexDirection: 'row',
        gap: 12, // gap-3
    },
    imageWrapper: {
        width: 80, // w-20
        height: 80, // h-20
        borderRadius: 8, // rounded-lg
        overflow: 'hidden',
        backgroundColor: 'white',
        flexShrink: 0,
    },
    itemImage: {
        width: '100%',
        height: '100%',
    },
    itemDetails: {
        flex: 1,
        minWidth: 0,
        justifyContent: 'space-between',
    },
    itemName: {
        fontSize: 14, // text-sm
        fontWeight: '600',
        marginBottom: 4, // mb-1
    },
    itemColor: {
        fontSize: 12, // text-xs
        color: '#6b7280', // text-gray-500
        marginBottom: 8, // mb-2
    },
    quantityControl: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8, // gap-2
    },
    quantityButton: {
        padding: 4, // p-1
        borderRadius: 4, // rounded
        borderWidth: 1,
        borderColor: '#e5e7eb',
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantityText: {
        fontSize: 14, // text-sm
        minWidth: 32, // min-w-[2rem]
        textAlign: 'center',
        fontWeight: '500',
    },
    priceRemoveSection: {
        flexDirection: 'column',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    removeButton: {
        padding: 4, // p-1
        borderRadius: 4, // rounded
    },
    itemPrice: {
        fontSize: 14, // text-sm
        color: '#2563eb', // text-blue-600
        fontWeight: '600',
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb', // border-gray-200
        padding: 16, // p-4
        rowGap: 16, // space-y-4
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    totalLabel: {
        fontSize: 16,
        color: '#4b5563', // text-gray-600
    },
    totalValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2563eb', // text-blue-600
    },
    checkoutButton: {
        width: '100%',
        backgroundColor: '#2563eb', // bg-blue-600
        paddingVertical: 16, // py-4
        borderRadius: 12, // rounded-xl
        alignItems: 'center',
    },
    checkoutButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});