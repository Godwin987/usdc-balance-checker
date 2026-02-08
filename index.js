#!/usr/bin/env node
/**
 * USDC Balance Checker - Base Sepolia Testnet
 * A simple tool for AI agents to check USDC balances
 * 
 * Usage:
 *   node index.js balance <wallet_address>
 *   node index.js info
 */

const { ethers } = require("ethers");

// Base Sepolia testnet configuration
const CONFIG = {
  rpcUrl: "https://sepolia.base.org",
  chainId: 84532,
  chainName: "Base Sepolia",
  usdc: {
    address: "0x036CbD53842c5426634e7929541eC2318f3dCF7e", // USDC on Base Sepolia
    decimals: 6,
    symbol: "USDC"
  },
  explorer: "https://sepolia.basescan.org"
};

// Standard ERC20 ABI for balanceOf
const ERC20_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)",
  "function symbol() view returns (string)"
];

async function getBalance(walletAddress) {
  try {
    // Validate address
    if (!ethers.isAddress(walletAddress)) {
      return { success: false, error: "Invalid Ethereum address" };
    }

    const provider = new ethers.JsonRpcProvider(CONFIG.rpcUrl);
    const usdcContract = new ethers.Contract(CONFIG.usdc.address, ERC20_ABI, provider);

    // Get USDC balance
    const balanceRaw = await usdcContract.balanceOf(walletAddress);
    const balance = ethers.formatUnits(balanceRaw, CONFIG.usdc.decimals);

    // Get ETH balance for gas info
    const ethBalance = await provider.getBalance(walletAddress);
    const ethBalanceFormatted = ethers.formatEther(ethBalance);

    return {
      success: true,
      data: {
        wallet: walletAddress,
        chain: CONFIG.chainName,
        usdc: {
          balance: balance,
          balanceRaw: balanceRaw.toString(),
          symbol: CONFIG.usdc.symbol,
          contract: CONFIG.usdc.address
        },
        eth: {
          balance: ethBalanceFormatted,
          note: "ETH needed for gas fees"
        },
        explorer: `${CONFIG.explorer}/address/${walletAddress}`
      }
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function getInfo() {
  return {
    success: true,
    data: {
      name: "USDC Balance Checker",
      version: "1.0.0",
      description: "Check USDC balances on Base Sepolia testnet",
      chain: CONFIG.chainName,
      chainId: CONFIG.chainId,
      usdc: {
        contract: CONFIG.usdc.address,
        decimals: CONFIG.usdc.decimals,
        explorer: `${CONFIG.explorer}/token/${CONFIG.usdc.address}`
      },
      rpc: CONFIG.rpcUrl,
      faucet: "https://www.circle.com/en/faucet",
      commands: [
        { command: "balance <address>", description: "Check USDC balance for a wallet" },
        { command: "info", description: "Show this information" }
      ]
    }
  };
}

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  let result;

  switch (command) {
    case "balance":
      if (!args[1]) {
        result = { success: false, error: "Usage: usdc-balance balance <wallet_address>" };
      } else {
        result = await getBalance(args[1]);
      }
      break;
    
    case "info":
      result = getInfo();
      break;
    
    default:
      result = {
        success: false,
        error: "Unknown command",
        usage: [
          "usdc-balance balance <address> - Check USDC balance",
          "usdc-balance info - Show configuration"
        ]
      };
  }

  console.log(JSON.stringify(result, null, 2));
}

main().catch(err => {
  console.log(JSON.stringify({ success: false, error: err.message }));
  process.exit(1);
});
