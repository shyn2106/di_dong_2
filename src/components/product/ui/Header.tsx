import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// Giả định dùng lucide-react-native
import { Home, User, LogIn, Heart, GitCompare, ShoppingCart, Settings, MessageCircle } from 'lucide-react-native'; 
import { AppScreens } from '@/src/data/dummyData';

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

const styles = StyleSheet.create({
    header: {
        // sticky top-0 được xử lý bằng việc đặt Header ở đầu View gốc
        backgroundColor: 'white',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 4, // shadow-md
        zIndex: 20,
        padding: 16, // p-4
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb', // border
    },
    contentWrapper: {
        // container mx-auto flex justify-between items-center
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // Giả định padding horizontal đã được áp dụng bởi Header View
    },
    logoContainer: {
        // text-2xl font-extrabold text-indigo-600 cursor-pointer flex items-center gap-2
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8, // gap-2
    },
    logoText: {
        fontSize: 24, // text-2xl
        fontWeight: '900', // font-extrabold
        color: '#4f46e5', // text-indigo-600
    },
    
    // --- Right Icons ---
    iconGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16, // space-x-4
    },
    iconButton: {
        padding: 8, // p-2
        borderRadius: 9999, // rounded-full
        position: 'relative',
        // hover:bg-... transition không mô phỏng được dễ dàng
    },
    
    // Badge
    badge: {
        position: 'absolute',
        top: -4, // transform translate-y-1/2
        right: -4, // transform translate-x-1/2
        width: 20, 
        height: 20, 
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    badgeText: {
        fontSize: 10, // text-xs
        fontWeight: 'bold',
        color: 'white', // text-red-100 (đã bị ghi đè bởi color)
    },

    // --- Authentication ---
    loginButton: {
        // bg-teal-500 text-white font-semibold hover:bg-teal-600
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4, // gap-1
        padding: 8, // p-2
        borderRadius: 8, // rounded-lg
        backgroundColor: '#10b981', // bg-teal-500
    },
    loginButtonText: {
        color: 'white',
        fontWeight: '600',
    },
    
    // --- User Menu ---
    userMenuContainer: {
        position: 'relative',
        zIndex: 30, // Đảm bảo dropdown nằm trên các phần tử khác
    },
    userButton: {
        // bg-indigo-50 text-indigo-600 font-semibold hover:bg-indigo-100
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4, // gap-1
        padding: 8, // p-2
        borderRadius: 9999, // rounded-full
        backgroundColor: '#eef2ff', // bg-indigo-50
    },
    userButtonText: {
        color: '#4f46e5', // text-indigo-600
        fontWeight: '600',
        // Ẩn trên sm:inline không áp dụng cho RN
    },
    
    // Dropdown (absolute position)
    dropdownMenu: {
        position: 'absolute',
        top: 45, // mt-2 (Dưới nút User)
        right: 0,
        width: 192, // w-48
        backgroundColor: 'white',
        borderRadius: 8, // rounded-lg
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.1,
        shadowRadius: 10, // shadow-xl
        elevation: 10,
        paddingVertical: 4, // py-1
        borderWidth: 1,
        borderColor: '#f3f4f6', // border-gray-100
        zIndex: 50,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8, // gap-2
        paddingHorizontal: 16, // px-4
        paddingVertical: 8, // py-2
        // hover:bg-gray-100 không áp dụng
    },
    menuItemText: {
        fontSize: 14, // text-sm
        color: '#374151', // text-gray-700
    },
    logoutItem: {
        // text-red-600 hover:bg-red-50 border-t mt-1
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb',
        marginTop: 4,
    },
    logoutText: {
        fontSize: 14,
        color: '#dc2626', // text-red-600
    }
});