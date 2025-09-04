import * as chains from "viem/chains";

// Define Holesky network configuration
const holeskyChain = {
  id: 17000,
  name: "Holesky",
  network: "holesky",
  nativeCurrency: {
    decimals: 18,
    name: "Ether",
    symbol: "ETH",
  },
  rpcUrls: {
    default: { http: ["https://ethereum-holesky.publicnode.com"] },
    public: { http: ["https://ethereum-holesky.publicnode.com"] },
  },
  blockExplorers: {
    default: { name: "Holesky Explorer", url: "https://holesky.etherscan.io" },
  },
} as const;

// Define IOPN network configuration
const iopnChain = {
  id: 984,
  name: "IOPN",
  network: "iopn",
  nativeCurrency: {
    decimals: 18,
    name: "OPN",
    symbol: "OPN",
  },
  rpcUrls: {
    default: { http: ["https://val1.iopn.pectra.zeeve.net"] },
    public: { http: ["https://val1.iopn.pectra.zeeve.net"] },
  },
  blockExplorers: {
    default: { name: "IOPN Explorer", url: "https://explorer.iopn.pectra.net" },
  },
} as const;

export type BaseConfig = {
  targetNetworks: readonly chains.Chain[];
  pollingInterval: number;
  alchemyApiKey: string;
  rpcOverrides?: Record<number, string>;
  walletConnectProjectId: string;
  onlyLocalBurnerWallet: boolean;
};

export type ScaffoldConfig = BaseConfig;

export const DEFAULT_ALCHEMY_API_KEY = "oKxs-03sij-U_N0iOlrSsZFr29-IqbuF";

const scaffoldConfig = {
  // The networks on which your DApp is live
  targetNetworks: [holeskyChain, iopnChain, chains.hardhat],
  // The interval at which your front-end polls the RPC servers for new data (it has no effect if you only target the local network (default is 4000))
  pollingInterval: 30000,
  // This is ours Alchemy's default API key.
  // You can get your own at https://dashboard.alchemyapi.io
  // It's recommended to store it in an env variable:
  // .env.local for local testing, and in the Vercel/system env config for live apps.
  alchemyApiKey: process.env.NEXT_PUBLIC_ALCHEMY_API_KEY || DEFAULT_ALCHEMY_API_KEY,
  // If you want to use a different RPC for a specific network, you can add it here.
  // The key is the chain ID, and the value is the HTTP RPC URL
  rpcOverrides: {
    // Example:
    // [chains.mainnet.id]: "https://mainnet.rpc.buidlguidl.com",
    [holeskyChain.id]: "https://ethereum-holesky.publicnode.com",
    [iopnChain.id]: "https://val1.iopn.pectra.zeeve.net",
  },
  // This is ours WalletConnect's default project ID.
  // You can get your own at https://cloud.walletconnect.com
  // It's recommended to store it in an env variable:
  // .env.local for local testing, and in the Vercel/system env config for live apps.
  walletConnectProjectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID || "3a8170812b534d0ff9d794f19a901d64",
  onlyLocalBurnerWallet: true,
} as const satisfies ScaffoldConfig;

export default scaffoldConfig;
