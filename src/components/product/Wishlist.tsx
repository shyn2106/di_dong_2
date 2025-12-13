import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Image } from 'react-native';
// Giả định dùng lucide-react-native
import { X, Heart } from 'lucide-react-native'; 

// Import types
import { Phone } from '../../data/dummyData'; 

// Giả định bạn có một component xử lý Image Fallback/Loading tương đương
const ImageWithFallback = Image; 

interface WishlistProps {
    phones: Phone[];
    onClose: () => void;
    onPhoneClick: (phone: Phone) => void;
    onToggleWishlist: (phoneId: string) => void;
}

const { width } = Dimensions.get('window');
const DRAWER_WIDTH = width * 0.85; // Tương đương max-w-md (khoảng 85% chiều rộng màn hình)

export function Wishlist({ phones, onClose, onPhoneClick, onToggleWishlist }: WishlistProps) {
    return (
        <>
            {/* Backdrop */}
            <TouchableOpacity
                style={styles.backdrop}
                onPress={onClose}
                activeOpacity={1} // Ngăn chặn hiệu ứng mờ khi chạm
            />

            {/* Drawer */}
            <View style={styles.drawer}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerText}>Yêu thích ({phones.length})</Text>
                    <TouchableOpacity
                        onPress={onClose}
                        style={styles.closeButton}
                    >
                        <X size={24} color="#333" />
                    </TouchableOpacity>
                </View>

                {/* Items */}
                <ScrollView style={styles.itemsScrollView} contentContainerStyle={styles.itemsContentContainer}>
                    {phones.length === 0 ? (
                        <View style={styles.emptyList}>
                            <Heart size={64} color="#d1d5db" style={styles.emptyIcon} />
                            <Text style={styles.emptyText}>Chưa có sản phẩm yêu thích</Text>
                        </View>
                    ) : (
                        <View style={styles.itemsList}>
                            {phones.map((phone) => (
                                <View key={phone.id} style={styles.listItemContainer}>
                                    
                                    {/* Product Details (Clickable Area) */}
                                    <TouchableOpacity
                                        onPress={() => {
                                            onClose();
                                            onPhoneClick(phone);
                                        }}
                                        style={styles.productDetailsButton}
                                    >
                                        <View style={styles.productRow}>
                                            {/* Image */}
                                            <View style={styles.imageWrapper}>
                                                <ImageWithFallback
                                                    source={{ uri: phone.image }}
                                                    style={styles.productImage}
                                                    resizeMode="cover"
                                                />
                                            </View>

                                            {/* Info */}
                                            <View style={styles.productInfo}>
                                                <Text style={styles.brandText}>{phone.brand}</Text>
                                                <Text style={styles.productName} numberOfLines={2}>{phone.name}</Text>
                                                <View style={styles.specTags}>
                                                    <Text style={styles.specTag}>{phone.specs.storage}</Text>
                                                    <Text style={styles.specTag}>{phone.specs.ram}</Text>
                                                </View>
                                                <Text style={styles.productPrice}>${phone.price}</Text>
                                            </View>
                                        </View>
                                    </TouchableOpacity>

                                    {/* Remove from Wishlist Button */}
                                    <View style={styles.removeButtonWrapper}>
                                        <TouchableOpacity
                                            onPress={() => onToggleWishlist(phone.id)}
                                            style={styles.removeButton}
                                        >
                                            {/* Lấp đầy màu đỏ vì nó luôn nằm trong Wishlist */}
                                            <Heart size={20} color="#ef4444" fill="#ef4444" /> 
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}
                </ScrollView>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    // --- Backdrop ---
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // bg-black/50
        zIndex: 40,
    },

    // --- Drawer ---
    drawer: {
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        width: DRAWER_WIDTH, // max-w-md w-full
        backgroundColor: 'white',
        zIndex: 50,
        flexDirection: 'column',
        shadowColor: '#000',
        shadowOffset: { width: -2, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 10,
    },

    // --- Header ---
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16, // p-4
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb', // border-gray-200
    },
    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    closeButton: {
        padding: 8, // p-2
        borderRadius: 9999, // rounded-full
    },

    // --- Items List ---
    itemsScrollView: {
        flex: 1,
    },
    itemsContentContainer: {
        flexGrow: 1, // Đảm bảo nội dung có thể căn giữa khi trống
        padding: 16, // p-4
    },
    emptyList: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 200, // Cần chiều cao cố định để căn giữa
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
    
    // --- List Item ---
    listItemContainer: {
        backgroundColor: '#f9fafb', // bg-gray-50
        borderRadius: 12, // rounded-xl
        overflow: 'hidden',
        // hover:shadow-md transition-shadow không mô phỏng được dễ dàng
    },
    productDetailsButton: {
        width: '100%',
    },
    productRow: {
        flexDirection: 'row',
        gap: 12, // gap-3
        padding: 12, // p-3
    },
    imageWrapper: {
        width: 96, // w-24
        height: 96, // h-24
        borderRadius: 8, // rounded-lg
        overflow: 'hidden',
        backgroundColor: 'white', // bg-white
        flexShrink: 0,
    },
    productImage: {
        width: '100%',
        height: '100%',
    },
    productInfo: {
        flex: 1,
        textAlign: 'left', // text-left
        minWidth: 0,
    },
    brandText: {
        fontSize: 12, // text-xs
        color: '#6b7280', // text-gray-500
        marginBottom: 4, // mb-1
    },
    productName: {
        fontSize: 14, // text-sm
        fontWeight: 'bold',
        marginBottom: 8, // mb-2
        // truncate (Sử dụng numberOfLines={2} thay thế)
    },
    specTags: {
        flexDirection: 'row',
        gap: 8, // gap-2
        marginBottom: 8, // mb-2
    },
    specTag: {
        fontSize: 12, // text-xs
        backgroundColor: '#e5e7eb', // bg-gray-200
        paddingHorizontal: 8, // px-2
        paddingVertical: 4, // py-1
        borderRadius: 4, // rounded
        color: '#374151',
    },
    productPrice: {
        fontSize: 14, // text-sm
        color: '#2563eb', // text-blue-600
        fontWeight: 'bold',
    },

    // --- Remove Button ---
    removeButtonWrapper: {
        paddingHorizontal: 12, // px-3
        paddingBottom: 12, // pb-3
        alignItems: 'flex-end', // justify-end
    },
    removeButton: {
        padding: 8, // p-2
        borderRadius: 9999, // rounded-full
    },
});