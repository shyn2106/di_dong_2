
import React, { useMemo, useState, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';

import { useECommerceState } from '../../src/hooks/useECommerceState';
import { useProductFiltering } from '../../src/hooks/useProductFiltering';
import { AppScreens, Phone } from '../../src/data/dummyData';

import { RegisterScreen } from '../../src/screens/RegisterScreen';
import { LoginScreen } from '../../src/screens/LoginScreen';

import { Header } from '../../src/components/product/ui/Header';
import { HomePage } from '../../src/components/product/HomePage';
import { PhoneDetails } from '../../src/components/product/PhoneDetails';
import { Cart } from '../../src/components/product/cart/Cart';
import { Checkout } from '../../src/components/product/cart/Checkout';
import { OrderSuccess } from '../../src/components/product/cart/OrderSuccess';
import { Wishlist } from '../../src/components/product/Wishlist';
import { Compare } from '../../src/components/product/Compare';
import { Orders } from '../../src/components/product/Orders';

import { getProducts } from '../../src/services/productService';

export function MainApp() {
    const [products, setProducts] = useState<Phone[]>([]);
const [loadingProducts, setLoadingProducts] = useState(true);

useEffect(() => {
  const loadProducts = async () => {
    try {
      const data = await getProducts();
       console.log('Loaded products:', data); // xem console
      setProducts(data);
    } catch (e) {
      Alert.alert('Lỗi', 'Không tải được sản phẩm');
    } finally {
      setLoadingProducts(false);
    }
  };

  loadProducts();
}, []);

    
    const {
        cart,
        wishlist,
        compareList,
        currentUser,
        loginUser,        // ✅ BẮT BUỘC
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        toggleCompare,
        logoutUser,
    } = useECommerceState();

    const {
        allBrands,
        searchTerm,
        setSearchTerm,
        selectedBrand,
        setSelectedBrand,
        sortBy,
        setSortBy,
        priceRange,
        setPriceRange,
        filteredAndSortedPhones,
    } = useProductFiltering(products);

    const [currentScreen, setCurrentScreen] = useState<AppScreens>(AppScreens.HOME);
    const [pendingScreen, setPendingScreen] = useState<AppScreens | null>(null); // ✅
    const [selectedPhone, setSelectedPhone] = useState<Phone | null>(null);
    const [lastOrderId, setLastOrderId] = useState<string | null>(null);

    const wishlistItems = useMemo(
        () => products.filter(p => wishlist.includes(p.id)),
        [products,wishlist]
    );

    const compareItems = useMemo(
        () => products.filter(p => compareList.includes(p.id)),
        [products,compareList]
    );
    
    // 🔥 SỬA LOGIC ĐIỀU HƯỚNG
    const navigate = (screen: AppScreens, data: any = null) => {
        if (
            (screen === AppScreens.CART ||
                screen === AppScreens.WISHLIST ||
                screen === AppScreens.ORDERS ||
                screen === AppScreens.CHECKOUT) &&
            !currentUser
        ) {
            Alert.alert('Yêu cầu Đăng nhập', 'Vui lòng đăng nhập để xem thông tin này.');
            setPendingScreen(screen);              // ✅ LƯU MÀN HÌNH
            setCurrentScreen(AppScreens.LOGIN);
            return;
        }

        setSelectedPhone(screen === AppScreens.DETAILS ? data : null);
        setLastOrderId(screen === AppScreens.ORDER_SUCCESS ? data : null);
        setCurrentScreen(screen);
    };

    const handleBackToHome = () => setCurrentScreen(AppScreens.HOME);

    const renderScreen = () => {
        if (loadingProducts) {
  return null; // hoặc <ActivityIndicator />
}

        switch (currentScreen) {
            case AppScreens.LOGIN:
  return (
    <LoginScreen
      onLoginSuccess={(user) => {
        loginUser(user); // từ useECommerceState
        setCurrentScreen(AppScreens.HOME);
      }}
      onBack={handleBackToHome}
      onGoRegister={() => setCurrentScreen(AppScreens.REGISTER)}
    />
  );

            case AppScreens.REGISTER:
                return (
                    <RegisterScreen
                    onRegisterSuccess={(user) => {
                        loginUser(user);               // ✅ set currentUser
                        setCurrentScreen(AppScreens.HOME);
                    }}
                    onBack={() => setCurrentScreen(AppScreens.LOGIN)}
                    />
                );

            case AppScreens.DETAILS:
                return selectedPhone ? (
                    <PhoneDetails
                        phone={selectedPhone}
                        onBack={handleBackToHome}
                        onAddToCart={addToCart}
                        isInWishlist={wishlist.includes(selectedPhone.id)}
                        onToggleWishlist={() => toggleWishlist(selectedPhone.id)}
                    />
                ) : null;

            case AppScreens.CART:
                return (
                    <Cart
                        items={cart}
                        onClose={handleBackToHome}
                        onRemove={removeFromCart}
                        onUpdateQuantity={updateQuantity}
                        onCheckout={() => navigate(AppScreens.CHECKOUT)}
                    />
                );

            case AppScreens.WISHLIST:
                return (
                    <Wishlist
                        phones={wishlistItems}
                        onClose={handleBackToHome}
                        onToggleWishlist={toggleWishlist}
                        onPhoneClick={(p) => navigate(AppScreens.DETAILS, p)}
                    />
                );

            case AppScreens.COMPARE:
                return (
                    <Compare
                        items={compareItems}
                        onClose={handleBackToHome}
                        onRemove={toggleCompare}
                    />
                );

            case AppScreens.CHECKOUT:
                return (
                    <Checkout
                        items={cart}
                        onBack={() => navigate(AppScreens.CART)}
                        onOrderComplete={(id) =>
                            navigate(AppScreens.ORDER_SUCCESS, id)
                        }
                        onClearCart={clearCart}
                        currentUser={currentUser}
                    />
                );

            case AppScreens.ORDER_SUCCESS:
                return lastOrderId ? (
                    <OrderSuccess
                        orderId={lastOrderId}
                        onBackToHome={handleBackToHome}
                        onViewOrders={() => navigate(AppScreens.ORDERS)}
                    />
                ) : null;

            case AppScreens.ORDERS:
                return <Orders onBack={handleBackToHome} />;

            default:
                return (
                    <HomePage
                        allBrands={allBrands}
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        selectedBrand={selectedBrand}
                        setSelectedBrand={setSelectedBrand}
                        sortBy={sortBy}
                        setSortBy={setSortBy}
                        priceRange={priceRange}
                        setPriceRange={setPriceRange}
                        filteredAndSortedPhones={filteredAndSortedPhones}
                        wishlist={wishlist}
                        compareList={compareList}
                        handlePhoneClick={(p) => navigate(AppScreens.DETAILS, p)}
                        addToCart={addToCart}
                        toggleWishlist={toggleWishlist}
                        toggleCompare={toggleCompare}
                        compareItems={compareItems}
                        navigate={navigate}
                    />
                );
        }
    };

    const needsHeader = currentScreen === AppScreens.HOME;

    return (
        <View style={styles.container}>
            {needsHeader && (
                <Header
                    currentScreen={currentScreen}
                    currentUser={currentUser}
                    onNavigate={navigate}
                    cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
                    wishlistCount={wishlist.length}
                    compareCount={compareList.length}
                    onLogout={logoutUser}
                />
            )}
            <View style={needsHeader ? styles.mainContent : styles.fullScreenOverride}>
                {renderScreen()}
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6', // xám nhạt cho app mobile
  },

  // Nội dung có Header (Home)
  mainContent: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 4,
  },

  // Màn hình chiếm toàn bộ (Details, Cart, Checkout…)
  fullScreenOverride: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  // ===== Login placeholder =====
  fullscreenContent: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },

  loginPlaceholderText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 20,
    lineHeight: 22,
  },

  backButtonText: {
    fontSize: 16,
    color: '#2563eb', // xanh mobile dễ nhìn
    fontWeight: '600',
  },
});

export default MainApp;