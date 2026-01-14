import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, CreditCard, Wallet, Building2, CheckCircle2 } from 'lucide-react-native';
// Giả định bạn có component CartItem (Phone), ImageWithFallback, và type cho CartItem
// import { ImageWithFallback } from './ui/ImageWithFallback'; 
// import { Phone } from '../App';
import { Order } from '../../../hooks/useECommerceState';
import { CartItem } from '../../../data/dummyData';


// interface Phone {
//     id: string;
//     name: string;
//     price: number;
//     image: string; // URL ảnh
//     // ... các trường khác
// }

// interface CartItem {
//     phone: Phone;
//     quantity: number;
//     selectedColor: string;
// }
interface User {
    id: string;
    email: string;
    name: string;
    address: string;
    // ... các thuộc tính người dùng khác
}
interface CheckoutProps {
    items: CartItem[];
    onBack: () => void;
    onOrderComplete: (orderId: string) => void;
    onClearCart: () => void;
    addOrder: (order: Order) => void;
    // 🔥 Thêm thuộc tính bị thiếu:
    currentUser: User | null; // Hoặc dùng 'any' nếu không có kiểu cụ thể: currentUser: any;
}

interface ShippingInfo {
    fullName: string;
     email: string;
    phone: string;
    address: string;
    city: string;
    zipCode: string;
}

type PaymentMethod = 'credit-card' | 'e-wallet' | 'bank-transfer';

// Hàm định dạng tiền tệ
const formatCurrency = (amount: number): string => {
    return `$${amount.toFixed(2)}`;
};

// Component Placeholder cho ImageWithFallback
const ImageWithFallback = ({ src, alt, style }: { src: string, alt: string, style: any }) => (
    <View style={[style, { backgroundColor: '#f3f4f6', justifyContent: 'center', alignItems: 'center' }]}>
        {/* Trong ứng dụng thật, bạn sẽ dùng <Image source={{ uri: src }} style={style} /> */}
        <Text style={{ fontSize: 10, color: '#9ca3af' }}>{alt}</Text>
    </View>
);


export function Checkout({ items, onBack, onOrderComplete, onClearCart,addOrder,currentUser }: CheckoutProps) {
    const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
    const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: ''
    });
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit-card');
    const [cardInfo, setCardInfo] = useState({
        cardNumber: '',
        cardName: '',
        expiry: '',
        cvv: ''
    });
    const [processing, setProcessing] = useState(false);

    const subtotal = items.reduce((sum, item) => sum + item.phone.price * item.quantity, 0);
    const shipping = 20;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    const validateShipping = () => {
        if (!shippingInfo.fullName || !shippingInfo.email || !shippingInfo.phone ||
            !shippingInfo.address || !shippingInfo.city || !shippingInfo.zipCode) {
            Alert.alert('Lỗi', 'Vui lòng điền đầy đủ thông tin giao hàng!');
            return false;
        }
        return true;
    };

    const validatePayment = () => {
        if (paymentMethod === 'credit-card') {
            if (!cardInfo.cardNumber || !cardInfo.cardName || !cardInfo.expiry || !cardInfo.cvv) {
                Alert.alert('Lỗi', 'Vui lòng điền đầy đủ thông tin thẻ!');
                return false;
            }
        }
        // Có thể thêm validation cho các phương thức khác ở đây nếu cần
        return true;
    };

    // Hàm setStep với validation
    // Đã thêm 'review' vào kiểu dữ liệu của newStep để sửa lỗi TypeScript trước đó
    const handleSetStep = (newStep: 'shipping' | 'payment' | 'review') => {
        // Kiểm tra: Nếu muốn chuyển sang bước 'payment', phải validateShipping()
        if (newStep === 'payment' && !validateShipping()) {
            return;
        }

        // Kiểm tra: Nếu muốn chuyển sang bước 'review', phải validatePayment()
        if (newStep === 'review' && !validatePayment()) {
            return;
        }

        // Nếu các điều kiện xác thực (validation) được thông qua, tiến hành chuyển bước
        setStep(newStep);
    };


    const handleNext = () => {
        if (step === 'shipping') {
            // Chuyển từ shipping -> payment
            handleSetStep('payment');
        } else if (step === 'payment') {
            // Chuyển từ payment -> review
            handleSetStep('review');
        }
    };
const handlePlaceOrder = async () => {
  if (!currentUser) {
    Alert.alert('Lỗi', 'Vui lòng đăng nhập để đặt hàng');
    return;
  }

  setProcessing(true);
  await new Promise(resolve => setTimeout(resolve, 1500));

  const orderId = 'ORD' + Date.now();

  const newOrder = {
    id: orderId,
    date: new Date().toISOString(),
    userId: currentUser.id, // 🔥 DÒNG QUYẾT ĐỊNH
    items,
    total,
     status: 'processing' as const,
    paymentMethod,
    shippingInfo: {
      fullName: shippingInfo.fullName,
      phone: shippingInfo.phone,
      address: shippingInfo.address,
      city: shippingInfo.city,
      zipCode: shippingInfo.zipCode,
    },
  };

  // ✅ LƯU ĐƠN HÀNG
  addOrder(newOrder);

  setProcessing(false);
  onClearCart();
  onOrderComplete(orderId);
};

    // --- Render Functions for Steps ---

    const renderShippingStep = () => (
        <View style={styles.formContainer}>
            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Thông tin giao hàng</Text>
                <View style={styles.formGroup}>
                    <Text style={styles.label}>Họ và tên *</Text>
                    <TextInput
                        style={styles.input}
                        value={shippingInfo.fullName}
                        onChangeText={(text) => setShippingInfo({ ...shippingInfo, fullName: text })}
                        placeholder="Nguyễn Văn A"
                    />
                </View>

                <View style={styles.grid2Col}>
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Email *</Text>
                        <TextInput
                            style={styles.input}
                            value={shippingInfo.email}
                            onChangeText={(text) => setShippingInfo({ ...shippingInfo, email: text })}
                            placeholder="email@example.com"
                            keyboardType="email-address"
                        />
                    </View>
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Số điện thoại *</Text>
                        <TextInput
                            style={styles.input}
                            value={shippingInfo.phone}
                            onChangeText={(text) => setShippingInfo({ ...shippingInfo, phone: text })}
                            placeholder="0123456789"
                            keyboardType="phone-pad"
                        />
                    </View>
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Địa chỉ *</Text>
                    <TextInput
                        style={styles.input}
                        value={shippingInfo.address}
                        onChangeText={(text) => setShippingInfo({ ...shippingInfo, address: text })}
                        placeholder="Số nhà, tên đường"
                    />
                </View>

                <View style={styles.grid2Col}>
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Thành phố *</Text>
                        <TextInput
                            style={styles.input}
                            value={shippingInfo.city}
                            onChangeText={(text) => setShippingInfo({ ...shippingInfo, city: text })}
                            placeholder="Hồ Chí Minh"
                        />
                    </View>
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Mã bưu điện *</Text>
                        <TextInput
                            style={styles.input}
                            value={shippingInfo.zipCode}
                            onChangeText={(text) => setShippingInfo({ ...shippingInfo, zipCode: text })}
                            placeholder="700000"
                            keyboardType="numeric"
                        />
                    </View>
                </View>
            </View>
        </View>
    );

    const renderPaymentStep = () => (
        <View style={styles.formContainer}>
            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Phương thức thanh toán</Text>
                
                <View style={styles.paymentMethodsContainer}>
                    {/* Credit Card */}
                    <TouchableOpacity
                        onPress={() => setPaymentMethod('credit-card')}
                        style={[styles.paymentButton, paymentMethod === 'credit-card' && styles.paymentButtonActive]}
                    >
                        <CreditCard size={24} color={paymentMethod === 'credit-card' ? '#2563eb' : '#374151'} />
                        <View style={styles.paymentTextWrapper}>
                            <Text style={styles.paymentText}>Thẻ tín dụng / Ghi nợ</Text>
                            <Text style={styles.paymentSubText}>Visa, Mastercard, JCB</Text>
                        </View>
                    </TouchableOpacity>

                    {/* E-Wallet */}
                    <TouchableOpacity
                        onPress={() => setPaymentMethod('e-wallet')}
                        style={[styles.paymentButton, paymentMethod === 'e-wallet' && styles.paymentButtonActive]}
                    >
                        <Wallet size={24} color={paymentMethod === 'e-wallet' ? '#2563eb' : '#374151'} />
                        <View style={styles.paymentTextWrapper}>
                            <Text style={styles.paymentText}>Ví điện tử</Text>
                            <Text style={styles.paymentSubText}>MoMo, ZaloPay, VNPay</Text>
                        </View>
                    </TouchableOpacity>

                    {/* Bank Transfer */}
                    <TouchableOpacity
                        onPress={() => setPaymentMethod('bank-transfer')}
                        style={[styles.paymentButton, paymentMethod === 'bank-transfer' && styles.paymentButtonActive]}
                    >
                        <Building2 size={24} color={paymentMethod === 'bank-transfer' ? '#2563eb' : '#374151'} />
                        <View style={styles.paymentTextWrapper}>
                            <Text style={styles.paymentText}>Chuyển khoản ngân hàng</Text>
                            <Text style={styles.paymentSubText}>Chuyển khoản trực tiếp</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {paymentMethod === 'credit-card' && (
                    <View style={styles.cardInfoContainer}>
                        <View style={styles.formGroup}>
                            <Text style={styles.label}>Số thẻ *</Text>
                            <TextInput
                                style={styles.input}
                                value={cardInfo.cardNumber.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim()} // Định dạng 4 số
                                onChangeText={(text) => setCardInfo({ ...cardInfo, cardNumber: text })}
                                placeholder="1234 5678 9012 3456"
                                keyboardType="numeric"
                                maxLength={19}
                            />
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.label}>Tên trên thẻ *</Text>
                            <TextInput
                                style={styles.input}
                                value={cardInfo.cardName}
                                onChangeText={(text) => setCardInfo({ ...cardInfo, cardName: text })}
                                placeholder="NGUYEN VAN A"
                            />
                        </View>

                        <View style={styles.grid2Col}>
                            <View style={styles.formGroup}>
                                <Text style={styles.label}>Ngày hết hạn *</Text>
                                <TextInput
                                    style={styles.input}
                                    value={cardInfo.expiry}
                                    onChangeText={(text) => setCardInfo({ ...cardInfo, expiry: text })}
                                    placeholder="MM/YY"
                                    maxLength={5}
                                />
                            </View>
                            <View style={styles.formGroup}>
                                <Text style={styles.label}>CVV *</Text>
                                <TextInput
                                    style={styles.input}
                                    value={cardInfo.cvv}
                                    onChangeText={(text) => setCardInfo({ ...cardInfo, cvv: text })}
                                    placeholder="123"
                                    keyboardType="numeric"
                                    maxLength={3}
                                />
                            </View>
                        </View>
                    </View>
                )}
            </View>
        </View>
    );

    const renderReviewStep = () => (
        <View style={styles.formContainer}>
            {/* Shipping Info Review */}
            <View style={styles.card}>
                <View style={styles.reviewHeader}>
                    <Text style={styles.sectionTitle}>Thông tin giao hàng</Text>
                    {/* SỬA: Dùng handleSetStep */}
                    <TouchableOpacity onPress={() => handleSetStep('shipping')}>
                        <Text style={styles.editButtonText}>Sửa</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.reviewDetails}>
                    <Text style={styles.reviewText}>{shippingInfo.fullName}</Text>
                    <Text style={styles.reviewSubText}>{shippingInfo.email}</Text>
                    <Text style={styles.reviewSubText}>{shippingInfo.phone}</Text>
                    <Text style={styles.reviewSubText}>{shippingInfo.address}</Text>
                    <Text style={styles.reviewSubText}>{shippingInfo.city}, {shippingInfo.zipCode}</Text>
                </View>
            </View>

            {/* Payment Method Review */}
            <View style={styles.card}>
                <View style={styles.reviewHeader}>
                    <Text style={styles.sectionTitle}>Phương thức thanh toán</Text>
                    {/* SỬA: Dùng handleSetStep */}
                    <TouchableOpacity onPress={() => handleSetStep('payment')}>
                        <Text style={styles.editButtonText}>Sửa</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.paymentReviewDetails}>
                    {paymentMethod === 'credit-card' && (
                        <>
                            <CreditCard size={24} color="#374151" />
                            <View>
                                <Text style={styles.reviewText}>Thẻ tín dụng / Ghi nợ</Text>
                                {cardInfo.cardNumber && (
                                    <Text style={styles.reviewSubText}>•••• {cardInfo.cardNumber.slice(-4)}</Text>
                                )}
                            </View>
                        </>
                    )}
                    {paymentMethod === 'e-wallet' && (
                        <>
                            <Wallet size={24} color="#374151" />
                            <Text style={styles.reviewText}>Ví điện tử</Text>
                        </>
                    )}
                    {paymentMethod === 'bank-transfer' && (
                        <>
                            <Building2 size={24} color="#374151" />
                            <Text style={styles.reviewText}>Chuyển khoản ngân hàng</Text>
                        </>
                    )}
                </View>
            </View>

            {/* Order Items */}
            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Đơn hàng của bạn</Text>
                <View style={styles.orderItemsList}>
                    {items.map((item, index) => (
                        <View 
                            key={`${item.phone.id}-${item.selectedColor}`} 
                            style={[styles.orderItem, index < items.length - 1 && styles.orderItemSeparator]}
                        >
                            <ImageWithFallback
                                src={item.phone.image}
                                alt={item.phone.name}
                                style={styles.orderItemImage}
                            />
                            <View style={styles.orderItemDetails}>
                                <Text style={styles.orderItemName} numberOfLines={1}>{item.phone.name}</Text>
                                <Text style={styles.orderItemSubText}>{item.selectedColor}</Text>
                                <Text style={styles.orderItemSubText}>Số lượng: {item.quantity}</Text>
                            </View>
                            <View style={styles.orderItemPriceWrapper}>
                                <Text style={styles.orderItemPrice}>{formatCurrency(item.phone.price * item.quantity)}</Text>
                            </View>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.fullScreen}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerContent}>
                    <TouchableOpacity
                        onPress={onBack}
                        style={styles.backButton}
                    >
                        <ArrowLeft size={24} color="#000" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Thanh toán</Text>
                </View>

                {/* Progress Steps */}
                <View style={styles.progressSteps}>
                    {/* Step 1: Thông tin */}
                  <View style={styles.progressStepItem}>
    {/* Logic đã được đơn giản hóa: Nếu không phải 'shipping' (nghĩa là đã hoàn thành), thì là Green */}
    <View style={[styles.progressCircle, step === 'shipping' ? styles.circleBlue : styles.circleGreen]}>
        {/* Logic nội dung vẫn giữ nguyên, nếu đang là 'shipping' hiển thị '1', ngược lại hiển thị tích */}
        <Text style={styles.progressText}>{step === 'shipping' ? '1' : <CheckCircle2 size={20} color="white" />}</Text>
    </View>
    {/* Logic Text đã được đơn giản hóa: Nếu không phải 'shipping' (nghĩa là đã hoàn thành), thì là textGreen */}
    <Text style={[styles.progressLabel, step === 'shipping' ? styles.textBlue : styles.textGreen]}>Thông tin</Text>
</View>
                    
                    <View style={[styles.progressBar, step !== 'shipping' ? styles.barGreen : styles.barGray]} />
                    
                    {/* Step 2: Thanh toán */}
                    <View style={styles.progressStepItemCenter}>
                        <View style={[styles.progressCircle, 
                            step === 'review' ? styles.circleGreen : 
                            step === 'payment' ? styles.circleBlue : styles.circleGray]}>
                            {step === 'review' ? 
                                <CheckCircle2 size={20} color="white" /> : 
                                step === 'payment' ? 
                                <Text style={styles.progressText}>2</Text> : 
                                <Text style={styles.progressText}>2</Text>
                            }
                        </View>
                        <Text style={[styles.progressLabel, 
                            step === 'review' ? styles.textGreen : 
                            step === 'payment' ? styles.textBlue : styles.textGray]}>Thanh toán</Text>
                    </View>
                    
                    <View style={[styles.progressBar, step === 'review' ? styles.barGreen : styles.barGray]} />
                    
                    {/* Step 3: Xác nhận */}
                    <View style={styles.progressStepItemEnd}>
                        <View style={[styles.progressCircle, step === 'review' ? styles.circleBlue : styles.circleGray]}>
                            <Text style={styles.progressText}>3</Text>
                        </View>
                        <Text style={[styles.progressLabel, step === 'review' ? styles.textBlue : styles.textGray]}>Xác nhận</Text>
                    </View>
                </View>
            </View>

            {/* Content (Scrollable) */}
            <ScrollView style={styles.contentScroll} contentContainerStyle={styles.contentPadding}>
                {step === 'shipping' && renderShippingStep()}
                {step === 'payment' && renderPaymentStep()}
                {step === 'review' && renderReviewStep()}
            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <View style={styles.footerContent}>
                    {/* Price Summary */}
                    <View style={styles.summaryContainer}>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Tạm tính</Text>
                            <Text style={styles.summaryValue}>{formatCurrency(subtotal)}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Phí vận chuyển</Text>
                            <Text style={styles.summaryValue}>{formatCurrency(shipping)}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Thuế (10%)</Text>
                            <Text style={styles.summaryValue}>{formatCurrency(tax)}</Text>
                        </View>
                        <View style={[styles.summaryRow, styles.summaryTotalRow]}>
                            <Text style={styles.summaryTotalLabel}>Tổng cộng</Text>
                            <Text style={styles.summaryTotalValue}>{formatCurrency(total)}</Text>
                        </View>
                    </View>

                    {/* Action Buttons */}
                    <View style={styles.actionButtons}>
                        {step !== 'shipping' && (
                            <TouchableOpacity
                                // Đảm bảo quay lại bước trước mà không cần validation
                                onPress={() => setStep(step === 'review' ? 'payment' : 'shipping')}
                                style={styles.backActionButton}
                            >
                                <Text style={styles.backActionButtonText}>Quay lại</Text>
                            </TouchableOpacity>
                        )}
                        
                        {step !== 'review' ? (
                            <TouchableOpacity
                                onPress={handleNext}
                                style={[styles.nextActionButton, step === 'shipping' ? { flex: 1 } : {}]} // Tăng flex nếu chỉ có 1 nút
                                disabled={processing}
                            >
                                {processing ? <ActivityIndicator color="white" /> : <Text style={styles.nextActionButtonText}>Tiếp tục</Text>}
                            </TouchableOpacity>
                        ) : (
                            <TouchableOpacity
                                onPress={handlePlaceOrder}
                                style={styles.placeOrderButton}
                                disabled={processing}
                            >
                                {processing ? <ActivityIndicator color="white" /> : <Text style={styles.nextActionButtonText}>Đặt hàng</Text>}
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    fullScreen: {
        flex: 1,
        backgroundColor: '#f9fafb', // bg-gray-50
    },

    // --- Header & Steps ---
    header: {
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb', // border-gray-200
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16, // px-4 py-4
    },
    backButton: {
        padding: 8, // p-2
        borderRadius: 9999,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 12,
    },
    progressSteps: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingBottom: 16, // px-4 pb-4
    },
    
    // Progress Step Item
    progressStepItem: {
        flex: 1,
        alignItems: 'flex-start',
        flexDirection: 'row',
        gap: 8,
    },
    progressStepItemCenter: {
        flex: 1,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
    },
    progressStepItemEnd: {
        flex: 1,
        alignItems: 'flex-end',
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 8,
    },

    progressCircle: {
        width: 32, // w-8
        height: 32, // h-8
        borderRadius: 16, // rounded-full
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressText: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
    progressLabel: {
        fontSize: 12, // text-sm
    },
    progressBar: {
        height: 2, // h-0.5
        flex: 1,
        marginHorizontal: -8, // Kéo dài thanh ngang để nối các vòng tròn
    },
    
    // Progress Colors
    circleBlue: { backgroundColor: '#2563eb' }, // bg-blue-600
    textBlue: { color: '#2563eb' },
    circleGreen: { backgroundColor: '#10b981' }, // bg-green-600
    textGreen: { color: '#10b981' },
    circleDark: { backgroundColor: '#1f2937' }, // bg-gray-900
    textDark: { color: '#1f2937' },
    circleGray: { backgroundColor: '#d1d5db' }, // bg-gray-300
    textGray: { color: '#9ca3af' }, // text-gray-400
    barGreen: { backgroundColor: '#10b981' },
    barGray: { backgroundColor: '#d1d5db' },
    barDark: { backgroundColor: '#1f2937' },

    // --- Content ---
    contentScroll: {
        flex: 1,
    },
    contentPadding: {
        paddingHorizontal: 16,
        paddingVertical: 16,
        paddingBottom: 96, // Thêm padding dưới cùng để không bị che bởi Footer
        maxWidth: 768, // max-w-4xl
        alignSelf: 'center', // mx-auto
        width: '100%',
    },
    formContainer: {
        gap: 16, // space-y-4
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 12, // rounded-xl
        padding: 24, // p-6
        gap: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8, // mb-4
    },
    formGroup: {
        marginBottom: 8,
        gap: 8,
    },
    label: {
        fontSize: 12, // text-sm
        color: '#4b5563', // text-gray-600
        marginBottom: 4, // mb-2
    },
    input: {
        width: '100%',
        paddingHorizontal: 16, // px-4
        paddingVertical: 12, // py-3
        borderWidth: 1,
        borderColor: '#d1d5db', // border-gray-300
        borderRadius: 8, // rounded-lg
        backgroundColor: 'white',
    },
    grid2Col: {
        flexDirection: 'row',
        gap: 16, // gap-4
    },

    // --- Payment Step ---
    paymentMethodsContainer: {
        gap: 12, // space-y-3
        marginBottom: 24, // mb-6
    },
    paymentButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12, // gap-3
        width: '100%',
        padding: 16, // p-4
        borderWidth: 2,
        borderColor: '#e5e7eb', // border-gray-200
        borderRadius: 12, // rounded-xl
    },
    paymentButtonActive: {
        borderColor: '#2563eb', // border-blue-600
        backgroundColor: '#eff6ff', // bg-blue-50
    },
    paymentTextWrapper: {
        // 🚨 ĐÃ XÓA textAlign: 'left' để sửa lỗi TypeScript 🚨
    },
    paymentText: {
        fontSize: 16,
    },
    paymentSubText: {
        fontSize: 12, // text-sm
        color: '#6b7280', // text-gray-500
    },
    cardInfoContainer: {
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb', // border-gray-200
        gap: 16, // space-y-4
    },

    // --- Review Step ---
    reviewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16, // mb-4
    },
    editButtonText: {
        fontSize: 14, // text-sm
        color: '#2563eb', // text-blue-600
        textDecorationLine: 'underline',
    },
    reviewDetails: {
        gap: 8, // space-y-2
    },
    reviewText: {
        fontSize: 14, // text-sm
    },
    reviewSubText: {
        fontSize: 14,
        color: '#4b5563', // text-gray-600
    },
    paymentReviewDetails: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12, // gap-3
    },
    
    // Order Items Review
    orderItemsList: {
        gap: 12, // space-y-3
    },
    orderItem: {
        flexDirection: 'row',
        gap: 12, // gap-3
        paddingBottom: 12, // pb-3
    },
    orderItemSeparator: {
        borderBottomWidth: 1,
        borderBottomColor: '#f3f4f6', // border-gray-100
    },
    orderItemImage: {
        width: 64, // w-16
        height: 64, // h-16
        borderRadius: 8, // rounded-lg
        backgroundColor: '#f3f4f6', // bg-gray-100
    },
    orderItemDetails: {
        flex: 1,
        minWidth: 0,
        justifyContent: 'center',
    },
    orderItemName: {
        fontSize: 14, // text-sm
        overflow: 'hidden', // truncate
    },
    orderItemSubText: {
        fontSize: 12, // text-xs
        color: '#6b7280', // text-gray-500
    },
    orderItemPriceWrapper: {
        alignItems: 'flex-end',
        justifyContent: 'center',
    },
    orderItemPrice: {
        fontSize: 14, // text-sm
    },


    // --- Footer ---
    footer: {
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb', // border-gray-200
        padding: 16, // p-4
    },
    footerContent: {
        maxWidth: 768, // max-w-4xl
        alignSelf: 'center',
        width: '100%',
    },
    summaryContainer: {
        gap: 8, // space-y-2
        marginBottom: 16, // mb-4
        fontSize: 14, // text-sm
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    summaryLabel: {
        color: '#4b5563', // text-gray-600
    },
    summaryValue: {
        // default text style
    },
    summaryTotalRow: {
        paddingTop: 8, // pt-2
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb', // border-gray-200
    },
    summaryTotalLabel: {
        fontWeight: 'bold',
    },
    summaryTotalValue: {
        color: '#2563eb', // text-blue-600
        fontWeight: 'bold',
    },
    actionButtons: {
        flexDirection: 'row',
        gap: 12, // gap-3
    },
    backActionButton: {
        paddingHorizontal: 24, // px-6
        paddingVertical: 12, // py-3
        borderWidth: 1,
        borderColor: '#d1d5db', // border-gray-300
        borderRadius: 12, // rounded-xl
        // hover:bg-gray-50 transition-colors
    },
    backActionButtonText: {
        fontWeight: 'bold',
        color: '#1f2937',
    },
    nextActionButton: {
        flex: 1,
        backgroundColor: '#2563eb', // bg-blue-600
        paddingVertical: 12, // py-3
        borderRadius: 12, // rounded-xl
        alignItems: 'center',
        justifyContent: 'center',
        // hover:bg-blue-700
    },
    nextActionButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
    placeOrderButton: {
        flex: 1,
        backgroundColor: '#2563eb', // bg-blue-600
        paddingVertical: 12, // py-3
        borderRadius: 12, // rounded-xl
        alignItems: 'center',
        justifyContent: 'center',
    }
});