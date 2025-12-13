import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// Giả định dùng lucide-react-native
import { CheckCircle2, Package, Home } from 'lucide-react-native'; 

interface OrderSuccessProps {
    orderId: string;
    onBackToHome: () => void;
    onViewOrders: () => void;
}

// Lưu ý: Đã loại bỏ hoàn toàn thư viện 'motion/react' vì nó không tương thích với React Native.
// Nếu muốn có hoạt ảnh, bạn sẽ phải thay thế bằng React Native's Animated API.

export function OrderSuccess({ orderId, onBackToHome, onViewOrders }: OrderSuccessProps) {
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                
                {/* Check Icon Wrapper */}
                <View style={styles.iconWrapper}>
                    <CheckCircle2 size={48} color="#059669" /> {/* w-12 h-12 text-green-600 */}
                </View>

                {/* Content */}
                <View style={{ alignItems: 'center' }}>
                    <Text style={styles.title}>Đặt hàng thành công! 🎉</Text>
                    <Text style={styles.description}>
                        Cảm ơn bạn đã mua hàng. Đơn hàng của bạn đang được xử lý.
                    </Text>

                    {/* Order ID Box */}
                    <View style={styles.orderIdBox}>
                        <Text style={styles.orderIdLabel}>Mã đơn hàng</Text>
                        <Text style={styles.orderIdText}>{orderId}</Text>
                    </View>

                    {/* Buttons */}
                    <View style={styles.buttonGroup}>
                        <TouchableOpacity
                            onPress={onViewOrders}
                            style={[styles.button, styles.primaryButton]}
                        >
                            <Package size={20} color="white" />
                            <Text style={styles.primaryButtonText}>Xem đơn hàng</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={onBackToHome}
                            style={[styles.button, styles.secondaryButton]}
                        >
                            <Home size={20} color="#374151" />
                            <Text style={styles.secondaryButtonText}>Về trang chủ</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#f9fafb', // bg-gray-50
        zIndex: 50,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16, // p-4
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 16, // rounded-2xl
        padding: 32, // p-8
        maxWidth: 400, // max-w-md
        width: '100%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    iconWrapper: {
        width: 80, // w-20
        height: 80, // h-20
        backgroundColor: '#dcfce7', // bg-green-100
        borderRadius: 40, // rounded-full
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24, // mb-6
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 8, // mb-2
        textAlign: 'center',
    },
    description: {
        color: '#4b5563', // text-gray-600
        marginBottom: 24, // mb-6
        textAlign: 'center',
    },
    orderIdBox: {
        backgroundColor: '#f9fafb', // bg-gray-50
        borderRadius: 12, // rounded-xl
        padding: 16, // p-4
        marginBottom: 24, // mb-6
        alignSelf: 'stretch', // Đảm bảo nó rộng bằng container cha
    },
    orderIdLabel: {
        fontSize: 14, // text-sm
        color: '#4b5563', // text-gray-600
        marginBottom: 4, // mb-1
    },
    orderIdText: {
        color: '#2563eb', // text-blue-600
        fontWeight: 'bold',
        fontSize: 16,
    },
    buttonGroup: {
        rowGap: 12, // space-y-3
        width: '100%', // Đảm bảo buttonGroup chiếm hết chiều rộng
    },
    button: {
        width: '100%',
        paddingVertical: 12, // py-3
        borderRadius: 12, // rounded-xl
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8, // gap-2
    },
    primaryButton: {
        backgroundColor: '#2563eb', // bg-blue-600
        // hover:bg-blue-700
    },
    primaryButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    secondaryButton: {
        borderWidth: 1,
        borderColor: '#d1d5db', // border border-gray-300
        // hover:bg-gray-50
    },
    secondaryButtonText: {
        color: '#374151', // Màu chữ mặc định (đen/xám đậm)
        fontSize: 16,
        fontWeight: '500',
    }
});