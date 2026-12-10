import { createContext, useContext, useState } from "react";

const Web3Context = createContext(null);

/**
 * MetaMask Wallet Connection, Balance, and Network Guard
 */
export function Web3Provider({ children }) {
  const [account, setAccount] = useState(null);
  const [chainId, setChainId] = useState(null);

  async function connectWallet() {
    // Pending: Initialize ethers.BrowserProvider(window.ethereum),
    // expose signer & balance, attach accountsChanged/chainChanged listeners,
    // and enforce VITE_TARGET_CHAIN_ID Network Guard.
    if (!window.ethereum) {
      alert("Please install MetaMask to use TrustBid.");
      return;
    }
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    setAccount(accounts[0] || null);
  }

  return (
    <Web3Context.Provider value={{ account, chainId, setChainId, connectWallet }}>
      {children}
    </Web3Context.Provider>
  );
}

export function useWeb3() {
  return useContext(Web3Context);
}
