// hooks/useProductFilter.ts
import { useState, useMemo } from 'react';
import { Phone, SortByType } from '../src/types/types'; // Import từ types đã tách

export const useProductFilter = (initialPhones: Phone[]) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<SortByType>('name');
    const [selectedBrand, setSelectedBrand] = useState('Tất cả');
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 1500]); // [min, max]

    // Lấy tất cả các thương hiệu duy nhất
    const allBrands = useMemo(() => {
        return ['Tất cả', ...Array.from(new Set(initialPhones.map(p => p.brand)))];
    }, [initialPhones]);

    // Áp dụng lọc và sắp xếp
    const filteredPhones = useMemo(() => {
        let result = initialPhones
            .filter(phone => 
                (selectedBrand === 'Tất cả' || phone.brand === selectedBrand) &&
                phone.price >= priceRange[0] && 
                phone.price <= priceRange[1] &&
                phone.name.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .sort((a, b) => {
                if (sortBy === 'price-low') return a.price - b.price;
                if (sortBy === 'price-high') return b.price - a.price;
                return a.name.localeCompare(b.name);
            });
            
        return result;
    }, [initialPhones, searchQuery, selectedBrand, priceRange, sortBy]);

    return {
        filteredPhones,
        searchQuery, setSearchQuery,
        allBrands,
        selectedBrand, setSelectedBrand,
        sortBy, setSortBy,
        priceRange, setPriceRange,
    };
};