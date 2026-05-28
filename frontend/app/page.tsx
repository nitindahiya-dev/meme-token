"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BrowserProvider,
  Contract,
  formatUnits,
  parseUnits,
} from "ethers";
import Image from "next/image";
import type { ReactNode } from "react";

declare global {
  interface Window {
    ethereum?: any;
    phantom?: any;
  }
}

type ChainKey = "sepolia" | "base";
type WalletType = "MetaMask" | "Phantom" | "";

type ChainConfig = {
  key: ChainKey;
  label: string;
  chainId: string;
  address: string;
  explorerBase: string;
  rpcUrl: string;
  nativeName: string;
  addParams: {
    chainId: string;
    chainName: string;
    nativeCurrency: {
      name: string;
      symbol: string;
      decimals: number;
    };
    rpcUrls: string[];
    blockExplorerUrls: string[];
  };
};

const CHAINS: Record<ChainKey, ChainConfig> = {
  sepolia: {
    key: "sepolia",
    label: "Ethereum Sepolia",
    chainId: "0xaa36a7",
    address: "0x665B5D2BaFF6853C4428641d1765C20C218bd960",
    explorerBase: "https://sepolia.etherscan.io",
    rpcUrl: "https://rpc.sepolia.org",
    nativeName: "Sepolia",
    addParams: {
      chainId: "0xaa36a7",
      chainName: "Ethereum Sepolia",
      nativeCurrency: {
        name: "Sepolia ETH",
        symbol: "ETH",
        decimals: 18,
      },
      rpcUrls: ["https://rpc.sepolia.org"],
      blockExplorerUrls: ["https://sepolia.etherscan.io"],
    },
  },
  base: {
    key: "base",
    label: "Base Sepolia",
    chainId: "0x14a34",
    address: "0xb4BAc41d3a18630bC564791A833a3b617797E38f",
    explorerBase: "https://sepolia.basescan.org",
    rpcUrl: "https://sepolia.base.org",
    nativeName: "Base Sepolia",
    addParams: {
      chainId: "0x14a34",
      chainName: "Base Sepolia",
      nativeCurrency: {
        name: "Base ETH",
        symbol: "ETH",
        decimals: 18,
      },
      rpcUrls: ["https://sepolia.base.org"],
      blockExplorerUrls: ["https://sepolia.basescan.org"],
    },
  },
};

const TOKEN_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function balanceOf(address) view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)",
];

const CoinIcon = () => (
  <svg
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
    />
    <path
      d="M12 6v12M9 9h6M9 15h6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M12 6c-1.5 0-3 1-3 3s1.5 3 3 3 3-1 3-3-1.5-3-3-3z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
    />
    <path
      d="M12 12c-1.5 0-3 1-3 3s1.5 3 3 3 3-1 3-3-1.5-3-3-3z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
    />
  </svg>
);

const SparkleIcon = () => (
  <svg
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z"
      fill="currentColor"
      fillOpacity="0.8"
    />
    <path
      d="M18 4L18.5 6.5L21 7L18.5 7.5L18 10L17.5 7.5L15 7L17.5 6.5L18 4Z"
      fill="currentColor"
      fillOpacity="0.6"
    />
    <path
      d="M6 14L6.5 16.5L9 17L6.5 17.5L6 20L5.5 17.5L3 17L5.5 16.5L6 14Z"
      fill="currentColor"
      fillOpacity="0.6"
    />
  </svg>
);

const ChartIcon = () => (
  <svg
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 17L8 12L12 16L21 7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 21h18"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const LinkIcon = () => (
  <svg
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CopyIcon = () => (
  <svg
    className="h-5 w-5"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="9"
      y="9"
      width="13"
      height="13"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const WalletIcon = () => (
  <svg
    className="mx-auto mb-2 h-12 w-12"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <rect
      x="16"
      y="10"
      width="6"
      height="4"
      rx="1"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M19 12h.01"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const MetaMaskIcon = () => (
  <svg
    className="h-8 w-8"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M5 3L9 7L5 11L3 7L5 3Z" fill="currentColor" fillOpacity="0.8" />
    <path d="M19 3L15 7L19 11L21 7L19 3Z" fill="currentColor" fillOpacity="0.8" />
    <path d="M9 7L12 11L9 15L7 11L9 7Z" fill="currentColor" fillOpacity="0.6" />
    <path d="M15 7L12 11L15 15L17 11L15 7Z" fill="currentColor" fillOpacity="0.6" />
    <path d="M12 11L15 15L12 19L9 15L12 11Z" fill="currentColor" fillOpacity="0.4" />
    <path d="M9 15L7 19L12 21L17 19L15 15L12 19L9 15Z" fill="currentColor" fillOpacity="0.4" />
  </svg>
);

const PhantomIcon = () => (
  <svg
    className="h-8 w-8"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
    />
    <path
      d="M8 12h8M12 8v8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const RocketIcon = () => (
  <svg
    className="mx-auto mb-4 h-16 w-16"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2L15 7H9L12 2Z" fill="currentColor" fillOpacity="0.8" />
    <path d="M9 7L7 13L12 17L17 13L15 7H9Z" fill="currentColor" fillOpacity="0.6" />
    <path d="M5 13L3 18L7 16L5 13Z" fill="currentColor" fillOpacity="0.4" />
    <path d="M19 13L21 18L17 16L19 13Z" fill="currentColor" fillOpacity="0.4" />
    <path d="M12 17V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function Home() {
  const [selectedChain, setSelectedChain] = useState<ChainKey>("sepolia");
  const activeChain = CHAINS[selectedChain];

  const [wallet, setWallet] = useState("");
  const [walletType, setWalletType] = useState<WalletType>("");
  const [currentChainId, setCurrentChainId] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [balance, setBalance] = useState("0");
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [sending, setSending] = useState(false);
  const [txHash, setTxHash] = useState("");
  const [status, setStatus] = useState("");
  const [isSwitchingChain, setIsSwitchingChain] = useState(false);

  function getChainKeyFromChainId(chainIdHex?: string): ChainKey | "" {
    if (!chainIdHex) return "";
    const normalized = chainIdHex.toLowerCase();
    if (normalized === CHAINS.sepolia.chainId.toLowerCase()) return "sepolia";
    if (normalized === CHAINS.base.chainId.toLowerCase()) return "base";
    return "";
  }

  function getChainLabelFromChainId(chainIdHex?: string) {
    const key = getChainKeyFromChainId(chainIdHex);
    return key ? CHAINS[key].label : "Unsupported Network";
  }

  function getExplorerBaseFromChain(chain: ChainKey) {
    return CHAINS[chain].explorerBase;
  }

  function getTokenAddressFromChain(chain: ChainKey) {
    return CHAINS[chain].address;
  }

  async function getInjectedProvider(prefer?: "MetaMask" | "Phantom") {
    const injected = window.ethereum;
    const providers = injected?.providers;

    if (prefer === "MetaMask") {
      if (providers?.length) {
        return providers.find((p: any) => p.isMetaMask) || null;
      }
      if (injected?.isMetaMask) return injected;
      return null;
    }

    if (prefer === "Phantom") {
      if (providers?.length) {
        return providers.find((p: any) => p.isPhantom) || null;
      }
      if (window.phantom?.ethereum) return window.phantom.ethereum;
      return null;
    }

    if (providers?.length) {
      return providers.find((p: any) => p.isMetaMask) || providers[0] || null;
    }

    return injected || null;
  }

  async function getEthersProviderFromWallet(type?: WalletType) {
    if (type === "Phantom") {
      const phantom = await getInjectedProvider("Phantom");
      if (!phantom) return null;
      return new BrowserProvider(phantom);
    }

    const metamask = await getInjectedProvider("MetaMask");
    if (!metamask) return null;
    return new BrowserProvider(metamask);
  }

  function setNetworkStatusFromChainId(chainIdHex: string) {
    const chainKey = getChainKeyFromChainId(chainIdHex);
    if (chainKey) {
      setStatus(`Connected to ${CHAINS[chainKey].label}`);
    } else {
      setStatus("Connected to unsupported network");
    }
  }

  async function switchNetwork(chain: ChainKey) {
    const providerSource =
      walletType === "Phantom"
        ? await getInjectedProvider("Phantom")
        : await getInjectedProvider("MetaMask");

    if (!providerSource?.request) return false;

    try {
      setIsSwitchingChain(true);

      await providerSource.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: CHAINS[chain].chainId }],
      });

      const provider = new BrowserProvider(providerSource);
      const net = await provider.getNetwork();
      const chainHex = `0x${net.chainId.toString(16)}`;

      setCurrentChainId(chainHex);
      setNetworkStatusFromChainId(chainHex);

      if (wallet) {
        await fetchBalance(wallet, provider, chain);
      }

      return true;
    } catch (err: any) {
      console.log(err);

      if (err?.code === 4902) {
        try {
          await providerSource.request({
            method: "wallet_addEthereumChain",
            params: [CHAINS[chain].addParams],
          });

          await providerSource.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: CHAINS[chain].chainId }],
          });

          const provider = new BrowserProvider(providerSource);
          const net = await provider.getNetwork();
          const chainHex = `0x${net.chainId.toString(16)}`;

          setCurrentChainId(chainHex);
          setNetworkStatusFromChainId(chainHex);

          if (wallet) {
            await fetchBalance(wallet, provider, chain);
          }

          setStatus(`Added and switched to ${CHAINS[chain].label}`);
          return true;
        } catch (addErr) {
          console.log(addErr);
          setStatus(`Could not add ${CHAINS[chain].label} to wallet`);
          return false;
        }
      }

      setStatus(`Could not switch to ${CHAINS[chain].label}`);
      return false;
    } finally {
      setIsSwitchingChain(false);
    }
  }

  async function fetchBalance(
    address?: string,
    providerOverride?: BrowserProvider,
    chain: ChainKey = selectedChain
  ) {
    try {
      const currentAddress = address || wallet;
      if (!currentAddress) return;

      const provider =
        providerOverride || (await getEthersProviderFromWallet(walletType));
      if (!provider) return;

      const tokenAddress = getTokenAddressFromChain(chain);
      const contract = new Contract(tokenAddress, TOKEN_ABI, provider);
      const decimals = await contract.decimals();
      const rawBalance = await contract.balanceOf(currentAddress);

      setBalance(formatUnits(rawBalance, decimals));
    } catch (err) {
      console.log(err);
      setBalance("0");
    }
  }

  async function connectMetaMask() {
    try {
      const metamask = await getInjectedProvider("MetaMask");

      if (!metamask) {
        alert("MetaMask not installed");
        return;
      }

      const provider = new BrowserProvider(metamask);
      const accounts = await provider.send("eth_requestAccounts", []);
      const net = await provider.getNetwork();
      const chainIdHex = `0x${net.chainId.toString(16)}`;
      const chainKey = getChainKeyFromChainId(chainIdHex) || selectedChain;

      setWallet(accounts[0]);
      setWalletType("MetaMask");
      setCurrentChainId(chainIdHex);
      setSelectedChain(chainKey);
      setNetworkStatusFromChainId(chainIdHex);
      setShowModal(false);

      const expectedChainId = CHAINS[selectedChain].chainId.toLowerCase();
      if (chainIdHex.toLowerCase() !== expectedChainId) {
        await switchNetwork(selectedChain);
      }

      await fetchBalance(accounts[0], provider, selectedChain);
    } catch (err) {
      console.log(err);
      setStatus("Connection failed");
    }
  }

  async function connectPhantom() {
    try {
      const phantom = await getInjectedProvider("Phantom");

      if (!phantom) {
        alert("Phantom not installed");
        return;
      }

      const provider = new BrowserProvider(phantom);
      const accounts = await provider.send("eth_requestAccounts", []);
      const net = await provider.getNetwork();
      const chainIdHex = `0x${net.chainId.toString(16)}`;
      const chainKey = getChainKeyFromChainId(chainIdHex) || selectedChain;

      setWallet(accounts[0]);
      setWalletType("Phantom");
      setCurrentChainId(chainIdHex);
      setSelectedChain(chainKey);
      setNetworkStatusFromChainId(chainIdHex);
      setShowModal(false);

      await fetchBalance(accounts[0], provider, chainKey);
    } catch (err) {
      console.log(err);
      setStatus("Connection failed");
    }
  }

  async function autoReconnect() {
    try {
      const metamask = await getInjectedProvider("MetaMask");
      if (!metamask) return;

      const provider = new BrowserProvider(metamask);
      const accounts = await provider.send("eth_accounts", []);

      if (accounts.length) {
        const net = await provider.getNetwork();
        const chainIdHex = `0x${net.chainId.toString(16)}`;
        const chainKey = getChainKeyFromChainId(chainIdHex) || selectedChain;

        setWallet(accounts[0]);
        setWalletType("MetaMask");
        setCurrentChainId(chainIdHex);
        setSelectedChain(chainKey);
        setNetworkStatusFromChainId(chainIdHex);

        await fetchBalance(accounts[0], provider, chainKey);
      }
    } catch (err) {
      console.log(err);
    }
  }

  async function sendTokens() {
    try {
      if (!wallet) {
        setStatus("Connect wallet first");
        return;
      }

      if (walletType !== "MetaMask") {
        setStatus("Transfers enabled only with MetaMask");
        return;
      }

      if (!recipient.trim() || !amount.trim()) {
        setStatus("Enter recipient and amount");
        return;
      }

      if (!recipient.startsWith("0x") || recipient.length !== 42) {
        setStatus("Invalid recipient address");
        return;
      }

      if (Number(amount) <= 0) {
        setStatus("Amount must be greater than 0");
        return;
      }

      if (Number(amount) > Number(balance)) {
        setStatus("Insufficient balance");
        return;
      }

      if (!isNetworkMatched) {
        setStatus("Switch to the selected network first");
        return;
      }

      const metamask = await getInjectedProvider("MetaMask");
      if (!metamask) {
        setStatus("MetaMask not found");
        return;
      }

      setSending(true);
      setStatus("Preparing transfer...");
      setTxHash("");

      const provider = new BrowserProvider(metamask);
      const signer = await provider.getSigner();
      const contract = new Contract(
        getTokenAddressFromChain(selectedChain),
        TOKEN_ABI,
        signer
      );

      const decimals = await contract.decimals();
      const parsedAmount = parseUnits(amount, decimals);

      const tx = await contract.transfer(recipient, parsedAmount);

      setStatus("Transaction sent. Waiting for confirmation...");
      setTxHash(tx.hash);

      await tx.wait();

      setStatus("Transfer successful");
      setRecipient("");
      setAmount("");

      await fetchBalance(wallet, provider, selectedChain);
    } catch (err: any) {
      console.log(err);
      setStatus(err?.shortMessage || err?.message || "Transfer failed");
    } finally {
      setSending(false);
    }
  }

  async function addTokenToMetaMask() {
    try {
      const ethereum = window.ethereum;

      if (!ethereum) {
        alert("MetaMask not found");
        return;
      }

      const added = await ethereum.request({
        method: "wallet_watchAsset",
        params: {
          type: "ERC20",
          options: {
            address: getTokenAddressFromChain(selectedChain),
            symbol: "DMOON",
            decimals: 18,
            image: `${window.location.origin}/logo.png`,
          },
        },
      });

      if (added) {
        setStatus(
          `DMOON added to MetaMask for ${CHAINS[selectedChain].label}`
        );
      }
    } catch (err) {
      console.log(err);
    }
  }

  async function copyToClipboard(text: string, type: string) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(`${type} copied to clipboard`);
      setTimeout(() => setStatus(""), 2000);
    } catch (error) {
      console.log(error);
      setStatus("Copy failed");
    }
  }

  function setMaxAmount() {
    if (balance && balance !== "0") {
      setAmount(balance);
    }
  }

  function disconnect() {
    setWallet("");
    setWalletType("");
    setCurrentChainId("");
    setBalance("0");
    setRecipient("");
    setAmount("");
    setTxHash("");
    setStatus("");
    setShowModal(false);
  }

  useEffect(() => {
    autoReconnect();

    const handleAccountsChanged = async (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnect();
        return;
      }

      const metamask = await getInjectedProvider("MetaMask");
      if (!metamask) return;

      const provider = new BrowserProvider(metamask);
      const net = await provider.getNetwork();
      const chainIdHex = `0x${net.chainId.toString(16)}`;
      const chainKey = getChainKeyFromChainId(chainIdHex) || selectedChain;

      setWallet(accounts[0]);
      setWalletType("MetaMask");
      setCurrentChainId(chainIdHex);
      setSelectedChain(chainKey);
      setNetworkStatusFromChainId(chainIdHex);

      await fetchBalance(accounts[0], provider, chainKey);
    };

    const handleChainChanged = async () => {
      const providerSource = await getInjectedProvider("MetaMask");
      if (!providerSource) return;

      const provider = new BrowserProvider(providerSource);
      const accounts = await provider.send("eth_accounts", []);
      const net = await provider.getNetwork();
      const chainIdHex = `0x${net.chainId.toString(16)}`;
      const chainKey = getChainKeyFromChainId(chainIdHex) || selectedChain;

      setCurrentChainId(chainIdHex);
      setSelectedChain(chainKey);
      setNetworkStatusFromChainId(chainIdHex);

      if (accounts.length) {
        await fetchBalance(accounts[0], provider, chainKey);
      }
    };

    const eth = window.ethereum;

    if (eth?.on) {
      eth.on("accountsChanged", handleAccountsChanged);
      eth.on("chainChanged", handleChainChanged);
    }

    return () => {
      if (eth?.removeListener) {
        eth.removeListener("accountsChanged", handleAccountsChanged);
        eth.removeListener("chainChanged", handleChainChanged);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!wallet) return;
    void fetchBalance(wallet, undefined, selectedChain);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedChain]);

  const shortWallet =
    wallet && `${wallet.slice(0, 6)}...${wallet.slice(-4)}`;

  const selectedContractAddress = useMemo(
    () => getTokenAddressFromChain(selectedChain),
    [selectedChain]
  );

  const selectedExplorerBase = useMemo(
    () => getExplorerBaseFromChain(selectedChain),
    [selectedChain]
  );

  const currentChainLabel = useMemo(() => {
    const key = getChainKeyFromChainId(currentChainId);
    return key ? CHAINS[key].label : "Unknown";
  }, [currentChainId]);

  const isNetworkMatched =
    currentChainId.toLowerCase() === CHAINS[selectedChain].chainId.toLowerCase();

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-80 w-80 animate-pulse rounded-full bg-yellow-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 animate-pulse rounded-full bg-purple-500/20 blur-3xl delay-1000" />
        <div className="absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-yellow-500/5 to-transparent blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 md:py-12">
        <div className="mb-12 text-center backdrop-blur-sm">
          <div className="mb-4 inline-block rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 p-1 shadow-lg shadow-yellow-500/20">
            <div className="rounded-full bg-gray-900 p-1">
              <Image
                src="/logo.png"
                alt="DogeMoon"
                width={80}
                height={80}
                className="h-20 w-20 rounded-full object-cover"
              />
            </div>
          </div>

          <h1 className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-6xl font-black tracking-tight text-transparent md:text-7xl">
            DogeMoon
          </h1>

          <p className="mx-auto mt-3 max-w-md text-lg text-gray-400">
            ERC20 Meme Token Dashboard — The Moon Awaits
          </p>
        </div>

        <div className="mb-8 flex justify-center">
          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 shadow-lg shadow-black/20 backdrop-blur-xl">
            <span className="text-sm font-medium text-gray-400">Network</span>

            <select
              value={selectedChain}
              onChange={async (e) => {
                const chain = e.target.value as ChainKey;
                setSelectedChain(chain);
                await switchNetwork(chain);
              }}
              className="cursor-pointer rounded-xl border border-white/10 bg-black/40 px-5 py-3 text-white outline-none transition-all hover:border-yellow-500/30 focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20"
            >
              <option value="sepolia">Ethereum Sepolia</option>
              <option value="base">Base Sepolia</option>
            </select>

            <button
              onClick={async () => {
                await switchNetwork(selectedChain);
              }}
              disabled={isSwitchingChain}
              className="rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-600 px-6 py-3 font-semibold text-black transition-all hover:scale-[1.03] hover:shadow-lg hover:shadow-yellow-500/30 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSwitchingChain ? "Switching..." : "Switch Network"}
            </button>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <InfoCard
            title="Token Name"
            value="DogeMoon"
            icon={<CoinIcon />}
            gradient="from-amber-500/20 to-yellow-500/20"
          />
          <InfoCard
            title="Symbol"
            value="DMOON"
            icon={<SparkleIcon />}
            gradient="from-yellow-500/20 to-orange-500/20"
          />
          <InfoCard
            title="Total Supply"
            value="1,000,000 DMOON"
            icon={<ChartIcon />}
            gradient="from-orange-500/20 to-red-500/20"
          />
          <InfoCard
            title="Contract"
            value={selectedContractAddress}
            icon={<LinkIcon />}
            gradient="from-purple-500/20 to-pink-500/20"
            isAddress
            onCopy={() => copyToClipboard(selectedContractAddress, "Contract address")}
          />
        </div>

        {!wallet ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 py-16 backdrop-blur-sm">
            <div className="space-y-4 text-center">
              <RocketIcon />
              <h2 className="text-3xl font-bold">Launch Your Journey</h2>
              <p className="mx-auto max-w-md text-gray-400">
                Connect your wallet to view balances and send DMOON tokens
              </p>
              <button
                onClick={() => setShowModal(true)}
                className="mt-6 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-600 px-8 py-4 font-bold text-black transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-yellow-500/30"
              >
                Connect Wallet
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all hover:border-yellow-500/30">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-2xl font-bold text-transparent">
                  Dashboard
                </h2>
                <div className="rounded-full border border-green-500/30 bg-green-500/20 px-3 py-1 text-sm font-medium text-green-400">
                  Connected
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl bg-black/30 p-3">
                  <span className="text-gray-400">Wallet</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono">{shortWallet}</span>
                    <button
                      onClick={() => copyToClipboard(wallet, "Address")}
                      className="text-gray-400 transition hover:text-yellow-400"
                    >
                      <CopyIcon />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-black/30 p-3">
                  <span className="text-gray-400">Provider</span>
                  <span className="font-medium">{walletType}</span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-black/30 p-3">
                  <span className="text-gray-400">Wallet Network</span>
                  <span className="font-medium">{currentChainLabel}</span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-black/30 p-3">
                  <span className="text-gray-400">Selected Network</span>
                  <span className="font-medium">{activeChain.label}</span>
                </div>

                <div className="rounded-xl border border-yellow-500/20 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 p-4">
                  <div className="mb-1 text-sm text-gray-400">Your Balance</div>
                  <div className="text-4xl font-bold text-yellow-400">
                    {Number(balance).toLocaleString()}{" "}
                    <span className="text-xl">DMOON</span>
                  </div>
                </div>

                {!isNetworkMatched && (
                  <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
                    Wallet network does not match selected network. Click
                    “Switch Network”.
                  </div>
                )}
              </div>

              <button
                onClick={disconnect}
                className="mt-6 w-full rounded-xl border border-red-500/20 bg-red-500/10 py-3 text-red-400 transition-all hover:bg-red-500/20"
              >
                Disconnect
              </button>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h2 className="mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-2xl font-bold text-transparent">
                Send DMOON
              </h2>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Recipient Address
                  </label>
                  <input
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="0x..."
                    className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 outline-none transition focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50"
                  />
                </div>

                <div>
                  <div className="mb-2 flex justify-between">
                    <label className="text-sm text-gray-400">Amount</label>
                    <button
                      onClick={setMaxAmount}
                      className="text-xs text-yellow-400 transition hover:text-yellow-300"
                    >
                      Max: {Number(balance).toFixed(4)} DMOON
                    </button>
                  </div>
                  <input
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.0"
                    type="number"
                    min="0"
                    step="0.0001"
                    className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 outline-none transition focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50"
                  />
                </div>

                <button
                  onClick={sendTokens}
                  disabled={sending || !isNetworkMatched}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 py-4 font-bold transition-all hover:from-blue-500 hover:to-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {sending ? (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Sending...
                    </>
                  ) : (
                    "Send DMOON"
                  )}
                </button>

                <button
                  onClick={addTokenToMetaMask}
                  className="w-full rounded-xl border border-purple-500/30 bg-purple-500/10 py-3 text-purple-300 transition-all hover:bg-purple-500/20"
                >
                  + Add DMOON to MetaMask
                </button>

                <div className="rounded-xl bg-black/30 p-3">
                  <p className="mb-1 text-sm text-gray-400">Explorer</p>
                  <a
                    href={`${selectedExplorerBase}/address/${selectedContractAddress}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-sm font-mono text-yellow-400 hover:underline"
                  >
                    {selectedExplorerBase}/address/{selectedContractAddress}
                  </a>
                </div>

                {txHash && (
                  <div className="rounded-xl bg-black/30 p-3">
                    <p className="mb-1 text-sm text-gray-400">Transaction Hash</p>
                    <a
                      href={`${selectedExplorerBase}/tx/${txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-xs font-mono text-yellow-400 hover:underline"
                    >
                      {txHash}
                    </a>
                  </div>
                )}

                {status && (
                  <div
                    className={`rounded-xl p-3 text-sm ${
                      status.toLowerCase().includes("successful")
                        ? "bg-green-500/20 text-green-400"
                        : status.toLowerCase().includes("failed")
                          ? "bg-red-500/20 text-red-400"
                          : "bg-blue-500/20 text-blue-400"
                    }`}
                  >
                    {status}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-gradient-to-b from-gray-900 to-gray-950 p-6 shadow-2xl">
            <div className="mb-6 text-center">
              <WalletIcon />
              <h2 className="text-2xl font-bold">Choose Wallet</h2>
              <p className="mt-1 text-sm text-gray-400">Connect to continue</p>
            </div>

            <div className="space-y-3">
              <button
                onClick={connectMetaMask}
                className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-yellow-500/30 hover:bg-white/10"
              >
                <MetaMaskIcon />
                <span className="font-medium">MetaMask</span>
              </button>

              <button
                onClick={connectPhantom}
                className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-yellow-500/30 hover:bg-white/10"
              >
                <PhantomIcon />
                <span className="font-medium">Phantom</span>
              </button>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="mt-6 w-full text-sm text-gray-400 transition hover:text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

function InfoCard({
  title,
  value,
  icon,
  gradient,
  isAddress,
  onCopy,
}: {
  title: string;
  value: string;
  icon: ReactNode;
  gradient: string;
  isAddress?: boolean;
  onCopy?: () => void;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${gradient} p-5 backdrop-blur-sm transition-all hover:border-yellow-500/30`}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="mb-2 text-2xl text-yellow-400">{icon}</div>
          <h3 className="text-sm font-medium text-gray-400">{title}</h3>
          <p className={`mt-1 text-sm font-mono ${isAddress ? "break-all" : ""}`}>
            {isAddress ? `${value.slice(0, 8)}...${value.slice(-6)}` : value}
          </p>
        </div>

        {isAddress && onCopy && (
          <button
            onClick={onCopy}
            className="text-gray-400 opacity-0 transition hover:text-yellow-400 group-hover:opacity-100"
          >
            <CopyIcon />
          </button>
        )}
      </div>
    </div>
  );
}