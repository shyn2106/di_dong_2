

import React, { useMemo, useState } from 'react';
import { View, StyleSheet, Alert, Text, TouchableOpacity } from 'react-native';

import { useECommerceState } from '../../src/hooks/useECommerceState';
import { useProductFiltering } from '../../src/hooks/useProductFiltering';
import { phones, AppScreens, Phone } from '../../src/data/dummyData';

import { Header } from '../../src/components/product/ui/Header';
import { HomePage } from '../../src/components/product/HomePage';
import { PhoneDetails } from '../../src/components/product/PhoneDetails';
import { Cart } from '../../src/components/product/cart/Cart';
import { Checkout } from '../../src/components/product/cart/Checkout';
import { OrderSuccess } from '../../src/components/product/cart/OrderSuccess';
import { Wishlist } from '../../src/components/product/Wishlist';
import { Compare } from '../../src/components/product/Compare';
import { Orders } from '../../src/components/product/Orders';

export function MainApp() {
    const {
        cart,
        wishlist,
        compareList,
        currentUser,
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
    } = useProductFiltering(phones);

    const [currentScreen, setCurrentScreen] = useState<AppScreens>(AppScreens.HOME);
    const [selectedPhone, setSelectedPhone] = useState<Phone | null>(null);
    const [lastOrderId, setLastOrderId] = useState<string | null>(null);

    // ✅ derive data bằng useMemo (ĐÚNG CHỖ)
    const wishlistItems = useMemo(
        () => phones.filter(p => wishlist.includes(p.id)),
        [wishlist]
    );


    const compareItems = useMemo(
        () => phones.filter(p => compareList.includes(p.id)),
        [compareList]
    );

    const navigate = (screen: AppScreens, data: any = null) => {
        if (
            (screen === AppScreens.CART ||
                screen === AppScreens.WISHLIST ||
                screen === AppScreens.ORDERS ||
                screen === AppScreens.CHECKOUT) &&
            !currentUser
        ) {
            Alert.alert('Yêu cầu Đăng nhập', 'Vui lòng đăng nhập để xem thông tin này.');
            setCurrentScreen(AppScreens.LOGIN);
            return;
        }

        setSelectedPhone(screen === AppScreens.DETAILS ? data : null);
        setLastOrderId(screen === AppScreens.ORDER_SUCCESS ? data : null);
        setCurrentScreen(screen);
    };

    const handlePhoneClick = (phone: Phone) =>
        navigate(AppScreens.DETAILS, phone);

    const handleBackToHome = () => navigate(AppScreens.HOME);

    const renderScreen = () => {
        switch (currentScreen) {
            case AppScreens.LOGIN:
            case AppScreens.REGISTER:
                return (
                    <View style={styles.fullscreenContent}>
                        <Text style={styles.loginPlaceholderText}>
                            Vui lòng chuyển sang màn hình Login (Expo Router).
                        </Text>
                        <TouchableOpacity onPress={handleBackToHome}>
                            <Text style={styles.backButtonText}>Quay lại Trang chủ</Text>
                        </TouchableOpacity>
                    </View>
                );

            case AppScreens.DETAILS:
                return selectedPhone ? (
                    <PhoneDetails
                        phone={selectedPhone}
                        onBack={handleBackToHome}
                        onAddToCart={addToCart}
                        isInWishlist={wishlist.includes(selectedPhone.id)}
                        onToggleWishlist={() =>
                            toggleWishlist(selectedPhone.id)
                        }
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
                        onPhoneClick={handlePhoneClick}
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
                        onOrderComplete={id =>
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
                        handlePhoneClick={handlePhoneClick}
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

// export default MainApp; 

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