import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
// Giả định dùng lucide-react-native
import { GitCompare } from 'lucide-react-native'; 

// Import Components (Giả định các component con đã được chuyển đổi)
import { PhoneCard } from './PhoneCard'; 
import { SearchBar } from './ui/SearchBar'; 
import { FilterSort, SortByType } from './ui/FilterSort';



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
  /* ===== ROOT ===== */
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },

  scrollViewContent: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 24,
  },

  /* ===== HEADER ===== */
  headerRow: {
    marginBottom: 16,
    gap: 10,
  },

  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
  },

  searchBarWrapper: {
    marginTop: 4,
  },

  /* ===== EMPTY STATE ===== */
  emptyState: {
    marginTop: 40,
    padding: 28,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },

  emptyText: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 22,
  },

  resetButton: {
    marginTop: 14,
    paddingVertical: 8,
  },

  resetButtonText: {
    color: '#2563eb',
    fontWeight: '700',
    fontSize: 15,
  },

  /* ===== GRID SẢN PHẨM ===== */
  productListGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    marginHorizontal: -6,
  },

  cardContainer: {
    width: '50%',
    paddingHorizontal: 6,
    marginBottom: 14,
  },

  /* ===== COMPARE BAR ===== */
  compareBar: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
    backgroundColor: '#2563eb',
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 18,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 12,
  },

  compareBarContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  compareBarText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    flexShrink: 1,
  },

  compareCountText: {
    fontWeight: '800',
  },

  compareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
  },

  compareButtonText: {
    color: '#2563eb',
    fontWeight: '700',
    marginLeft: 6,
    fontSize: 14,
  },
});
