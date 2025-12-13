import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
// Giả định dùng lucide-react-native
import { Search, X } from 'lucide-react-native'; 

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
    return (
        <View style={styles.container}>
            
            {/* Search Icon */}
            <Search size={20} color="#9ca3af" style={styles.searchIcon} /> 
            
            {/* Input Field */}
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChange}
                placeholder="Search for phones..."
                placeholderTextColor="#9ca3af" // text-gray-400
                // focus:ring-2 focus:ring-blue-600 focus:border-transparent không có sẵn trực tiếp
            />
            
            {/* Clear Button (X Icon) */}
            {value.length > 0 && (
                <TouchableOpacity
                    onPress={() => onChange('')}
                    style={styles.clearButton}
                >
                    <X size={16} color="#9ca3af" /> {/* w-4 h-4 text-gray-400 */}
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        width: '100%',
        justifyContent: 'center',
    },
    searchIcon: {
        position: 'absolute',
        left: 12, // left-3 (12px)
        zIndex: 1, // Đảm bảo icon nằm trên TextInput
    },
    input: {
        width: '100%',
        paddingLeft: 40, // pl-10 (40px)
        paddingRight: 40, // pr-10 (40px)
        paddingVertical: 12, // py-3
        height: 48, // Chiều cao cố định tương đương py-3
        borderRadius: 12, // rounded-xl
        borderWidth: 1,
        borderColor: '#e5e7eb', // border-gray-200
        backgroundColor: 'white',
        fontSize: 16,
    },
    clearButton: {
        position: 'absolute',
        right: 12, // right-3 (12px)
        padding: 4, // p-1
        borderRadius: 9999, // rounded-full
    },
    // Lưu ý: Hiệu ứng hover và focus styles (ring, border-transparent) không thể mô phỏng bằng StyleSheet.create
    // Chúng thường cần được xử lý bằng state hoặc thư viện hoạt ảnh (Animated API).
});