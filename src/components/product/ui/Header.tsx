import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// Giả định dùng lucide-react-native
import { Home, User, LogIn, Heart, GitCompare, ShoppingCart, Settings, MessageCircle } from 'lucide-react-native'; 
import { AppScreens } from '@/src/data/dummyData';
import { router } from 'expo-router';
import { useRouter } from 'expo-router';

// Import types (Giả định bạn có định nghĩa cho CurrentUser)
interface CurrentUser {
    email: string;
    // ... các trường khác
}

interface HeaderProps {
    currentScreen: AppScreens;
    currentUser: CurrentUser | null;
    onNavigate: (screen: AppScreens, data?: any) => void;
    cartCount: number;
    wishlistCount: number;
    compareCount: number;
    onLogout: () => void;
}

export function Header({ currentScreen, currentUser, onNavigate, cartCount, wishlistCount, compareCount, onLogout }: HeaderProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Ẩn Header ở màn hình đăng nhập, đăng ký
    if (currentScreen === 'login' || currentScreen === 'register') return null;

    // Hàm đóng mở dropdown
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    // Xử lý navigate và đóng menu
    const handleNavigate = (screen: AppScreens) => {
        onNavigate(screen);
        setIsMenuOpen(false); 
    };
    const router = useRouter();

    // Component Badge (đếm số lượng)
    const Badge = ({ count, color }: { count: number, color: string }) => {
        if (count === 0) return null;
        return (
            <View style={[styles.badge, { backgroundColor: color }]}>
                <Text style={styles.badgeText}>{count}</Text>
            </View>
        );
    };

    return (
        <View style={styles.header}>
            <View style={styles.contentWrapper}>
                
                {/* Logo / Home Button */}
                <TouchableOpacity onPress={() => handleNavigate(AppScreens.HOME)} style={styles.logoContainer}>
                    <Home size={24} color="#4f46e5" /> {/* text-indigo-600 */}
                    <Text style={styles.logoText}>iShop</Text>
                </TouchableOpacity>

                {/* Right Side Icons & Auth */}
                <View style={styles.iconGroup}>
                    {/* ChatBot Button */}
                            <TouchableOpacity
                            onPress={() => handleNavigate(AppScreens.CHATBOT)}
                            style={styles.iconButton}
                            activeOpacity={0.8}
                            >
                            <MessageCircle size={24} color="#0ea5e9" /> 
                            </TouchableOpacity>
                    {/* Wishlist Button */}
                    <TouchableOpacity onPress={() => handleNavigate(AppScreens.WISHLIST)} style={styles.iconButton} activeOpacity={0.8} >
                        <Heart size={24} color="#ec4899" /> {/* text-pink-500 */}
                        <Badge count={wishlistCount} color="#ec4899" /> {/* bg-pink-500 */}
                    </TouchableOpacity>
                    
                    {/* Compare Button */}
                    <TouchableOpacity onPress={() => handleNavigate(AppScreens.COMPARE)} style={styles.iconButton} activeOpacity={0.8} >
                    {/* <TouchableOpacity
  onPress={() => router.push('/compare')}
  style={styles.iconButton}
  activeOpacity={0.8}
> */}

                        <GitCompare size={24} color="#14b8a6" /> {/* text-teal-500 */}
                        <Badge count={compareCount} color="#14b8a6" /> {/* bg-teal-500 */}
                    </TouchableOpacity>
                    
                    {/* Cart Button */}
                    <TouchableOpacity onPress={() => handleNavigate(AppScreens.CART)} style={styles.iconButton} activeOpacity={0.8} >
                        <ShoppingCart size={24} color="#6366f1" /> {/* text-indigo-500 */}
                        <Badge count={cartCount} color="#ef4444" /> {/* bg-red-500 */}
                    </TouchableOpacity>

                    {/* Authentication/User Menu */}
                    {currentUser ? (
                        <View style={styles.userMenuContainer}>
                            <TouchableOpacity onPress={toggleMenu} style={styles.userButton} activeOpacity={0.8} >
                                <User size={20} color="#4f46e5" />
                                <Text style={styles.userButtonText}>{currentUser.email.split('@')[0]}</Text>
                            </TouchableOpacity>

                            {/* Dropdown Menu (Sử dụng absolute position) */}
                            {isMenuOpen && (
                                <View style={styles.dropdownMenu}>
                                    <TouchableOpacity 
                                        onPress={() => handleNavigate(AppScreens.ORDERS)} 
                                        style={styles.menuItem}
                                    >
                                        <Settings size={16} color="#374151" />
                                        <Text style={styles.menuItemText}>Lịch sử Đơn hàng</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity 
                                        onPress={onLogout} 
                                        style={[styles.menuItem, styles.logoutItem]}
                                    >
                                        <LogIn size={16} color="#dc2626" />
                                        <Text style={styles.logoutText}>Đăng xuất</Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>
                    ) : (
                        <TouchableOpacity onPress={() => handleNavigate(AppScreens.LOGIN)} style={styles.loginButton} activeOpacity={0.8}>
                            <LogIn size={20} color="white" />
                            <Text style={styles.loginButtonText}>Đăng nhập</Text>
                        </TouchableOpacity>
                    )}
                    
                </View>
            </View>
        </View>
    );
}
// export function Header({
//   currentUser,
//   cartCount,
//   wishlistCount,
//   compareCount,
//   onLogout,
// }: HeaderProps) {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const router = useRouter();

//   const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

//   const Badge = ({ count, color }: { count: number; color: string }) => {
//     if (count === 0) return null;
//     return (
//       <View style={[styles.badge, { backgroundColor: color }]}>
//         <Text style={styles.badgeText}>{count}</Text>
//       </View>
//     );
//   };

//   return (
//     <View style={styles.header}>
//       <View style={styles.contentWrapper}>
//         {/* LOGO */}
//         <TouchableOpacity
//           onPress={() => router.push('/')}
//           style={styles.logoContainer}
//         >
//           <Home size={24} color="#4f46e5" />
//           <Text style={styles.logoText}>iShop</Text>
//         </TouchableOpacity>

//         {/* ICONS */}
//         <View style={styles.iconGroup}>
//           <TouchableOpacity
//             onPress={() => router.push('/chatbot')}
//             style={styles.iconButton}
//           >
//             <MessageCircle size={24} color="#0ea5e9" />
//           </TouchableOpacity>

//           <TouchableOpacity
//             onPress={() => router.push('/wishlist')}
//             style={styles.iconButton}
//           >
//             <Heart size={24} color="#ec4899" />
//             <Badge count={wishlistCount} color="#ec4899" />
//           </TouchableOpacity>

//           <TouchableOpacity
//             onPress={() => router.push('/compare')}
//             style={styles.iconButton}
//           >
//             <GitCompare size={24} color="#14b8a6" />
//             <Badge count={compareCount} color="#14b8a6" />
//           </TouchableOpacity>

//           <TouchableOpacity
//             onPress={() => router.push('/cart')}
//             style={styles.iconButton}
//           >
//             <ShoppingCart size={24} color="#6366f1" />
//             <Badge count={cartCount} color="#ef4444" />
//           </TouchableOpacity>

//           {currentUser ? (
//             <View style={styles.userMenuContainer}>
//               <TouchableOpacity
//                 onPress={toggleMenu}
//                 style={styles.userButton}
//               >
//                 <User size={20} color="#4f46e5" />
//                 <Text style={styles.userButtonText}>
//                   {currentUser.email.split('@')[0]}
//                 </Text>
//               </TouchableOpacity>

//               {isMenuOpen && (
//                 <View style={styles.dropdownMenu}>
//                   <TouchableOpacity
//                     onPress={() => router.push('/orders')}
//                     style={styles.menuItem}
//                   >
//                     <Settings size={16} color="#374151" />
//                     <Text style={styles.menuItemText}>
//                       Lịch sử Đơn hàng
//                     </Text>
//                   </TouchableOpacity>

//                   <TouchableOpacity
//                     onPress={onLogout}
//                     style={[styles.menuItem, styles.logoutItem]}
//                   >
//                     <LogIn size={16} color="#dc2626" />
//                     <Text style={styles.logoutText}>Đăng xuất</Text>
//                   </TouchableOpacity>
//                 </View>
//               )}
//             </View>
//           ) : (
//             <TouchableOpacity
//               onPress={() => router.push('/login')}
//               style={styles.loginButton}
//             >
//               <LogIn size={20} color="white" />
//               <Text style={styles.loginButtonText}>Đăng nhập</Text>
//             </TouchableOpacity>
//           )}
//         </View>
//       </View>
//     </View>
//   );
// }

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#fff',
    paddingTop: 12, // tránh tai thỏ
    paddingBottom: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    elevation: 6,
    zIndex: 20,
  },

  contentWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  /* ===== LOGO ===== */
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#4f46e5',
    marginLeft: 6,
  },

  /* ===== ICON GROUP ===== */
  iconGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },

  /* ===== BADGE ===== */
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#fff',
  },

  /* ===== LOGIN BUTTON ===== */
  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10b981',
    paddingHorizontal: 12,
    height: 40,
    borderRadius: 20,
    marginLeft: 8,
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 4,
    fontSize: 14,
  },

  /* ===== USER BUTTON ===== */
  userMenuContainer: {
    position: 'relative',
  },
  userButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eef2ff',
    paddingHorizontal: 10,
    height: 40,
    borderRadius: 20,
    marginLeft: 8,
  },
  userButtonText: {
    marginLeft: 6,
    color: '#4f46e5',
    fontWeight: '600',
    fontSize: 14,
    maxWidth: 90,
  },

  /* ===== DROPDOWN ===== */
  dropdownMenu: {
    position: 'absolute',
    top: 48,
    right: 0,
    width: 200,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    zIndex: 100,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  menuItemText: {
    marginLeft: 8,
    fontSize: 15,
    color: '#374151',
  },

  logoutItem: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    marginTop: 4,
  },
  logoutText: {
    marginLeft: 8,
    fontSize: 15,
    color: '#dc2626',
    fontWeight: '600',
  },
});
