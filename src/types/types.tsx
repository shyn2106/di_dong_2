// src/types/types.ts

export interface Phone {
    id: string;
    name: string;
    brand: string;
    price: number;
    image: string;
    specs: { 
        storage: string; 
        ram: string; 
        camera: string; 
        battery: string; 
        display: string; 
    };
    colors: string[];
    description: string;
}

export interface CartItem {
    phone: Phone;
    quantity: number;
    selectedColor: string;
}

// Khai báo kiểu cho sắp xếp
export type SortByType = 'name' | 'price-low' | 'price-high';