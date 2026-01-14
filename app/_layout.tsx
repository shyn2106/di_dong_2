// import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
// import { Stack } from 'expo-router';
// import { StatusBar } from 'expo-status-bar';
// import 'react-native-reanimated';

// import { useColorScheme } from '@/hooks/use-color-scheme';

// export const unstable_settings = {
//   anchor: '(tabs)',
// };

// export default function RootLayout() {
//   const colorScheme = useColorScheme();

//   return (
//     <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
//       <Stack>
//         <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
//         <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
//          {/* ✅ THÊM DÒNG NÀY */}
//   <Stack.Screen
//     name="compare"
//     options={{ title: 'So sánh sản phẩm' }}
//   />

//       </Stack>
//       <StatusBar style="auto" />
//     </ThemeProvider>
//   );
// }

// import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
// import { Stack } from 'expo-router';
// import { StatusBar } from 'expo-status-bar';
// import 'react-native-reanimated';

// import { useColorScheme } from '@/hooks/use-color-scheme';
// import { ECommerceProvider } from '@/src/context/ECommerceContext'; // 👈 BẮT BUỘC

// export const unstable_settings = {
//   anchor: '(tabs)',
// };

// export default function RootLayout() {
//   const colorScheme = useColorScheme();

//   return (
//     <ECommerceProvider>
//       <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
//         <Stack>
//           {/* Tabs là root */}
//           <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

//           {/* Modal nếu có */}
//           <Stack.Screen
//             name="modal"
//             options={{ presentation: 'modal', title: 'Modal' }}
//           />
//         </Stack>

//         <StatusBar style="auto" />
//       </ThemeProvider>
//     </ECommerceProvider>
//   );
// }
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { ECommerceProvider } from '@/src/context/ECommerceContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ECommerceProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="compare"
            options={{ title: 'So sánh sản phẩm' }}
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </ECommerceProvider>
  );
}
