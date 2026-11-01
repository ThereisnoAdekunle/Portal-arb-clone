"use client";

import { createContext, useContext, useState } from "react";

interface WalletContextType {
  isConnected: boolean;
  address: string | null;
  connect: (address: string) => void;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextType>({
  isConnected: false,
  address: null,
  connect: () => {},
  disconnect: () => {},
});

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);

  const connect = (newAddress: string) => setAddress(newAddress);
  const disconnect = () => setAddress(null);

  return (
    <WalletContext.Provider value={{ isConnected: !!address, address, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
}

export const useWallet = () => useContext(WalletContext);