// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View, Text } from 'react-native';
import { useECommerceState } from '../../src/hooks/useECommerceState';

export default function TabLayout() {
  const { cart, wishlist } = useECommerceState();

  // Tính tổng số lượng sản phẩm trong giỏ hàng
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Số lượng sản phẩm trong wishlist
  const wishlistCount = wishlist.length;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#5B9EE1',
        tabBarInactiveTintColor: '#B8C5D0',
        tabBarStyle: {
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E8ECEF',
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarLabelStyle: {
          fontSize: 0,
          height: 0,
          display: 'none',
        },
      }}
    >
      {/* Trang chủ */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Trang chủ',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={26}
              color={focused ? '#5B9EE1' : '#B8C5D0'}
            />
          ),
        }}
      />

      {/* So sánh */}
      <Tabs.Screen
        name="compare"
        options={{
          title: 'So sánh',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="git-compare-outline"
              size={26}
              color={focused ? '#5B9EE1' : '#B8C5D0'}
            />
          ),
        }}
      />

      {/* Yêu thích (Wishlist) */}
      <Tabs.Screen
        name="wishlist"
        options={{
          title: 'Yêu thích',
          tabBarIcon: ({ focused }) => (
            <View style={styles.iconContainer}>
              <Ionicons
                name={focused ? 'heart' : 'heart-outline'}
                size={26}
                color={focused ? '#5B9EE1' : '#B8C5D0'}
              />
              {wishlistCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {wishlistCount > 99 ? '99+' : wishlistCount}
                  </Text>
                </View>
              )}
            </View>
          ),
        }}
      />

      {/* Giỏ hàng - Nổi ở giữa */}
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Giỏ hàng',
          tabBarIcon: () => (
            <View style={styles.centerIconWrapper}>
              <View style={styles.centerIconShadow1} />
              <View style={styles.centerIconShadow2} />
              <View style={styles.centerIconCircle}>
                <Ionicons name="bag-outline" size={26} color="#FFFFFF" />
                {cartCount > 0 && (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>
                      {cartCount > 99 ? '99+' : cartCount}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          ),
        }}
      />

      {/* Thông báo */}
      <Tabs.Screen
        name="notification"
        options={{
          title: 'Thông báo',
          tabBarIcon: ({ focused }) => (
            <View style={styles.iconContainer}>
              <Ionicons
                name={focused ? 'notifications' : 'notifications-outline'}
                size={26}
                color={focused ? '#5B9EE1' : '#B8C5D0'}
              />
              {/* Có thể thêm badge thông báo ở đây sau */}
            </View>
          ),
        }}
      />

      {/* Cá nhân */}
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Cá nhân',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'person' : 'person-outline'}
              size={26}
              color={focused ? '#5B9EE1' : '#B8C5D0'}
            />
          ),
        }}
      />

      {/* Các màn hình ẩn khỏi tab bar */}
      <Tabs.Screen name="about" options={{ href: null }} />
      <Tabs.Screen name="product" options={{ href: null }} />
      <Tabs.Screen name="login" options={{ href: null }} />
      <Tabs.Screen name="register" options={{ href: null }} />
      <Tabs.Screen name="forgot-password" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Badge nhỏ cho wishlist
  badge: {
    position: 'absolute',
    right: -6,
    top: -3,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },

  // Nút giỏ hàng nổi ở giữa
  centerIconWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -30,
  },
  centerIconShadow1: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#5B9EE1',
    opacity: 0.15,
  },
  centerIconShadow2: {
    position: 'absolute',
    width: 75,
    height: 75,
    borderRadius: 37.5,
    backgroundColor: '#5B9EE1',
    opacity: 0.25,
  },
  centerIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#5B9EE1',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5B9EE1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },

  // Badge giỏ hàng (lớn hơn một chút)
  cartBadge: {
    position: 'absolute',
    right: -8,
    top: -8,
    backgroundColor: '#EF4444',
    borderRadius: 12,
    minWidth: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});