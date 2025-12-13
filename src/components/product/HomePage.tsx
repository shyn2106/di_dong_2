import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
// Giả định dùng lucide-react-native
import { GitCompare } from 'lucide-react-native'; 

// Import Components (Giả định các component con đã được chuyển đổi)
import { PhoneCard } from './PhoneCard'; 
import { SearchBar } from './ui/SearchBar'; 
import { FilterSort, SortByType } from './ui/FilterSort';


// 🚨 ĐIỂM SỬA LỖI QUAN TRỌNG: 
// 1. XÓA BỎ CÁC ĐỊNH NGHĨA Interface Spec, ColorOption, và Phone CỤC BỘ.
// 2. IMPORT PHONE TỪ FILE MODELS CHUNG ĐÃ ĐƯỢC CẬP NHẬT.
// Giả định file models nằm tại './data/models'
import { Phone,AppScreens } from '../../data/dummyData'; // ⬅️ Dùng Phone đã được export từ file models

// Lấy chiều rộng màn hình để tính toán chiều rộng thẻ linh hoạt hơn
const screenWidth = Dimensions.get('window').width;

// Define Types (Chỉ còn các Props)
interface HomePageProps {
    allBrands: string[];
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    selectedBrand: string;
    setSelectedBrand: (brand: string) => void;
    
    sortBy: SortByType;
    setSortBy: (sort: SortByType) => void;
    
    priceRange: [number, number];
    setPriceRange: (range: [number, number]) => void;
    
    // Sử dụng Phone đã được import
    filteredAndSortedPhones: Phone[]; 
    wishlist: string[];
    compareList: string[];
    handlePhoneClick: (phone: Phone) => void;
    addToCart: (phone: Phone, color: string) => void;
    toggleWishlist: (phoneId: string) => void;
    toggleCompare: (phoneId: string) => void;
    compareItems: Phone[]; 
   navigate: (screen: AppScreens, data?: any) => void;
}

// Chiều rộng cho 2 cột trên mọi thiết bị
const GAP = 24;
const CARD_WIDTH = (screenWidth - 32 - GAP) / 2;

export function HomePage({
    allBrands, searchTerm, setSearchTerm, selectedBrand, setSelectedBrand,
    sortBy, setSortBy, priceRange, setPriceRange, filteredAndSortedPhones,
    wishlist, compareList, handlePhoneClick, addToCart, toggleWishlist, toggleCompare,
    compareItems, navigate
}: HomePageProps) {
    
    const bottomPadding = compareItems.length > 0 ? 80 : 0; 

    const handleResetFilters = () => {
        setSearchTerm('');
        setSelectedBrand('Tất cả');
        setPriceRange([0, 1500]);
        setSortBy('name'); 
    };
    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={[styles.scrollViewContent, { paddingBottom: bottomPadding }]}>
                
                {/* Header & Search */}
                <View style={styles.headerRow}>
                    <Text style={styles.title}>Sản phẩm Nổi bật</Text>
                    <View style={styles.searchBarWrapper}>
                        <SearchBar value={searchTerm} onChange={setSearchTerm} /> 
                    </View>
                </View>
                
                {/* Filters & Sorting */}
                <FilterSort
                    brands={allBrands}
                    selectedBrand={selectedBrand}
                    onBrandChange={setSelectedBrand}
                    sortBy={sortBy}
                    onSortChange={setSortBy} 
                    priceRange={priceRange}
                    // 🚨 ĐIỀU CHỈNH: Đảm bảo tên prop onPriceRangeChange KHỚP với FilterSortProps
                    onPriceRangeChange={setPriceRange} // Giả định bạn đã sửa FilterSortProps thành onPriceChange
                />

                {/* Product List or Empty State */}
                {filteredAndSortedPhones.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>Không tìm thấy sản phẩm nào phù hợp với tiêu chí tìm kiếm/lọc của bạn.</Text>
                        <TouchableOpacity onPress={handleResetFilters} style={styles.resetButton}>
                            <Text style={styles.resetButtonText}>Đặt lại Bộ lọc</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.productListGrid}>
                        {filteredAndSortedPhones.map((phone: Phone) => (
                            <View 
                                key={phone.id}
                                style={styles.cardContainer} 
                            >
                                <PhoneCard
                                    phone={phone}
                                    onClick={() => handlePhoneClick(phone)}
                                    isInWishlist={wishlist.includes(phone.id)}
                                    onToggleWishlist={() => toggleWishlist(phone.id)}
                                    onAddToCart={addToCart}
                                    isInCompare={compareList.includes(phone.id)}
                                    onToggleCompare={() => toggleCompare(phone.id)}
                                />
                            </View>
                        ))}
                    </View>
                )}
            </ScrollView>
            
            {/* Thanh so sánh cố định (Fixed Compare Bar) */}
            {compareItems.length > 0 && (
                <TouchableOpacity onPress={() => navigate(AppScreens.COMPARE)} style={styles.compareBar}>
                    <View style={styles.compareBarContent}>
                        <Text style={styles.compareBarText}>
                            Đang so sánh: <Text style={styles.compareCountText}>{compareItems.length}</Text> sản phẩm
                        </Text>
                        <View style={styles.compareButton}>
                            <GitCompare size={18} color="#14b8a6" />
                            <Text style={styles.compareButtonText}>Xem So sánh</Text>
                        </View>
                    </View>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6', // xám nhạt kiểu mobile
  },

  scrollViewContent: {
    paddingHorizontal: 12,
    paddingTop: 8,
  },

  headerRow: {
    marginBottom: 12,
    gap: 8, // RN >= 0.71 ok
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },

  searchBarWrapper: {
    marginTop: 4,
  },

  /* ===== Empty state ===== */
  emptyState: {
    padding: 24,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginTop: 24,
    alignItems: 'center',
    elevation: 3,
  },

  emptyText: {
    fontSize: 15,
    color: '#4b5563',
    textAlign: 'center',
    lineHeight: 22,
  },

  resetButton: {
    marginTop: 12,
    paddingVertical: 8,
  },

  resetButtonText: {
    color: '#2563eb',
    fontWeight: '600',
    fontSize: 15,
  },

  /* ===== Grid sản phẩm ===== */
  productListGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
    marginHorizontal: -8,
  },

  cardContainer: {
    width: '50%',
    paddingHorizontal: 8,
    marginBottom: 16,
  },

  /* ===== Compare bar ===== */
  compareBar: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: '#10b981',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    elevation: 10,
  },

  compareBarContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  compareBarText: {
    color: '#ffffff',
    fontSize: 14,
    flexShrink: 1,
  },

  compareCountText: {
    fontWeight: '700',
  },

  compareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
  },

  compareButtonText: {
    color: '#10b981',
    fontWeight: '600',
    marginLeft: 4,
    fontSize: 14,
  },
});
