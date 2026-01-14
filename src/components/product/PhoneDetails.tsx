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
  /* ===== SCREEN ===== */
  screenContainer: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },

  /* ===== HEADER ===== */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerButton: {
    padding: 6,
  },
  headerTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
    marginHorizontal: 8,
  },

  /* ===== SCROLL CONTENT ===== */
  mainContent: {
    flex: 1,
  },

  /* ===== IMAGE ===== */
  imageSection: {
    backgroundColor: '#fff',
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 1,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },

  /* ===== DETAILS ===== */
  detailsSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    rowGap: 20,
  },

  brandText: {
    fontSize: 13,
    color: '#6b7280',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  priceText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2563eb',
  },
  discountText: {
    fontSize: 13,
    color: '#9ca3af',
    marginLeft: 8,
    textDecorationLine: 'line-through',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  descriptionText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
  },

  /* ===== COLORS ===== */
  colorOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  colorButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  colorButtonActive: {
    borderColor: '#2563eb',
    backgroundColor: '#eff6ff',
  },
  colorButtonInactive: {
    borderColor: '#d1d5db',
    backgroundColor: '#fff',
  },
  colorButtonText: {
    fontSize: 13,
    fontWeight: '500',
  },

  /* ===== SPECS ===== */
  specsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  specRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  specLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  specValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },

  /* ===== FIXED CTA ===== */
  fixedCta: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  addToCartButton: {
    backgroundColor: '#2563eb',
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addToCartButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
