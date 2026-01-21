// Định nghĩa Interface cho thông số kỹ thuật (Specs)
export interface PhoneSpecs {
    // storage: string;
    // ram: string;
    // camera: string;
    // battery: string;
    // display: string;
    screen: string;
//   cpu: string;
  ram: string;
  storage: string;
  battery: string;
  camera: string;
}

// Định nghĩa Interface chính cho Điện thoại (Phone)
export interface Phone {
    id: string;
    name: string;
    brand: string;
    price: number;
    image: string;
    specs: PhoneSpecs; // Sử dụng PhoneSpecs đã định nghĩa
    colors: string[];
    description: string;
}

// Định nghĩa Interface cho mục trong giỏ hàng (CartItem)
export interface CartItem {
    phone: Phone;
    quantity: number;
    selectedColor: string;
}

// Định nghĩa Enum cho các màn hình (Screens)
export enum AppScreens {
    HOME = 'home',
    DETAILS = 'details',
    CART = 'cart',
    WISHLIST = 'wishlist',
    COMPARE = 'compare',
    LOGIN = 'login',
    REGISTER = 'register',
    CHECKOUT = 'checkout',
    ORDER_SUCCESS = 'order_success',
    ORDERS = 'orders',
     CHATBOT = "CHATBOT", // ✅ thêm dòng này
     ABOUT = 'ABOUT',
     PROFILE = 'profile', // 👈 thêm dòng này

}

// Định nghĩa Interface cho mục trong đơn hàng (OrderItem)
export interface OrderItem {
    phone: Phone;
    quantity: number;
    selectedColor: string;
    priceAtOrder: number;
}

// Định nghĩa Enum cho trạng thái đơn hàng (OrderStatus)
export enum OrderStatus {
    PENDING = 'Chờ xác nhận',
    PROCESSING = 'Đang xử lý',
    SHIPPING = 'Đang vận chuyển',
    DELIVERED = 'Đã giao hàng',
    CANCELLED = 'Đã hủy',
}

// Định nghĩa Interface cho Đơn hàng (Order)
export interface Order {
    id: string;
    userId: string;
    items: OrderItem[];
    totalAmount: number;
    status: OrderStatus;
    orderDate: string; // Định dạng yyyy-mm-dd HH:MM
    shippingAddress: string;
}

// DỮ LIỆU MẪU:

export const phones: Phone[] = [
    { id: '1', name: 'iPhone 15 Pro', brand: 'Apple', price: 999, image: 'https://images.unsplash.com/photo-1695619575333-fc73accd441e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxpcGhvbmUlMjBwcm8lMjB0aXRhbml1bXxlbnwxfHx8fDE3NjQwNjI1MDN8MA&ixlib=rb-4.1.0&q=80&w=1080', specs: { storage: '256GB', ram: '8GB', camera: '48MP + 12MP + 12MP', battery: '3274mAh', screen: '6.1" Super Retina XDR' }, colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'], description: 'The ultimate iPhone with titanium design, A17 Pro chip, and professional camera system.' },
    { id: '2', name: 'Galaxy S24 Ultra', brand: 'Samsung', price: 1199, image: 'https://images.unsplash.com/photo-1678958274412-563119ec18ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxzYW1zdW5nJTIwZ2FsYXh5JTIwdWx0cmF8ZW58MXx8fHwxNzY0MTQzMjgxfDA&lib=rb-4.1.0&q=80&w=1080', specs: { storage: '512GB', ram: '12GB', camera: '200MP + 50MP + 12MP + 10MP', battery: '5000mAh', screen: '6.8" Dynamic AMOLED 2X' }, colors: ['Titanium Gray', 'Titanium Black', 'Titanium Violet', 'Titanium Yellow'], description: 'Ultimate power meets ultimate creativity with S Pen and Galaxy AI.' },
    { id: '3', name: 'Pixel 8 Pro', brand: 'Google', price: 899, image: 'https://images.unsplash.com/photo-1760604359549-8921b6139a1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb29nbGUlMjBwaXhlbCUyMHByZW1pdW0lMjBwb2hvbmV8ZW58MXx8fHwxNzY0MTQzMjgxfDA&lib=rb-4.1.0&q=80&w=1080', specs: { storage: '256GB', ram: '12GB', camera: '50MP + 48MP + 48MP', battery: '5050mAh', screen: '6.7" LTPO OLED' }, colors: ['Obsidian', 'Porcelain', 'Bay'], description: 'The smartest Pixel with Google AI, best-in-class camera, and pure Android experience.' },
    { id: '4', name: 'OnePlus 12', brand: 'OnePlus', price: 799, image: 'https://images.unsplash.com/photo-1658851362428-e136c3efad4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxvbmVwbHVzJTIwc21hcnRwaG9uZSUyMGelEGdhbnR8ZW58MXx8fHwxNzY0MTQzMjgxfDA&lib=rb-4.1.0&q=80&w=1080', specs: { storage: '256GB', ram: '16GB', camera: '50MP + 64MP + 48MP', battery: '5400mAh', screen: '6.82" AMOLED' }, colors: ['Flowy Emerald', 'Silky Black'], description: 'Fast and smooth with Hasselblad camera system and blazing performance.' },
    { id: '5', name: 'Xiaomi 14 Pro', brand: 'Xiaomi', price: 849, image: 'https://images.unsplash.com/photo-1696041761060-5c7c81656978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx4aWFvbWklMjBwaG9uZSUyMHByZW1pdW0lMjBwb2hvbmV8ZW58MXx8fHwxNzY0MTQzMjgyfDA&lib=rb-4.1.0&q=80&w=1080', specs: { storage: '512GB', ram: '16GB', camera: '50MP + 50MP + 50MP', battery: '4880mAh', screen: '6.73" AMOLED' }, colors: ['Black', 'White', 'Titanium'], description: 'Leica optics meets powerful performance in a premium design.' },
    { id: '6', name: 'iPhone 15', brand: 'Apple', price: 799, image: 'https://images.unsplash.com/flagged/photo-1579268351234-073f85929562?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxpcGhvbmUlMjBjb2xvcmZ1bCUyMGRlc2lnbnxlbnwxfHx8fDE3NjQxNDMyODJ8MA&lib=rb-4.1.0&q=80&w=1080', specs: { storage: '128GB', ram: '6GB', camera: '48MP + 12MP', battery: '3349mAh', screen: '6.1" Super Retina XDR' }, colors: ['Pink', 'Yellow', 'Green', 'Blue', 'Black'], description: 'The essential iPhone with Dynamic Island and USB-C.' }
];

export const dummyOrders: Order[] = [
    {
        id: 'OS-2025001',
        userId: 'user-1',
        items: [
            { phone: phones[0], quantity: 1, selectedColor: 'Blue Titanium', priceAtOrder: phones[0].price }, 
            { phone: phones[5], quantity: 2, selectedColor: 'Pink', priceAtOrder: phones[5].price }, 
        ],
        totalAmount: phones[0].price * 1 + phones[5].price * 2,
        status: OrderStatus.SHIPPING,
        orderDate: '2025-12-08 14:30',
        shippingAddress: '123 Đường Nguyễn Huệ, Quận 1, TP.HCM',
    },
    {
        id: 'OS-2025002',
        userId: 'user-1',
        items: [
            { phone: phones[1], quantity: 1, selectedColor: 'Titanium Gray', priceAtOrder: phones[1].price }, 
        ],
        totalAmount: phones[1].price,
        status: OrderStatus.DELIVERED,
        orderDate: '2025-12-01 10:00',
        shippingAddress: '123 Đường Nguyễn Huệ, Quận 1, TP.HCM',
    },
    {
        id: 'OS-2025003',
        userId: 'user-2', 
        items: [
            { phone: phones[2], quantity: 1, selectedColor: 'Obsidian', priceAtOrder: phones[2].price },
        ],
        totalAmount: phones[2].price,
        status: OrderStatus.CANCELLED,
        orderDate: '2025-11-20 09:15',
        shippingAddress: '456 Đường Lê Lợi, Quận 3, TP.HCM',
    }
];