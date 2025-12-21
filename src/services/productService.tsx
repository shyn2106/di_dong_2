import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { Phone } from '../data/dummyData';

// map dữ liệu firestore → Phone
const mapProduct = (doc: any): Phone => {
  const data = doc.data();

  return {
    id: doc.id,
    name: data.name,
    brand: data.brand,
    price: data.price,
    image: data.image,
    description: data.description ?? '',
    colors: data.colors ?? ['black'],

    specs: {
      screen: data.specs?.screen ?? 'Updating',
      ram: data.specs?.ram ?? 'Updating',
      storage: data.specs?.storage ?? 'Updating',
      battery: data.specs?.battery ?? 'Updating',
      camera: data.specs?.camera ?? 'Updating',
    }
  };
};

// 🔥 LẤY DANH SÁCH SẢN PHẨM
export const getProducts = async (): Promise<Phone[]> => {
  const snapshot = await getDocs(collection(db, 'products'));
  return snapshot.docs.map(mapProduct);
};
