import React, { createContext, useContext, useState } from 'react';
import useECommerceState from '@/src/hooks/useECommerceState';

const ECommerceContext = createContext<any>(null);

export const ECommerceProvider = ({ children }: { children: React.ReactNode }) => {
  const store = useECommerceState();
  return (
    <ECommerceContext.Provider value={store}>
      {children}
    </ECommerceContext.Provider>
  );
};




export const useECommerce = () => {
  return useContext(ECommerceContext);
};
