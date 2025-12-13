import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react-native'; 
// Cần cài đặt: npm install @react-native-picker/picker
import { Picker } from '@react-native-picker/picker'; 
// Cần cài đặt: npm install @react-native-community/slider
import Slider from '@react-native-community/slider'; 

// 🚨 BƯỚC QUAN TRỌNG: EXPORT TYPE NÀY ĐỂ COMPONENT CHA CÓ THỂ IMPORT
export type SortByType = 'name' | 'price-low' | 'price-high';

interface FilterSortProps {
    brands: string[];
    selectedBrand: string;
    onBrandChange: (brand: string) => void;
    sortBy: SortByType;
    onSortChange: (sort: SortByType) => void;
    priceRange: [number, number];
    onPriceRangeChange: (range: [number, number]) => void;
    // Bạn có thể thêm prop brands ở đây nếu cần cho các bộ lọc khác
}

export function FilterSort({ brands, selectedBrand, onBrandChange,sortBy, onSortChange, priceRange, onPriceRangeChange }: FilterSortProps) {
    const [showFilters, setShowFilters] = useState(false);

    const handleMinPriceChange = (value: number) => {
        const newMin = Math.min(value, priceRange[1]);
        onPriceRangeChange([newMin, priceRange[1]]);
    };

    const handleMaxPriceChange = (value: number) => {
        const newMax = Math.max(value, priceRange[0]);
        onPriceRangeChange([priceRange[0], newMax]);
    };

    return (
        <View style={styles.container}>
            <View style={styles.contentWrapper}>
                
                {/* 1. Filter Button */}
                <TouchableOpacity
                    onPress={() => setShowFilters(!showFilters)}
                    style={styles.filterButton}
                >
                    <SlidersHorizontal size={16} color="#333" />
                    <Text style={styles.buttonText}>Lọc</Text>
                </TouchableOpacity>

                {/* 2. Sort Select/Picker */}
                <View style={styles.sortContainer}>
                    <ArrowUpDown size={16} color="#6b7280" />
                    <View style={styles.pickerWrapper}>
                        <Picker
                            selectedValue={sortBy}
                            // TypeScript sẽ tự động biết itemValue là SortByType vì kiểu khai báo ở trên
                            onValueChange={(itemValue) => onSortChange(itemValue as SortByType)}
                            mode="dropdown"
                            style={styles.picker}
                        >
                            <Picker.Item label="Tên A-Z" value="name" />
                            <Picker.Item label="Giá thấp đến cao" value="price-low" />
                            <Picker.Item label="Giá cao đến thấp" value="price-high" />
                        </Picker>
                    </View>
                </View>
            </View>

            {/* Filters Panel */}
            {showFilters && (
                <View style={styles.filtersPanel}>
                    {/* ... (Giữ nguyên logic Price Slider) */}
                    <View>
                        <Text style={styles.label}>
                            Khoảng giá: ${priceRange[0]} - ${priceRange[1]}
                        </Text>
                        
                        {/* Price Sliders */}
                        <View style={styles.sliderGroup}>
                            
                            {/* Min Price Slider */}
                            <View style={styles.sliderWrapper}>
                                <Slider
                                    style={styles.slider}
                                    minimumValue={0}
                                    maximumValue={2000}
                                    step={100}
                                    value={priceRange[0]}
                                    onSlidingComplete={handleMinPriceChange}
                                    minimumTrackTintColor="#2563eb" 
                                    maximumTrackTintColor="#d1d5db" 
                                    thumbTintColor="#2563eb"
                                />
                                <Text style={styles.sliderPlaceholder}>Min</Text>
                            </View>

                            {/* Max Price Slider */}
                            <View style={styles.sliderWrapper}>
                                <Slider
                                    style={styles.slider}
                                    minimumValue={0}
                                    maximumValue={2000}
                                    step={100}
                                    value={priceRange[1]}
                                    onSlidingComplete={handleMaxPriceChange}
                                    minimumTrackTintColor="#2563eb"
                                    maximumTrackTintColor="#d1d5db"
                                    thumbTintColor="#2563eb"
                                />
                                <Text style={styles.sliderPlaceholder}>Max</Text>
                            </View>
                        </View>
                        
                        {/* Min/Max Labels */}
                        <View style={styles.minMaxLabels}>
                            <Text style={styles.minMaxText}>$0</Text>
                            <Text style={styles.minMaxText}>$2000</Text>
                        </View>
                    </View>
                </View>
            )}
        </View>
    );
}
// Giữ nguyên Stylesheet (vì nó không chứa lỗi specRowContainer)
const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white', 
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb', 
    },
    contentWrapper: {
        paddingHorizontal: 16, 
        paddingVertical: 12, 
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12, 
    },
    filterButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8, 
        paddingHorizontal: 16, 
        paddingVertical: 8, 
        backgroundColor: '#f3f4f6', 
        borderRadius: 8, 
    },
    buttonText: {
        fontSize: 14, 
        fontWeight: '500',
    },
    sortContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8, 
        paddingHorizontal: 16, 
        paddingVertical: 8, 
        backgroundColor: '#f3f4f6', 
        borderRadius: 8, 
        flex: 1, 
    },
    pickerWrapper: {
        flex: 1,
        height: 30, 
        overflow: 'hidden',
        justifyContent: 'center',
    },
    picker: {
        color: '#333',
        fontSize: 14, 
        height: 30,
        width: '100%',
    },
    filtersPanel: {
        paddingHorizontal: 16, 
        paddingBottom: 16, 
        borderTopWidth: 1,
        borderTopColor: '#f3f4f6', 
        paddingTop: 16, 
    },
    label: {
        fontSize: 14, 
        marginBottom: 8, 
        fontWeight: '600',
    },
    sliderGroup: {
        flexDirection: 'row',
        gap: 12, 
        alignItems: 'center',
    },
    sliderWrapper: {
        flex: 1,
        alignItems: 'stretch',
    },
    slider: {
        width: '100%',
        height: 40,
        padding: 0, 
    },
    sliderPlaceholder: {
        position: 'absolute',
        top: 0, 
        left: 0,
        right: 0,
        textAlign: 'center',
        color: 'transparent', 
    },
    minMaxLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        fontSize: 12, 
        color: '#6b7280', 
        marginTop: 4, 
    },
    minMaxText: {
        fontSize: 12,
        color: '#6b7280',
    }
});