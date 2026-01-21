
import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing } from 'react-native';
import {
  Home,
  User,
  LogIn,
  Heart,
  GitCompare,
  ShoppingCart,
  Settings,
  MessageCircle,
  Info,
} from 'lucide-react-native';
import { AppScreens } from '@/src/data/dummyData';
import { useRouter } from 'expo-router';
import { UserCircle } from 'lucide-react-native';

// ===== Types =====
interface CurrentUser {
  email: string;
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

export function Header({
  currentScreen,
  currentUser,
  onNavigate,
  cartCount,
  wishlistCount,
  compareCount,
  onLogout,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dropdownAnim = useRef(new Animated.Value(0)).current;
  const router = useRouter();

  // Ẩn header ở login/register
  if (currentScreen === 'login' || currentScreen === 'register') return null;

  // ===== Dropdown animation =====
  const toggleMenu = () => {
    if (isMenuOpen) {
      Animated.timing(dropdownAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }).start(() => setIsMenuOpen(false));
    } else {
      setIsMenuOpen(true);
      Animated.timing(dropdownAnim, {
        toValue: 1,
        duration: 200,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start();
    }
  };

  const handleNavigate = (screen: AppScreens) => {
    Animated.timing(dropdownAnim, {
      toValue: 0,
      duration: 120,
      useNativeDriver: true,
    }).start(() => {
      setIsMenuOpen(false);
      onNavigate(screen);
    });
  };

  // ===== Badge =====
  const Badge = ({ count, color }: { count: number; color: string }) => {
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
        {/* Logo */}
        <TouchableOpacity
          onPress={() => handleNavigate(AppScreens.HOME)}
          style={styles.logoContainer}
        >
          <Home size={24} color="#4f46e5" />
          <Text style={styles.logoText}>iShop</Text>
        </TouchableOpacity>

        {/* Right icons */}
        <View style={styles.iconGroup}>
          <TouchableOpacity
            onPress={() => handleNavigate(AppScreens.CHATBOT)}
            style={styles.iconButton}
          >
            <MessageCircle size={24} color="#0ea5e9" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleNavigate(AppScreens.WISHLIST)}
            style={styles.iconButton}
          >
            <Heart size={24} color="#ec4899" />
            <Badge count={wishlistCount} color="#ec4899" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleNavigate(AppScreens.COMPARE)}
            style={styles.iconButton}
          >
            <GitCompare size={24} color="#14b8a6" />
            <Badge count={compareCount} color="#14b8a6" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleNavigate(AppScreens.CART)}
            style={styles.iconButton}
          >
            <ShoppingCart size={24} color="#6366f1" />
            <Badge count={cartCount} color="#ef4444" />
          </TouchableOpacity>

          {/* User / Auth */}
          {currentUser ? (
            <View style={styles.userMenuContainer}>
              <TouchableOpacity onPress={toggleMenu} style={styles.userButton}>
                <User size={20} color="#4f46e5" />
                <Text style={styles.userButtonText}>
                  {currentUser.email.split('@')[0]}
                </Text>
              </TouchableOpacity>

              {isMenuOpen && (
                <Animated.View
                  style={[
                    styles.dropdownMenu,
                    {
                      opacity: dropdownAnim,
                      transform: [
                        {
                          translateY: dropdownAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [-10, 0],
                          }),
                        },
                        {
                          scale: dropdownAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0.95, 1],
                          }),
                        },
                      ],
                    },
                  ]}
                >
                  <TouchableOpacity
                    onPress={() => handleNavigate(AppScreens.PROFILE)}
                    style={styles.menuItem}
                  >
                    <UserCircle size={16} color="#2563eb" />
                    <Text style={styles.menuItemText}>Hồ sơ cá nhân</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleNavigate(AppScreens.ORDERS)}
                    style={styles.menuItem}
                  >
                    <Settings size={16} color="#374151" />
                    <Text style={styles.menuItemText}>Lịch sử đơn hàng</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => handleNavigate(AppScreens.ABOUT)}
                    style={styles.menuItem}
                  >
                    <Info size={16} color="#2563eb" />
                    <Text style={styles.menuItemText}>Giới thiệu</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={onLogout}
                    style={[styles.menuItem, styles.logoutItem]}
                  >
                    <LogIn size={16} color="#dc2626" />
                    <Text style={styles.logoutText}>Đăng xuất</Text>
                  </TouchableOpacity>
                </Animated.View>
              )}
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => handleNavigate(AppScreens.LOGIN)}
              style={styles.loginButton}
            >
              <LogIn size={20} color="#fff" />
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
