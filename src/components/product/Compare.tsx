// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
// import { X } from 'lucide-react-native'; 

// // Import types
// import { Phone } from '../../data/dummyData'; 

// const ImageWithFallback = Image; 

// const { width, height } = Dimensions.get('window');

// // Hàm ánh xạ màu sắc từ tên sang mã hex
// const getColorHex = (colorName: string): string => {
//     const lowerCaseColor = colorName.toLowerCase();
    
//     if (lowerCaseColor.includes('black')) return '#000';
//     if (lowerCaseColor.includes('white') || lowerCaseColor.includes('porcelain')) return '#fff';
//     if (lowerCaseColor.includes('blue')) return '#0ea5e9';
//     if (lowerCaseColor.includes('gray') || lowerCaseColor.includes('titanium')) return '#6b7280';
//     if (lowerCaseColor.includes('violet') || lowerCaseColor.includes('purple')) return '#a855f7';
//     if (lowerCaseColor.includes('yellow') || lowerCaseColor.includes('gold')) return '#fbbf24';
//     if (lowerCaseColor.includes('green') || lowerCaseColor.includes('emerald')) return '#10b981';
//     if (lowerCaseColor.includes('pink')) return '#ec4899';
//     if (lowerCaseColor.includes('bay')) return '#06b6d4';
//     return '#94a3b8'; 
// };

// interface CompareProps {
//     items: Phone[];
//     onClose: () => void;
//     onRemove: (phoneId: string) => void;
// }

// // Sub-component cho hàng thông số kỹ thuật
// const SpecRow = ({ label, value }: { label: string, value: string }) => (
//     <View style={styles.specRow}>
//         <Text style={styles.specLabel}>{label}</Text>
//         <Text style={styles.specValue}>{value}</Text>
//     </View>
// );


// export function Compare({ items, onClose, onRemove }: CompareProps) {
    
//     // Logic render khi không có sản phẩm
//     if (items.length === 0) {
//         return (
//             <View style={styles.modalContainer}>
//                 <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />
//                 <View style={styles.modalEmpty}>
//                     <View style={styles.header}>
//                         <Text style={styles.headerText}>So sánh điện thoại</Text>
//                         <TouchableOpacity onPress={onClose} style={styles.closeButton}>
//                             <X size={24} color="#333" />
//                         </TouchableOpacity>
//                     </View>
//                     <View style={styles.emptyContent}>
//                         <Text style={styles.emptyText}>Chưa có sản phẩm để so sánh</Text>
//                     </View>
//                 </View>
//             </View>
//         );
//     }
    
//     // Logic render khi có sản phẩm
    
//     const gap = 16; // gap-4 (Khoảng cách giữa các cột và hàng)

//     // Tính toán số cột (1 cột cho màn hình nhỏ, 2 cột cho màn hình trung bình, 3 cột cho màn hình lớn)
//     let columnCount = 1;
//     if (width >= 768) {
//         columnCount = items.length >= 2 ? 2 : 1;
//     }
//     if (width >= 1024) {
//         columnCount = items.length >= 3 ? 3 : items.length >= 2 ? 2 : 1;
//     }
    
//     // Chiều rộng khả dụng cho các thẻ (Trừ padding 16px*2)
//     const containerPadding = 16 * 2;
//     const effectiveWidth = width * 0.92 - containerPadding; 
    
//     // Chiều rộng thẻ: (Tổng chiều rộng - Khoảng cách giữa các cột) / Số cột
//     const cardWidth = (effectiveWidth - (columnCount - 1) * gap) / columnCount;

//     return (
//         <View style={styles.modalContainer}>
//             {/* Backdrop */}
//             <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />

//             {/* Modal */}
//             <View style={styles.modalFull}>
//                 {/* Header */}
//                 <View style={styles.header}>
//                     <Text style={styles.headerText}>So sánh điện thoại ({items.length})</Text>
//                     <TouchableOpacity onPress={onClose} style={styles.closeButton}>
//                         <X size={24} color="#333" />
//                     </TouchableOpacity>
//                 </View>

//                 {/* Content */}
//                 <ScrollView style={styles.contentScroll}>
//                     <View style={styles.contentPadding}>
//                         {/* Grid: Sử dụng flexWrap và columnGap/rowGap */}
//                         <View style={[styles.gridContainer, { columnGap: gap, rowGap: gap }]}>
//                             {items.map((phone) => (
//                                 <View 
//                                     key={phone.id} 
//                                     style={[
//                                         styles.compareCard, 
//                                         { width: cardWidth } // Áp dụng chiều rộng đã tính
//                                     ]}
//                                 >
//                                     {/* Image */}
//                                     <View style={styles.imageSection}>
//                                         <View style={styles.imageWrapper}>
//                                             <ImageWithFallback
//                                                 source={{ uri: phone.image }}
//                                                 style={styles.cardImage}
//                                                 resizeMode="cover"
//                                             />
//                                         </View>
//                                         <TouchableOpacity
//                                             onPress={() => onRemove(phone.id)}
//                                             style={styles.removeButton}
//                                         >
//                                             <X size={16} color="#333" />
//                                         </TouchableOpacity>
//                                     </View>

//                                     {/* Info */}
//                                     <View style={styles.infoSection}>
//                                         <View style={styles.infoBlock}>
//                                             <Text style={styles.brandText}>{phone.brand}</Text>
//                                             <Text style={styles.nameText}>{phone.name}</Text>
//                                             <Text style={styles.priceText}>
//                                                 ${phone.price.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
//                                             </Text>
//                                         </View>

//                                         {/* Specs */}
//                                         <View style={styles.specsList}>
//                                             <SpecRow label="Màn hình" value={phone.specs.screen} />
//                                             <SpecRow label="Bộ nhớ" value={phone.specs.storage} />
//                                             <SpecRow label="RAM" value={phone.specs.ram} />
//                                             <SpecRow label="Camera" value={phone.specs.camera} />
//                                             <SpecRow label="Pin" value={phone.specs.battery} />
//                                         </View>

//                                         {/* Colors */}
//                                         <View style={styles.colorDotsContainer}>
//                                             {phone.colors.slice(0, 5).map((color, index) => (
//                                                 <View
//                                                     key={index}
//                                                     style={[
//                                                         styles.colorDot,
//                                                         { backgroundColor: getColorHex(color) }
//                                                     ]}
//                                                 />
//                                             ))}
//                                             {phone.colors.length > 5 && (
//                                                 <Text style={styles.moreColorsText}>+{phone.colors.length - 5}</Text>
//                                             )}
//                                         </View>
//                                     </View>
//                                 </View>
//                             ))}
//                         </View>
//                     </View>
//                 </ScrollView>
//             </View>
//         </View>
//     );
// }


// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f3f4f6',
//   },

//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     backgroundColor: '#ffffff',
//     borderBottomWidth: 1,
//     borderBottomColor: '#e5e7eb',
//     elevation: 2,
//   },

//   headerText: {
//     fontSize: 18,
//     fontWeight: '700',
//     color: '#111827',
//   },

//   content: {
//     padding: 14,
//   },

//   compareCard: {
//     backgroundColor: '#ffffff',
//     borderRadius: 18,
//     marginBottom: 18,
//     overflow: 'hidden',
//     elevation: 4,
//   },

//   imageWrapper: {
//     width: '100%',
//     height: 240,
//     backgroundColor: '#f9fafb',
//   },

//   cardImage: {
//     width: '100%',
//     height: '100%',
//     resizeMode: 'contain',
//   },

//   removeButton: {
//     position: 'absolute',
//     top: 12,
//     right: 12,
//     backgroundColor: '#ffffff',
//     padding: 8,
//     borderRadius: 999,
//     elevation: 5,
//   },

//   infoSection: {
//     padding: 16,
//   },

//   brandText: {
//     fontSize: 12,
//     color: '#6b7280',
//     marginBottom: 2,
//     textTransform: 'uppercase',
//   },

//   nameText: {
//     fontSize: 17,
//     fontWeight: '600',
//     color: '#111827',
//     marginBottom: 6,
//   },

//   priceText: {
//     fontSize: 20,
//     fontWeight: '700',
//     color: '#ef4444',
//     marginBottom: 10,
//   },

//   specsList: {
//     borderTopWidth: 1,
//     borderTopColor: '#e5e7eb',
//     paddingTop: 10,
//     gap: 8,
//   },

//   specRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },

//   specLabel: {
//     fontSize: 14,
//     color: '#6b7280',
//   },

//   specValue: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#111827',
//   },

//   colorDotsContainer: {
//     flexDirection: 'row',
//     marginTop: 14,
//     gap: 8,
//     alignItems: 'center',
//   },

//   colorDot: {
//     width: 20,
//     height: 20,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#d1d5db',
//   },
// });
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { X } from 'lucide-react-native';
import { Phone } from '../../data/dummyData';

interface CompareProps {
  items: Phone[];
  onClose: () => void;
  onRemove: (phoneId: string) => void;
}

/* Map màu */
const getColorHex = (colorName: string): string => {
  const c = colorName.toLowerCase();
  if (c.includes('black')) return '#000';
  if (c.includes('white')) return '#fff';
  if (c.includes('blue')) return '#0ea5e9';
  if (c.includes('gray') || c.includes('titanium')) return '#6b7280';
  if (c.includes('purple') || c.includes('violet')) return '#a855f7';
  if (c.includes('gold') || c.includes('yellow')) return '#fbbf24';
  if (c.includes('green')) return '#10b981';
  if (c.includes('pink')) return '#ec4899';
  return '#94a3b8';
};

/* Hàng thông số */
const SpecRow = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.specRow}>
    <Text style={styles.specLabel}>{label}</Text>
    <Text style={styles.specValue}>{value}</Text>
  </View>
);

export default function Compare({ items, onClose, onRemove }: CompareProps) {
  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerText}>
          So sánh sản phẩm ({items.length})
        </Text>
        <TouchableOpacity onPress={onClose}>
          <X size={22} color="#111827" />
        </TouchableOpacity>
      </View>

      {/* EMPTY */}
      {items.length < 2 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>Chưa đủ sản phẩm</Text>
          <Text style={styles.emptyText}>
            Thêm ít nhất 2 sản phẩm để so sánh
          </Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          {items.map(phone => (
            <View key={phone.id} style={styles.card}>
              {/* IMAGE */}
              <View style={styles.imageWrapper}>
                <Image
                  source={{ uri: phone.image }}
                  style={styles.image}
                />
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => onRemove(phone.id)}
                >
                  <X size={16} color="#111827" />
                </TouchableOpacity>
              </View>

              {/* INFO */}
              <View style={styles.info}>
                <Text style={styles.brand}>{phone.brand}</Text>
                <Text style={styles.name}>{phone.name}</Text>
                <Text style={styles.price}>
                  ${phone.price.toLocaleString()}
                </Text>

                <View style={styles.specs}>
                  <SpecRow label="Màn hình" value={phone.specs.screen} />
                  <SpecRow label="RAM" value={phone.specs.ram} />
                  <SpecRow label="Bộ nhớ" value={phone.specs.storage} />
                  <SpecRow label="Pin" value={phone.specs.battery} />
                </View>

                <View style={styles.colors}>
                  {phone.colors.map((c, i) => (
                    <View
                      key={i}
                      style={[
                        styles.colorDot,
                        { backgroundColor: getColorHex(c) },
                      ]}
                    />
                  ))}
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },

  header: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },

  emptyBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },

  emptyText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },

  content: {
    padding: 16,
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 4,
  },

  imageWrapper: {
    height: 220,
    backgroundColor: '#f9fafb',
  },

  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },

  removeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#ffffff',
    padding: 6,
    borderRadius: 999,
    elevation: 4,
  },

  info: {
    padding: 16,
  },

  brand: {
    fontSize: 12,
    color: '#6b7280',
    textTransform: 'uppercase',
  },

  name: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
    marginVertical: 4,
  },

  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10b981',
    marginBottom: 10,
  },

  specs: {
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 10,
    gap: 8,
  },

  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  specLabel: {
    fontSize: 14,
    color: '#6b7280',
  },

  specValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },

  colors: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 12,
  },

  colorDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
});
