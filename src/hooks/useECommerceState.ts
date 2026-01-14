
// import { useState, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { toast } from 'sonner';
// import { Phone, CartItem } from '../data/dummyData';
// import { logout } from '../services/authService';
// export interface Order {
//   id: string;
//   date: string;
//   items: CartItem[];
//   total: number;
//   status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
//   shippingInfo: {
//     fullName: string;
//     phone: string;
//     address: string;
//     city: string;
//     zipCode: string;
//   };
//   paymentMethod: string;
// }

// export function useECommerceState() {
//   const [cart, setCart] = useState<CartItem[]>([]);
//   const [wishlist, setWishlist] = useState<string[]>([]);
//   const [compareList, setCompareList] = useState<string[]>([]);
//   const [currentUser, setCurrentUser] = useState<any>(null);
// const [orders, setOrders] = useState<Order[]>([]);

//   // ================= LOAD STORAGE =================
//   useEffect(() => {
//     const loadStorage = async () => {
//       try {
//         const [cartData, wishlistData, compareData, userData] =
//           await Promise.all([
//             AsyncStorage.getItem('cart'),
//             AsyncStorage.getItem('wishlist'),
//             AsyncStorage.getItem('compareList'),
//             AsyncStorage.getItem('currentUser'),
//           ]);

//         if (cartData) setCart(JSON.parse(cartData));
//         if (wishlistData) setWishlist(JSON.parse(wishlistData));
//         if (compareData) setCompareList(JSON.parse(compareData));
//         if (userData) setCurrentUser(JSON.parse(userData));
//       } catch (e) {
//         console.log('Load storage error', e);
//       }
//     };

//     loadStorage();
//   }, []);

//   // ================= SYNC STORAGE =================
//   useEffect(() => {
//     AsyncStorage.setItem('cart', JSON.stringify(cart));
//   }, [cart]);

//   useEffect(() => {
//     AsyncStorage.setItem('wishlist', JSON.stringify(wishlist));
//   }, [wishlist]);

//   useEffect(() => {
//     AsyncStorage.setItem('compareList', JSON.stringify(compareList));
//   }, [compareList]);

//   useEffect(() => {
//     if (currentUser) {
//       AsyncStorage.setItem('currentUser', JSON.stringify(currentUser));
//     }
//   }, [currentUser]);

//   // ================= CART =================
//   const addToCart = (phone: Phone, selectedColor: string) => {
//     setCart(prev => {
//       const index = prev.findIndex(
//         i => i.phone.id === phone.id && i.selectedColor === selectedColor
//       );

//       if (index > -1) {
//         toast.success(`Đã tăng số lượng ${phone.name}`);
//         return prev.map((item, i) =>
//           i === index ? { ...item, quantity: item.quantity + 1 } : item
//         );
//       }

//       toast.success(`Đã thêm ${phone.name} vào giỏ hàng`);
//       return [...prev, { phone, quantity: 1, selectedColor }];
//     });
//   };

//   const updateQuantity = (phoneId: string, color: string, quantity: number) => {
//     if (quantity < 1) {
//       removeFromCart(phoneId, color);
//       return;
//     }

//     setCart(prev =>
//       prev.map(item =>
//         item.phone.id === phoneId && item.selectedColor === color
//           ? { ...item, quantity }
//           : item
//       )
//     );
//   };

//   const removeFromCart = (phoneId: string, color: string) => {
//     setCart(prev =>
//       prev.filter(item => !(item.phone.id === phoneId && item.selectedColor === color))
//     );
//     toast.warning('Đã xóa khỏi giỏ hàng');
//   };

//   const clearCart = () => setCart([]);

//   // ================= WISHLIST =================
//   const toggleWishlist = (phoneId: string) => {
//     setWishlist(prev =>
//       prev.includes(phoneId)
//         ? (toast.info('Đã bỏ yêu thích'), prev.filter(id => id !== phoneId))
//         : (toast.success('Đã thêm yêu thích ❤️'), [...prev, phoneId])
//     );
//   };

//   // ================= COMPARE =================
//   const toggleCompare = (phoneId: string) => {
//     setCompareList(prev => {
//       if (prev.includes(phoneId)) {
//         toast.info('Đã bỏ so sánh');
//         return prev.filter(id => id !== phoneId);
//       }
//       if (prev.length >= 3) {
//         toast.error('Chỉ được so sánh tối đa 3 sản phẩm');
//         return prev;
//       }
//       toast.success('Đã thêm vào so sánh');
//       return [...prev, phoneId];
//     });
//   };

//   // ================= AUTH =================
//   const loginUser = async (user: any) => {
//     setCurrentUser(user);
//     await AsyncStorage.setItem('currentUser', JSON.stringify(user));
//   };

//   const logoutUser = async () => {
//     await logout(); // Firebase signOut
//     setCurrentUser(null);
//     await AsyncStorage.removeItem('currentUser');
//     toast.info('Đã đăng xuất');
//   };
  

//   return {
//     cart,
//     wishlist,
//     compareList,
//     currentUser,
//     addToCart,
//     updateQuantity,
//     removeFromCart,
//     clearCart,
//     toggleWishlist,
//     toggleCompare,
//     loginUser,
//     logoutUser,
//   };
// }

// export default useECommerceState;
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { toast } from 'sonner';
import { Phone, CartItem } from '../data/dummyData';
import { logout } from '../services/authService';

// ================= ORDER TYPE =================
export interface Order {
  id: string;
  date: string;
  items: CartItem[];
   userId: string; // ✅ THÊM DÒNG NÀY
  total: number;
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingInfo: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    zipCode: string;
  };
  paymentMethod: string;
}

export function useECommerceState() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  // ================= LOAD STORAGE =================
  useEffect(() => {


    const loadStorage = async () => {
      try {
        const [
          cartData,
          wishlistData,
          compareData,
          userData,
          ordersData,
        ] = await Promise.all([
          AsyncStorage.getItem('cart'),
          AsyncStorage.getItem('wishlist'),
          AsyncStorage.getItem('compareList'),
          AsyncStorage.getItem('currentUser'),
          AsyncStorage.getItem('orders'),
        ]);

        if (cartData) setCart(JSON.parse(cartData));
        if (wishlistData) setWishlist(JSON.parse(wishlistData));
        if (compareData) setCompareList(JSON.parse(compareData));
        if (userData) setCurrentUser(JSON.parse(userData));
        if (ordersData) setOrders(JSON.parse(ordersData));
      } catch (e) {
        console.log('Load storage error', e);
      }
    };

    loadStorage();
  }, []);

  // ================= SYNC STORAGE =================
  useEffect(() => {
    AsyncStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    AsyncStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    AsyncStorage.setItem('compareList', JSON.stringify(compareList));
  }, [compareList]);

  useEffect(() => {
    AsyncStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (currentUser) {
      AsyncStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
  }, [currentUser]);

  // ================= CART =================
  const addToCart = (phone: Phone, selectedColor: string) => {
    setCart(prev => {
      const index = prev.findIndex(
        i => i.phone.id === phone.id && i.selectedColor === selectedColor
      );

      if (index > -1) {
        toast.success(`Đã tăng số lượng ${phone.name}`);
        return prev.map((item, i) =>
          i === index ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      toast.success(`Đã thêm ${phone.name} vào giỏ hàng`);
      return [...prev, { phone, quantity: 1, selectedColor }];
    });
  };

  const updateQuantity = (phoneId: string, color: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(phoneId, color);
      return;
    }

    setCart(prev =>
      prev.map(item =>
        item.phone.id === phoneId && item.selectedColor === color
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (phoneId: string, color: string) => {
    setCart(prev =>
      prev.filter(
        item =>
          !(item.phone.id === phoneId && item.selectedColor === color)
      )
    );
    toast.warning('Đã xóa khỏi giỏ hàng');
  };

  const clearCart = () => setCart([]);

  // ================= ORDER =================
  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
  };

  // ================= WISHLIST =================
  const toggleWishlist = (phoneId: string) => {
    setWishlist(prev =>
      prev.includes(phoneId)
        ? (toast.info('Đã bỏ yêu thích'), prev.filter(id => id !== phoneId))
        : (toast.success('Đã thêm yêu thích ❤️'), [...prev, phoneId])
    );
  };

  // ================= COMPARE =================
  const toggleCompare = (phoneId: string) => {
    setCompareList(prev => {
      if (prev.includes(phoneId)) {
        toast.info('Đã bỏ so sánh');
        return prev.filter(id => id !== phoneId);
      }
      if (prev.length >= 3) {
        toast.error('Chỉ được so sánh tối đa 3 sản phẩm');
        return prev;
      }
      toast.success('Đã thêm vào so sánh');
      return [...prev, phoneId];
    });
  };

  // ================= AUTH =================
  const loginUser = async (user: any) => {
    setCurrentUser(user);
    await AsyncStorage.setItem('currentUser', JSON.stringify(user));
  };

  const logoutUser = async () => {
    await logout();
    setCurrentUser(null);
    await AsyncStorage.removeItem('currentUser');
    toast.info('Đã đăng xuất');
  };

  // ================= EXPORT =================
  return {
    cart,
    wishlist,
    compareList,
    currentUser,
    orders,        // ✅
    addOrder,      // ✅
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    toggleCompare,
    loginUser,
    logoutUser,
  };
}

export default useECommerceState;

