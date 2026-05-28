import { defineConfig } from "hardhat/config";
import hardhatToolboxMochaEthers from "@nomicfoundation/hardhat-toolbox-mocha-ethers";
import "@nomicfoundation/hardhat-verify";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  plugins: [hardhatToolboxMochaEthers],

  solidity: "0.8.28",

  networks: {
    sepolia: {
      type: "http",
      chainType: "l1",
      url: process.env.SEPOLIA_RPC_URL!,
      accounts: [process.env.PRIVATE_KEY!],
    },

    baseSepolia: {
      type: "http",
      chainType: "generic",
      url: process.env.BASE_SEPOLIA_RPC_URL!,
      accounts: [process.env.PRIVATE_KEY!],
    },
  },

  etherscan: {
    // Object literal may only specify known properties, and 'etherscan' does not exist in type 'HardhatUserConfig'.
    apiKey: process.env.ETHERSCAN_API_KEY!,
  },
});