
import React, { useMemo, useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator
} from 'react-native';
import { router } from "expo-router";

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

import Compare from '@/src/components/product/Compare';
import { Orders } from '../../src/components/product/Orders';
import ChatBotScreen from "../../src/screens/ChatBotScreen";

import { getProducts } from '../../src/services/productService';
import AboutScreen from '@/src/screens/AboutScreen';
import ProfileScreen from '@/src/screens/ProfileScreen';

export function MainApp() {
  const [products, setProducts] = useState<Phone[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        console.log('Loaded products:', data);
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
    addOrder,
    loginUser,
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
  const [selectedPhone, setSelectedPhone] = useState<Phone | null>(null);
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);

  const wishlistItems = useMemo(() =>
      products.filter(p => wishlist.includes(p.id)),
      [products, wishlist]
  );

  const compareItems = useMemo(() =>
      products.filter(p => compareList.includes(p.id)),
      [products, compareList]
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

  const handleBackToHome = () => setCurrentScreen(AppScreens.HOME);

  const renderScreen = () => {
    if (loadingProducts) {
      return (
        <View style={styles.loadingWrapper}>
          <ActivityIndicator size="large" color="#2563eb" />
        </View>
      );
    }

    switch (currentScreen) {
      case AppScreens.LOGIN:
        return (
          <LoginScreen
            onLoginSuccess={(user) => {
              loginUser(user);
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
              loginUser(user);
              setCurrentScreen(AppScreens.HOME);
            }}
            onBack={() => setCurrentScreen(AppScreens.LOGIN)}
          />
        );

      case AppScreens.DETAILS:
        return selectedPhone && (
          <PhoneDetails
            phone={selectedPhone}
            onBack={handleBackToHome}
            onAddToCart={addToCart}
            isInWishlist={wishlist.includes(selectedPhone.id)}
            onToggleWishlist={() => toggleWishlist(selectedPhone.id)}
          />
        );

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
            addOrder={addOrder}
            onBack={() => navigate(AppScreens.CART)}
            onOrderComplete={(id) => navigate(AppScreens.ORDER_SUCCESS, id)}
            onClearCart={clearCart}
            currentUser={currentUser}
          />
        );
  //       case AppScreens.PROFILE:
  // return <ProfileScreen onLogout={handleLogout} />;
  case AppScreens.PROFILE:
  return (
    <ProfileScreen
      onLogout={() => {
        logoutUser();                 // clear localStorage + state
        setCurrentScreen(AppScreens.HOME); // 👈 về trang chủ chưa đăng nhập
      }}
    />
  );




      case AppScreens.ORDER_SUCCESS:
        return lastOrderId && (
          <OrderSuccess
            orderId={lastOrderId}
            onBackToHome={handleBackToHome}
            onViewOrders={() => navigate(AppScreens.ORDERS)}
          />
        );
        case AppScreens.CHATBOT:
  return (
    <ChatBotScreen
      onBack={handleBackToHome}
    />
  );

      case AppScreens.ORDERS:
        return <Orders onBack={handleBackToHome} />;
       case AppScreens.ABOUT:
  return <AboutScreen onBack={handleBackToHome} />;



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
    <SafeAreaView style={styles.safe}>
      <View style={styles.root}>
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

        {needsHeader ? (
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {renderScreen()}
          </ScrollView>
        ) : (
          <View style={styles.fullScreenContent}>
            {renderScreen()}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  /* ===== SAFE AREA ===== */
  safe: {
    flex: 1,
    backgroundColor: '#f9fafb', // nền app chuẩn mobile
  },

  root: {
    flex: 1,
  },

  /* ===== HOME SCROLL ===== */
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 12,   // 👈 gọn hơn 16
    paddingTop: 8,
    paddingBottom: 24,       // 👈 dư đáy cho dễ scroll
  },

  /* ===== FULL SCREEN (Cart, Wishlist, Orders...) ===== */
  fullScreenContent: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },

  /* ===== LOADING ===== */
  loadingWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9fafb',
  },
});

 export default MainApp;
