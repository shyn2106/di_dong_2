import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
import { X } from 'lucide-react-native'; 

// Import types
import { Phone } from '../../data/dummyData'; 

const ImageWithFallback = Image; 

const { width, height } = Dimensions.get('window');

// Hàm ánh xạ màu sắc từ tên sang mã hex
const getColorHex = (colorName: string): string => {
    const lowerCaseColor = colorName.toLowerCase();
    
    if (lowerCaseColor.includes('black')) return '#000';
    if (lowerCaseColor.includes('white') || lowerCaseColor.includes('porcelain')) return '#fff';
    if (lowerCaseColor.includes('blue')) return '#0ea5e9';
    if (lowerCaseColor.includes('gray') || lowerCaseColor.includes('titanium')) return '#6b7280';
    if (lowerCaseColor.includes('violet') || lowerCaseColor.includes('purple')) return '#a855f7';
    if (lowerCaseColor.includes('yellow') || lowerCaseColor.includes('gold')) return '#fbbf24';
    if (lowerCaseColor.includes('green') || lowerCaseColor.includes('emerald')) return '#10b981';
    if (lowerCaseColor.includes('pink')) return '#ec4899';
    if (lowerCaseColor.includes('bay')) return '#06b6d4';
    return '#94a3b8'; 
};

interface CompareProps {
    items: Phone[];
    onClose: () => void;
    onRemove: (phoneId: string) => void;
}

// Sub-component cho hàng thông số kỹ thuật
const SpecRow = ({ label, value }: { label: string, value: string }) => (
    <View style={styles.specRow}>
        <Text style={styles.specLabel}>{label}</Text>
        <Text style={styles.specValue}>{value}</Text>
    </View>
);


export function Compare({ items, onClose, onRemove }: CompareProps) {
    
    // Logic render khi không có sản phẩm
    if (items.length === 0) {
        return (
            <View style={styles.modalContainer}>
                <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />
                <View style={styles.modalEmpty}>
                    <View style={styles.header}>
                        <Text style={styles.headerText}>So sánh điện thoại</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <X size={24} color="#333" />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.emptyContent}>
                        <Text style={styles.emptyText}>Chưa có sản phẩm để so sánh</Text>
                    </View>
                </View>
            </View>
        );
    }
    
    // Logic render khi có sản phẩm
    
    const gap = 16; // gap-4 (Khoảng cách giữa các cột và hàng)

    // Tính toán số cột (1 cột cho màn hình nhỏ, 2 cột cho màn hình trung bình, 3 cột cho màn hình lớn)
    let columnCount = 1;
    if (width >= 768) {
        columnCount = items.length >= 2 ? 2 : 1;
    }
    if (width >= 1024) {
        columnCount = items.length >= 3 ? 3 : items.length >= 2 ? 2 : 1;
    }
    
    // Chiều rộng khả dụng cho các thẻ (Trừ padding 16px*2)
    const containerPadding = 16 * 2;
    const effectiveWidth = width * 0.92 - containerPadding; 
    
    // Chiều rộng thẻ: (Tổng chiều rộng - Khoảng cách giữa các cột) / Số cột
    const cardWidth = (effectiveWidth - (columnCount - 1) * gap) / columnCount;

    return (
        <View style={styles.modalContainer}>
            {/* Backdrop */}
            <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />

            {/* Modal */}
            <View style={styles.modalFull}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerText}>So sánh điện thoại ({items.length})</Text>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <X size={24} color="#333" />
                    </TouchableOpacity>
                </View>

                {/* Content */}
                <ScrollView style={styles.contentScroll}>
                    <View style={styles.contentPadding}>
                        {/* Grid: Sử dụng flexWrap và columnGap/rowGap */}
                        <View style={[styles.gridContainer, { columnGap: gap, rowGap: gap }]}>
                            {items.map((phone) => (
                                <View 
                                    key={phone.id} 
                                    style={[
                                        styles.compareCard, 
                                        { width: cardWidth } // Áp dụng chiều rộng đã tính
                                    ]}
                                >
                                    {/* Image */}
                                    <View style={styles.imageSection}>
                                        <View style={styles.imageWrapper}>
                                            <ImageWithFallback
                                                source={{ uri: phone.image }}
                                                style={styles.cardImage}
                                                resizeMode="cover"
                                            />
                                        </View>
                                        <TouchableOpacity
                                            onPress={() => onRemove(phone.id)}
                                            style={styles.removeButton}
                                        >
                                            <X size={16} color="#333" />
                                        </TouchableOpacity>
                                    </View>

                                    {/* Info */}
                                    <View style={styles.infoSection}>
                                        <View style={styles.infoBlock}>
                                            <Text style={styles.brandText}>{phone.brand}</Text>
                                            <Text style={styles.nameText}>{phone.name}</Text>
                                            <Text style={styles.priceText}>
                                                ${phone.price.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                                            </Text>
                                        </View>

                                        {/* Specs */}
                                        <View style={styles.specsList}>
                                            <SpecRow label="Màn hình" value={phone.specs.display} />
                                            <SpecRow label="Bộ nhớ" value={phone.specs.storage} />
                                            <SpecRow label="RAM" value={phone.specs.ram} />
                                            <SpecRow label="Camera" value={phone.specs.camera} />
                                            <SpecRow label="Pin" value={phone.specs.battery} />
                                        </View>

                                        {/* Colors */}
                                        <View style={styles.colorDotsContainer}>
                                            {phone.colors.slice(0, 5).map((color, index) => (
                                                <View
                                                    key={index}
                                                    style={[
                                                        styles.colorDot,
                                                        { backgroundColor: getColorHex(color) }
                                                    ]}
                                                />
                                            ))}
                                            {phone.colors.length > 5 && (
                                                <Text style={styles.moreColorsText}>+{phone.colors.length - 5}</Text>
                                            )}
                                        </View>
                                    </View>
                                </View>
                            ))}
                        </View>
                    </View>
                </ScrollView>
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    modalContainer: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // bg-black/50
        zIndex: 40,
    },
    
    // Modal cho trạng thái RỖNG
    modalEmpty: {
        width: width * 0.92, // inset-4
        height: height * 0.92, // inset-4
        backgroundColor: 'white',
        borderRadius: 16, // rounded-2xl
        zIndex: 50,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    
    // Modal cho trạng thái ĐẦY ĐỦ
    modalFull: {
        width: width * 0.92, // ~ inset-4
        height: height * 0.92,
        backgroundColor: 'white',
        borderRadius: 16, // rounded-2xl
        zIndex: 50,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
        flexDirection: 'column',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16, // p-4
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb', // border-gray-200
        flexShrink: 0,
    },
    headerText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    closeButton: {
        padding: 8, // p-2
        borderRadius: 9999, // rounded-full
    },
    emptyContent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyText: {
        color: '#6b7280', // text-gray-500
        fontSize: 16,
    },
    
    // Content
    contentScroll: {
        flex: 1,
    },
    contentPadding: {
        padding: 16, // p-4
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap', // Kích hoạt bố cục grid mô phỏng
        justifyContent: 'flex-start',
        // Đã loại bỏ marginHorizontal: -gap/2
    },
    compareCard: {
        backgroundColor: '#f9fafb', // bg-gray-50
        borderRadius: 12, // rounded-xl
        overflow: 'hidden',
        marginBottom: 0, // Đã thay bằng rowGap trong gridContainer
    },
    
    // Card Sections
    imageSection: {
        position: 'relative',
    },
    imageWrapper: {
        aspectRatio: 4 / 3,
        backgroundColor: 'white',
    },
    cardImage: {
        width: '100%',
        height: '100%',
    },
    removeButton: {
        position: 'absolute',
        top: 8, // top-2
        right: 8, // right-2
        padding: 8, // p-2
        backgroundColor: 'white',
        borderRadius: 9999, // rounded-full
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
        elevation: 2,
    },
    infoSection: {
        padding: 16, // p-4
        rowGap: 12, // space-y-3
    },
    infoBlock: {
        marginBottom: 8,
    },
    brandText: {
        fontSize: 12, // text-xs
        color: '#6b7280', // text-gray-500
        marginBottom: 4, // mb-1
    },
    nameText: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4, // mb-1
    },
    priceText: {
        color: '#2563eb', // text-blue-600
        fontWeight: 'bold',
    },
    
    // Specs List
    specsList: {
        rowGap: 8, // space-y-2
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb',
        paddingTop: 12,
    },
    specRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        fontSize: 14, // text-sm
    },
    specLabel: {
        color: '#4b5563', // text-gray-600
        maxWidth: '45%', // Ngăn label quá dài
    },
    specValue: {
        textAlign: 'right',
        maxWidth: '50%', // Ngăn giá trị quá dài tràn ra
        fontWeight: '500',
    },
    
    // Color Dots
    colorDotsContainer: {
        flexDirection: 'row',
        gap: 4, // gap-1
        paddingTop: 8, // pt-2
        flexWrap: 'wrap',
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb',
        paddingVertical: 12,
        alignItems: 'center',
    },
    colorDot: {
        width: 20, // w-5
        height: 20, // h-5
        borderRadius: 10, // rounded-full
        borderWidth: 1, // border-2
        borderColor: '#d1d5db', // border-gray-300
    },
    moreColorsText: {
        fontSize: 12,
        color: '#6b7280',
        marginLeft: 4,
    }
});