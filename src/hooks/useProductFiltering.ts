// import { useState, useMemo } from 'react';
// import { Phone } from '../data/dummyData';

// export function useProductFiltering(allPhones: Phone[]) {
//     const allBrands = ['Tất cả', ...Array.from(new Set(allPhones.map(p => p.brand)))];
//     const [searchTerm, setSearchTerm] = useState('');
//     const [selectedBrand, setSelectedBrand] = useState('Tất cả');
//     const [sortBy, setSortBy] = useState<'name' | 'price-low' | 'price-high'>('name');
//     const [priceRange, setPriceRange] = useState<[number, number]>([0, 1500]);

//     const filteredAndSortedPhones = useMemo(() => {
//         let filtered = allPhones.filter(phone => {
//             const matchesSearch = phone.name.toLowerCase().includes(searchTerm.toLowerCase());
//             const matchesBrand = selectedBrand === 'Tất cả' || phone.brand === selectedBrand;
//             const matchesPrice = phone.price >= priceRange[0] && phone.price <= priceRange[1];
//             return matchesSearch && matchesBrand && matchesPrice;
//         });

//         filtered.sort((a, b) => {
//             if (sortBy === 'name') return a.name.localeCompare(b.name);
//             if (sortBy === 'price-low') return a.price - b.price;
//             if (sortBy === 'price-high') return b.price - a.price;
//             return 0;
//         });

//         return filtered;
//     }, [allPhones, searchTerm, selectedBrand, sortBy, priceRange]);

//     return {
//         allBrands, searchTerm, setSearchTerm, selectedBrand,
//         setSelectedBrand, sortBy, setSortBy, priceRange,
//         setPriceRange, filteredAndSortedPhones
//     };
// }
import { useState, useMemo } from 'react';
import { Phone } from '../data/dummyData';

export type SortByType = 'name' | 'price-low' | 'price-high';

export function useProductFiltering(allPhones: Phone[]) {
    const allBrands = useMemo(() => ['Tất cả', ...Array.from(new Set(allPhones.map(p => p.brand)))], [allPhones]);

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBrand, setSelectedBrand] = useState('Tất cả');
    const [sortBy, setSortBy] = useState<SortByType>('name');
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000000]);

    const filteredAndSortedPhones = useMemo(() => {
        let filtered = allPhones.filter(phone => {
            const matchesSearch = phone.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesBrand = selectedBrand === 'Tất cả' || phone.brand === selectedBrand;
            const matchesPrice = phone.price >= priceRange[0] && phone.price <= priceRange[1];
            return matchesSearch && matchesBrand && matchesPrice;
        });

        filtered.sort((a, b) => {
            if (sortBy === 'name') return a.name.localeCompare(b.name);
            if (sortBy === 'price-low') return a.price - b.price;
            if (sortBy === 'price-high') return b.price - a.price;
            return 0;
        });

        return filtered;
    }, [allPhones, searchTerm, selectedBrand, sortBy, priceRange]);

    return {
        allBrands,
        searchTerm,
        setSearchTerm,
        selectedBrand,
        setSelectedBrand,
        sortBy,
        setSortBy,
        priceRange,
        setPriceRange,
        filteredAndSortedPhones
    };
}
