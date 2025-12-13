import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

// BƯỚC QUAN TRỌNG: Import type Phone từ nguồn chính xác
// ⚠️ ĐẢM BẢO đường dẫn này đúng. Tôi đang giả định là '../../data/dummyData'
import { Phone } from '../../data/dummyData'; 

// Giả định dùng Image cho React Native
const ImageWithFallback = Image; 

// Interface Props ĐÃ CẬP NHẬT
interface PhoneCardProps {
    phone: Phone;
    onClick: () => void;
    onToggleWishlist: () => void;
    onToggleCompare: () => void;
    isInWishlist: boolean;
    isInCompare: boolean;
    // 🚨 BỔ SUNG PROPS BỊ THIẾU TỪ HOMEPAGE 🚨
    // Nhận phone: Phone và color: string (Giả định màu mặc định là màu đầu tiên)
    onAddToCart: (phone: Phone, color: string) => void; 
}

// Hàm ánh xạ màu sắc từ tên sang mã hex (giữ nguyên logic)
const getColorHex = (colorName: string): string => {
    const lowerCaseColor = colorName.toLowerCase();
    
    // (Giữ nguyên logic ánh xạ màu sắc phức tạp của bạn)
    if (lowerCaseColor.includes('black')) return '#000';
    if (lowerCaseColor.includes('white') || lowerCaseColor.includes('porcelain')) return '#fff';
    if (lowerCaseColor.includes('blue')) return '#0ea5e9';
    if (lowerCaseColor.includes('gray') || lowerCaseColor.includes('titanium')) return '#6b7280';
    if (lowerCaseColor.includes('violet') || lowerCaseColor.includes('purple')) return '#a855f7';
    if (lowerCaseColor.includes('yellow') || lowerCaseColor.includes('gold')) return '#fbbf24';
    if (lowerCaseColor.includes('green') || lowerCaseColor.includes('emerald')) return '#10b981';
    if (lowerCaseColor.includes('pink')) return '#ec4899';
    if (lowerCaseColor.includes('bay')) return '#06b6d4';
    return '#94a3b8'; // Màu mặc định (slate-400)
};

export function PhoneCard({ 
    phone, 
    onClick, 
    onToggleWishlist, 
    onToggleCompare, 
    isInWishlist, 
    isInCompare,
    // 🚨 NHẬN PROPS BỊ THIẾU 🚨
    onAddToCart,
}: PhoneCardProps) {
    
    // Icon placeholder (Giữ nguyên)
    const HeartIcon = () => (
        <Text style={[styles.icon, { color: isInWishlist ? '#ef4444' : '#4b5563' }]}>
            {isInWishlist ? '❤️' : '🤍'}
        </Text>
    );
    const CompareIcon = () => (
        <Text style={[styles.icon, { color: isInCompare ? '#2563eb' : '#4b5563' }]}>
            {isInCompare ? '⚖️' : '⚖'}
        </Text>
    );

    // Xử lý Thêm vào giỏ hàng
    const handleAddToCart = () => {
        // Giả định chọn màu đầu tiên (phone.colors[0]) khi thêm nhanh từ card
        const selectedColor = phone.colors[0] || 'Default'; 
        onAddToCart(phone, selectedColor);
    };

    return (
        <View style={styles.card}>
            
            {/* Wishlist & Compare buttons */}
            <View style={styles.overlayButtons}>
                
                {/* Wishlist Button */}
                <TouchableOpacity 
                    onPress={onToggleWishlist}
                    style={styles.actionButton}
                >
                    <HeartIcon />
                </TouchableOpacity>
                
                {/* Compare Button */}
                <TouchableOpacity 
                    onPress={onToggleCompare}
                    style={styles.actionButton}
                >
                    <CompareIcon />
                </TouchableOpacity>
            </View>

            {/* Product Content (Clickable Area) */}
            <TouchableOpacity 
                onPress={onClick}
                style={styles.contentContainer}
                activeOpacity={0.8}
            >
                
                {/* Image Area */}
                <View style={styles.imageWrapper}>
                    <ImageWithFallback
                        source={{ uri: phone.image }}
                        style={styles.image}
                        resizeMode="cover"
                    />
                    {/* Price Tag */}
                    <View style={styles.priceTag}>
                        <Text style={styles.priceText}>${phone.price.toFixed(0)}</Text>
                    </View>
                </View>
                
                {/* Details */}
                <View style={styles.detailsPadding}>
                    <Text style={styles.brandText}>{phone.brand}</Text>
                    <Text style={styles.nameText}>{phone.name}</Text>
                    
                    {/* Specs Tags (Lấy từ Object cố định: phone.specs.storage, phone.specs.ram) */}
                    <View style={styles.specsContainer}>
                        <View style={styles.specTag}>
                            <Text style={styles.specText}>
                                {phone.specs.storage} {/* 🚨 SỬ DỤNG TRUY CẬP OBJECT 🚨 */}
                            </Text>
                        </View>
                        <View style={styles.specTag}>
                            <Text style={styles.specText}>
                                {phone.specs.ram} {/* 🚨 SỬ DỤNG TRUY CẬP OBJECT 🚨 */}
                            </Text>
                        </View>
                    </View>
                    
                    {/* Color Dots */}
                    <View style={styles.colorDotsContainer}>
                        {phone.colors.slice(0, 4).map((color, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.colorDot,
                                    { backgroundColor: getColorHex(color) }
                                ]}
                            />
                        ))}
                    </View>
                </View>
            </TouchableOpacity>

            {/* Add to Cart Button */}
            <TouchableOpacity 
                onPress={handleAddToCart}
                style={styles.cartButton}
                activeOpacity={0.7}
            >
                <Text style={styles.cartButtonText}>Thêm vào giỏ</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        borderRadius: 16, // rounded-2xl
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05, // shadow-sm
        shadowRadius: 2,
        elevation: 2,
        marginVertical: 4, 
    },
    contentContainer: {
        // Chỉ để chứa Image và Details
    },
    overlayButtons: {
        position: 'absolute',
        top: 12, 
        left: 12, 
        zIndex: 10,
        flexDirection: 'row',
        gap: 8, 
    },
    actionButton: {
        padding: 8, 
        backgroundColor: 'rgba(255, 255, 255, 0.9)', 
        borderRadius: 9999, 
    },
    icon: {
        fontSize: 20, 
    },
    imageWrapper: {
        aspectRatio: 4 / 3,
        backgroundColor: '#f3f4f6', 
        position: 'relative',
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    priceTag: {
        position: 'absolute',
        top: 12,
        right: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.9)', 
        borderRadius: 9999, 
        paddingHorizontal: 12, 
        paddingVertical: 4, 
    },
    priceText: {
        color: '#2563eb', 
        fontWeight: '600',
    },
    detailsPadding: {
        padding: 16, 
    },
    brandText: {
        color: '#6b7280', 
        fontSize: 12, 
        marginBottom: 4, 
    },
    nameText: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8, 
    },
    specsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8, 
        marginBottom: 12, 
    },
    specTag: {
        backgroundColor: '#f3f4f6', 
        paddingHorizontal: 8, 
        paddingVertical: 4, 
        borderRadius: 4, 
    },
    specText: {
        fontSize: 10, 
        color: '#4b5563', 
    },
    colorDotsContainer: {
        flexDirection: 'row',
        gap: 6, 
        marginBottom: 12, // Thêm khoảng cách trước nút Cart
    },
    colorDot: {
        width: 20, 
        height: 20, 
        borderRadius: 10, 
        borderWidth: 2, 
        borderColor: '#e5e7eb', 
    },
    // Style mới cho nút Add to Cart
    cartButton: {
        backgroundColor: '#f59e0b', // Màu vàng/cam
        paddingVertical: 12,
        alignItems: 'center',
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
    },
    cartButtonText: {
        color: 'white',
        fontWeight: '700',
        fontSize: 16,
    }
});