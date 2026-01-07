import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
// Giả định dùng lucide-react-native
import { ArrowLeft, ShoppingCart, Heart } from 'lucide-react-native'; 

// Import types
import { Phone } from '../../data/dummyData'; 

// Giả định bạn có một component xử lý Image Fallback/Loading tương đương
const ImageWithFallback = Image; 

interface PhoneDetailsProps {
    phone: Phone;
    onBack: () => void;
    onAddToCart: (phone: Phone, selectedColor: string) => void;
    isInWishlist: boolean;
    onToggleWishlist: () => void;
}

export function PhoneDetails({ phone, onBack, onAddToCart, isInWishlist, onToggleWishlist }: PhoneDetailsProps) {
    const [selectedColor, setSelectedColor] = useState(phone.colors[0]);
    const specs = phone.specs ?? {
  screen: 'Đang cập nhật',
  storage: 'Đang cập nhật',
  ram: 'Đang cập nhật',
  camera: 'Đang cập nhật',
  battery: 'Đang cập nhật',
};
    // Sub-component cho hàng thông số kỹ thuật
    const SpecRow = ({ label, value }: { label: string, value: string }) => (
        <View style={styles.specRowContainer}>
            <Text style={styles.specLabel}>{label}</Text>
            <Text style={styles.specValue}>{value}</Text>
        </View>
    );

    return (
        <View style={styles.screenContainer}>
            
            {/* Header (Phần này sẽ nằm trên cùng, không cuộn) */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={onBack}
                    style={styles.headerButton}
                >
                    <ArrowLeft size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle} numberOfLines={1}>{phone.name}</Text>
                <TouchableOpacity
                    onPress={onToggleWishlist}
                    style={styles.headerButton}
                >
                    <Heart
                        size={24}
                        color={isInWishlist ? '#ef4444' : '#333'} // fill-red-500
                        fill={isInWishlist ? '#ef4444' : 'none'}
                    />
                </TouchableOpacity>
            </View>

            {/* Main Content (Có thể cuộn) */}
            <ScrollView style={styles.mainContent}>
                
                {/* Image */}
                <View style={styles.imageSection}>
                    <View style={styles.imageWrapper}>
                        <ImageWithFallback
                            source={{ uri: phone.image }}
                            style={styles.productImage}
                            resizeMode="cover"
                        />
                    </View>
                </View>

                {/* Details */}
                <View style={styles.detailsSection}>
                    {/* Brand & Price */}
                    <View>
                        <Text style={styles.brandText}>{phone.brand}</Text>
                        <View style={styles.priceRow}>
                            <Text style={styles.priceText}>${phone.price}</Text>
                            <Text style={styles.discountText}>${(phone.price + 200).toFixed(2)}</Text>
                        </View>
                    </View>

                    {/* Description */}
                    <View>
                        <Text style={styles.sectionTitle}>Giới thiệu sản phẩm</Text>
                        <Text style={styles.descriptionText}>{phone.description}</Text>
                    </View>

                    {/* Colors */}
                    <View>
                        <Text style={styles.sectionTitle}>Màu sắc</Text>
                        <View style={styles.colorOptions}>
                            {phone.colors.map((color) => (
                                <TouchableOpacity
                                    key={color}
                                    onPress={() => setSelectedColor(color)}
                                    style={[
                                        styles.colorButton,
                                        selectedColor === color
                                            ? styles.colorButtonActive 
                                            : styles.colorButtonInactive
                                    ]}
                                >
                                    <Text style={styles.colorButtonText}>{color}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Specifications */}
                    <View>
                        <Text style={styles.sectionTitle}>Thông số kỹ thuật</Text>
                        <View style={styles.specsCard}>
                            <SpecRow label="Màn hình" value={phone.specs.screen} />
                            <SpecRow label="Bộ nhớ" value={phone.specs.storage} />
                            <SpecRow label="RAM" value={phone.specs.ram} />
                            <SpecRow label="Camera" value={phone.specs.camera} />
                            <SpecRow label="Pin" value={phone.specs.battery} />
                        </View>
                    </View>
                </View>
                {/* Padding cuối để không bị che bởi CTA */}
                <View style={{ height: 100 }} /> 
            </ScrollView>

            {/* Fixed Bottom CTA */}
            <View style={styles.fixedCta}>
                <TouchableOpacity
                    onPress={() => onAddToCart(phone, selectedColor)}
                    style={styles.addToCartButton}
                >
                    <ShoppingCart size={20} color="white" />
                    <Text style={styles.addToCartButtonText}>Thêm vào giỏ hàng</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: '#f9fafb', // bg-gray-50
    },
    
    // --- Header (Sticky/Fixed Top) ---
    header: {
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb', // border-gray-200
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16, // px-4
        paddingVertical: 16, // py-4
        zIndex: 10,
    },
    headerButton: {
        padding: 8, // p-2
        borderRadius: 9999, // rounded-full
    },
    headerTitle: {
        flex: 1,
        fontSize: 20,
        fontWeight: 'bold',
        paddingHorizontal: 8,
    },

    // --- Main Content ---
    mainContent: {
        flex: 1,
    },
    imageSection: {
        backgroundColor: 'white',
    },
    imageWrapper: {
        aspectRatio: 1, // aspect-square
        maxWidth: 800, // max-w-2xl
        alignSelf: 'center',
        overflow: 'hidden',
    },
    productImage: {
        width: '100%',
        height: '100%',
    },
    detailsSection: {
        paddingHorizontal: 16, // px-4
        paddingVertical: 24, // py-6
        rowGap: 24, // space-y-6
    },
    brandText: {
        color: '#6b7280', // text-gray-500
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 8, // gap-2
        marginTop: 4, // mt-1
    },
    priceText: {
        color: '#2563eb', // text-blue-600
        fontSize: 22,
        fontWeight: 'bold',
    },
    discountText: {
        color: '#9ca3af', // text-gray-400
        textDecorationLine: 'line-through',
        fontSize: 14, // text-sm
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8, // mb-2 / mb-3
    },
    descriptionText: {
        color: '#4b5563', // text-gray-600
        fontSize: 16,
        lineHeight: 24,
    },

    // Colors
    colorOptions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12, // gap-3
    },
    colorButton: {
        paddingHorizontal: 16, // px-4
        paddingVertical: 8, // py-2
        borderRadius: 8, // rounded-lg
        borderWidth: 2, // border-2
    },
    colorButtonActive: {
        borderColor: '#2563eb', // border-blue-600
        backgroundColor: '#eff6ff', // bg-blue-50
    },
    colorButtonInactive: {
        borderColor: '#e5e7eb', // border-gray-200
    },
    colorButtonText: {
        fontSize: 14, // text-sm
        fontWeight: '500',
    },

    // Specifications
    specsCard: {
        backgroundColor: 'white',
        borderRadius: 12, // rounded-xl
        paddingHorizontal: 16, // p-4
        paddingVertical: 0,
        rowGap: 0, // space-y-3
    },
    specRowContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8, // py-2
        borderBottomWidth: 1,
        borderBottomColor: '#f3f4f6', // border-gray-100
    },
    specLabel: {
        color: '#4b5563', // text-gray-600
        fontSize: 15,
    },
    specValue: {
        fontSize: 15,
        fontWeight: '500',
    },

    // Áp dụng lại border cho các dòng trước đó trong SpecsCard
    specRowWithBorder: {
        borderBottomWidth: 1,
        borderBottomColor: '#f3f4f6', 
    },

    // --- Fixed Bottom CTA ---
    fixedCta: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb', // border-gray-200
        padding: 16, // p-4
    },
    addToCartButton: {
        width: '100%',
        backgroundColor: '#2563eb', // bg-blue-600
        paddingVertical: 16, // py-4
        borderRadius: 12, // rounded-xl
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8, // gap-2
    },
    addToCartButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});