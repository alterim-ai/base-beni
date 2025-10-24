"use client";
import { useState, useEffect, useCallback } from "react";
import {
  createBaseAccountSDK,
  base,
  getPaymentStatus,
  pay,
  ProviderInterface,
} from "@base-org/account";
import { Interface } from "ethers";
abstract class Web3Provider {
  abstract connect(): Promise<boolean>;
  abstract disconnect(): Promise<void>;
  abstract signMessage(message: string): Promise<string>;
  abstract getAccount(): Promise<string | null>;
  abstract getBalance(): Promise<string | null>;
  abstract getAddress(): string | null;
  abstract handlePayment(amount: string): Promise<void>;
  abstract mintNFT(): Promise<void>;
  abstract checkIfUserMintedBeni(): Promise<boolean>;
}

const abi = [
  {
    inputs: [
      {
        internalType: "address[]",
        name: "recipients",
        type: "address[]",
      },
      {
        internalType: "string[]",
        name: "uris",
        type: "string[]",
      },
    ],
    name: "airdrop",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "approve",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        internalType: "string[]",
        name: "uris",
        type: "string[]",
      },
    ],
    name: "batchMintNFT",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "burn",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address payable",
        name: "recipient",
        type: "address",
      },
    ],
    name: "emergencyWithdraw",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "name_",
        type: "string",
      },
      {
        internalType: "string",
        name: "symbol_",
        type: "string",
      },
      {
        internalType: "string",
        name: "baseURI_",
        type: "string",
      },
      {
        internalType: "uint256",
        name: "maxSupply_",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "mintPrice_",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "maxPerWallet_",
        type: "uint256",
      },
    ],
    stateMutability: "nonpayable",
    type: "constructor",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "sender",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
      {
        internalType: "address",
        name: "owner",
        type: "address",
      },
    ],
    name: "ERC721IncorrectOwner",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "operator",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "ERC721InsufficientApproval",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "approver",
        type: "address",
      },
    ],
    name: "ERC721InvalidApprover",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "operator",
        type: "address",
      },
    ],
    name: "ERC721InvalidOperator",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "owner",
        type: "address",
      },
    ],
    name: "ERC721InvalidOwner",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "receiver",
        type: "address",
      },
    ],
    name: "ERC721InvalidReceiver",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "sender",
        type: "address",
      },
    ],
    name: "ERC721InvalidSender",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "ERC721NonexistentToken",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        internalType: "string",
        name: "uri",
        type: "string",
      },
    ],
    name: "mintNFT",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "owner",
        type: "address",
      },
    ],
    name: "OwnableInvalidOwner",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "account",
        type: "address",
      },
    ],
    name: "OwnableUnauthorizedAccount",
    type: "error",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "owner",
        type: "address",
      },
      {
        indexed: true,
        internalType: "address",
        name: "approved",
        type: "address",
      },
      {
        indexed: true,
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "Approval",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "owner",
        type: "address",
      },
      {
        indexed: true,
        internalType: "address",
        name: "operator",
        type: "address",
      },
      {
        indexed: false,
        internalType: "bool",
        name: "approved",
        type: "bool",
      },
    ],
    name: "ApprovalForAll",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: "string",
        name: "newBaseURI",
        type: "string",
      },
    ],
    name: "BaseURIUpdated",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: "bool",
        name: "isPaused",
        type: "bool",
      },
    ],
    name: "ContractPaused",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: "uint256",
        name: "newPrice",
        type: "uint256",
      },
    ],
    name: "MintPriceUpdated",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        indexed: true,
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "NFTMinted",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "previousOwner",
        type: "address",
      },
      {
        indexed: true,
        internalType: "address",
        name: "newOwner",
        type: "address",
      },
    ],
    name: "OwnershipTransferred",
    type: "event",
  },
  {
    inputs: [],
    name: "renounceOwnership",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "from",
        type: "address",
      },
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "safeTransferFrom",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "from",
        type: "address",
      },
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
      {
        internalType: "bytes",
        name: "data",
        type: "bytes",
      },
    ],
    name: "safeTransferFrom",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "operator",
        type: "address",
      },
      {
        internalType: "bool",
        name: "approved",
        type: "bool",
      },
    ],
    name: "setApprovalForAll",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "baseURI_",
        type: "string",
      },
    ],
    name: "setBaseURI",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "newMax",
        type: "uint256",
      },
    ],
    name: "setMaxPerWallet",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "newPrice",
        type: "uint256",
      },
    ],
    name: "setMintPrice",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "bool",
        name: "_paused",
        type: "bool",
      },
    ],
    name: "setPaused",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "from",
        type: "address",
      },
      {
        indexed: true,
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        indexed: true,
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "Transfer",
    type: "event",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "from",
        type: "address",
      },
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "transferFrom",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "newOwner",
        type: "address",
      },
    ],
    name: "transferOwnership",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
      {
        internalType: "string",
        name: "uri",
        type: "string",
      },
    ],
    name: "updateTokenURI",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "withdraw",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "amount",
        type: "uint256",
      },
    ],
    name: "Withdrawal",
    type: "event",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "owner",
        type: "address",
      },
    ],
    name: "balanceOf",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "baseURI",
    outputs: [
      {
        internalType: "string",
        name: "",
        type: "string",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "getApproved",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "owner",
        type: "address",
      },
      {
        internalType: "address",
        name: "operator",
        type: "address",
      },
    ],
    name: "isApprovedForAll",
    outputs: [
      {
        internalType: "bool",
        name: "",
        type: "bool",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "maxPerWallet",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "maxSupply",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    name: "mintedPerWallet",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "mintPrice",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "name",
    outputs: [
      {
        internalType: "string",
        name: "",
        type: "string",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "owner",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "ownerOf",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "paused",
    outputs: [
      {
        internalType: "bool",
        name: "",
        type: "bool",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "bytes4",
        name: "interfaceId",
        type: "bytes4",
      },
    ],
    name: "supportsInterface",
    outputs: [
      {
        internalType: "bool",
        name: "",
        type: "bool",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "symbol",
    outputs: [
      {
        internalType: "string",
        name: "",
        type: "string",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "tokenURI",
    outputs: [
      {
        internalType: "string",
        name: "",
        type: "string",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "totalSupply",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
];

class BaseProvider extends Web3Provider {
  sdk: ReturnType<typeof createBaseAccountSDK> | null = null;
  provider: ProviderInterface | null = null;
  address: string | null = null;

  // Delay SDK initialization until we're sure we're on the client
  initialize() {
    if (typeof window === "undefined") {
      return false;
    }

    if (this.sdk) {
      return true; // Already initialized
    }

    try {
      //@ts-ignore
      this.sdk = createBaseAccountSDK({
        appName: "The Beni",
        appLogoUrl:
          "https://alterim-beni-dev.s3.us-east-1.amazonaws.com/assets/beni_profile.png",
        appChainIds: [base.constants.CHAIN_IDS.baseSepolia],
      });
      this.provider = this.sdk.getProvider();
      const accounts = this.provider
        .request({
          method: "eth_requestAccounts",
        })
        .then((data: any) => {
          this.address = data[0] || null;
          console.log("accounts", this.address);
        }) as any;

      console.log("BaseProvider initialized");

      return true;
    } catch (error) {
      console.error("Failed to initialize BaseProvider:", error);
      return false;
    }
  }

  async connect() {
    if (!this.initialize() || !this.provider) {
      console.error("Provider not initialized");
      return false;
    }

    try {
      const nonce = window.crypto.randomUUID().replace(/-/g, "");
      const accounts = (await this.provider.request({
        method: "wallet_connect",
      })) as any;
      console.log("accounts", accounts);
      const address = (accounts.accounts as any)[0];
      this.address = address.address;
      this.getBalance();
      await this.checkChain();
      console.log("BaseProvider: connect", address);
      return true;
    } catch (error) {
      console.error("Connection failed:", error);
      return false;
    }
  }

  async checkChain() {
    if (!this.provider) return;

    try {
      const chainId = await this.provider.request({
        method: "eth_chainId",
      });
      if (chainId !== base.constants.CHAIN_IDS.baseSepolia) {
        const switchResult = await this.provider.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: base.constants.CHAIN_IDS.baseSepolia }],
        });
        console.log("Switch chain result:", switchResult);
      }
    } catch (error) {
      console.error("Failed to get chainId:", error);
    }
  }

  async disconnect() {
    if (!this.provider) return;
    this.provider.disconnect();
    this.address = null;
    console.log("BaseProvider: disconnect");
  }

  async getAccount() {
    if (!this.provider) return null;

    const accounts = (await this.provider.request({
      method: "eth_requestAccounts",
    })) as any;
    console.log("BaseProvider: getAccount", accounts);
    return accounts[0] || null;
  }

  async getBalance() {
    if (!this.provider || !this.address) return null;

    console.log("Fetching balance for address:", this.address);
    const balance = await this.provider.request({
      method: "eth_getBalance",
      params: [this.address, "latest"],
    });
    // change balance from hex to decimal eth
    const decimalBalance = balance ? parseInt(balance as string, 16) / 1e18 : 0;
    console.log("BaseProvider: getBalance", decimalBalance);
    return decimalBalance.toString();
  }

  getAddress() {
    return this.address;
  }

  async handlePayment(amount: string) {
    console.log("Initiating payment of amount:", amount);
    try {
      const { id } = await pay({
        amount: amount, // USD – SDK quotes equivalent USDC
        to: "0x4521cb20d98e5c692388ae7b810d95eb14ada3bc", // Replace with your recipient address
        testnet: true, // set to false or omit for Mainnet
      });

      console.log("Payment initiated with ID:", id);
      //return id;
    } catch (error) {
      console.error("Payment failed:", error);
      throw error;
    }
  }

  async signMessage(message: string) {
    if (!this.provider) throw new Error("Provider not initialized");
    try {
      const signature = await this.provider.request({
        method: "personal_sign",
        params: [`${message}`, this.address],
      });
      console.log("Message signed:", signature);
      return signature as string;
    } catch (error) {
      console.error("Message signing failed:", error);
      throw error;
    }
  }

  async mintNFT() {
    if (!this.provider) throw new Error("Provider not initialized");
    try {
      const contractAddress = "0xe6F9d0Be5786625b005fC0a589CB2eD8D31400EE";
      if (!contractAddress) {
        throw new Error(
          "NFT contract address not set in environment variables"
        );
      }

      const nftContract = {
        address: contractAddress,
        abi: abi,
      };

      const uri =
        "https://alterim-beni-dev.s3.us-east-1.amazonaws.com/companion-1757665563882-%E1%84%83%E1%85%A1%E1%84%8B%E1%85%AE%E1%86%AB%E1%84%85%E1%85%A9%E1%84%83%E1%85%B3.jpeg";

      const abiInterface = new Interface(nftContract.abi);
      const txHash = await this.provider.request({
        method: "eth_sendTransaction",
        params: [
          {
            from: this.address,
            to: contractAddress,
            data: abiInterface.encodeFunctionData("mintNFT", [
              this.address,
              uri,
            ]),
          },
        ],
      });
      console.log("NFT minted with transaction hash:", txHash);
    } catch (error) {
      console.error("NFT minting failed:", error);
      throw error;
    }
  }

  async checkIfUserMintedBeni() {
    if (!this.provider) throw new Error("Provider not initialized");
    try {
      const contractAddress = "0xe6F9d0Be5786625b005fC0a589CB2eD8D31400EE";
      if (!contractAddress) {
        throw new Error(
          "NFT contract address not set in environment variables"
        );
      }

      const nftContract = {
        address: contractAddress,
        abi: abi,
      };

      const uri =
        "https://alterim-beni-dev.s3.us-east-1.amazonaws.com/companion-1757665563882-%E1%84%83%E1%85%A1%E1%84%8B%E1%85%AE%E1%86%AB%E1%84%85%E1%85%A9%E1%84%83%E1%85%B3.jpeg";

      const abiInterface = new Interface(nftContract.abi);
      const txHash = await this.provider.request({
        method: "eth_sendTransaction",
        params: [
          {
            from: this.address,
            to: contractAddress,
            data: abiInterface.encodeFunctionData("mintedPerWallet", [
              this.address,
            ]),
          },
        ],
      });
      console.log("NFT minted with transaction hash:", txHash);
      return true;
    } catch (error) {
      console.error("NFT minting failed:", error);
      throw error;
    }
  }
}

export const useWeb3 = () => {
  const [provider, setProvider] = useState<BaseProvider | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize provider only on client side
  useEffect(() => {
    if (typeof window !== "undefined") {
      const newProvider = new BaseProvider();
      const initialized = newProvider.initialize();
      setProvider(newProvider);
      setIsInitialized(initialized);
    }
  }, []);

  const connect = useCallback(async () => {
    if (!provider) return false;
    const success = await provider.connect();
    if (success) {
      const addr = provider.getAddress();
      setAddress(addr);
    }
    return success;
  }, [provider]);

  const disconnect = useCallback(async () => {
    if (!provider) return;
    await provider.disconnect();
    setAddress(null);
  }, [provider]);

  const getAccount = useCallback(async () => {
    if (!provider) return null;
    return await provider.getAccount();
  }, [provider]);

  const getBalance = useCallback(async () => {
    if (!provider) return null;
    return await provider.getBalance();
  }, [provider]);

  const handlePayment = useCallback(
    async (amount: string) => {
      if (!provider) throw new Error("Provider not initialized");
      return await provider.handlePayment(amount);
    },
    [provider]
  );

  return {
    address,
    isInitialized,
    signMessage: provider ? provider.signMessage.bind(provider) : undefined,
    connect,
    disconnect,
    getAccount,
    getBalance,
    getAddress: () => provider?.getAddress() || null,
    handlePayment,
    mintNFT: provider?.mintNFT.bind(provider),
    checkIfUserMintedBeni: provider?.checkIfUserMintedBeni.bind(provider),
  };
};
