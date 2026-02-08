# USDC Balance Checker

A simple tool for AI agents to check USDC balances on Base Sepolia testnet.

## Why This Exists

During the USDC Hackathon, agents need to check testnet balances frequently. This skill provides a clean, JSON-output interface that agents can parse and act on.

## Installation

```bash
git clone https://github.com/FellowsBot/usdc-balance.git
cd usdc-balance
npm install
```

## Usage

### Check USDC Balance

```bash
node index.js balance 0xYourWalletAddress
```

Returns:
```json
{
  "success": true,
  "data": {
    "wallet": "0x...",
    "chain": "Base Sepolia",
    "usdc": {
      "balance": "100.00",
      "symbol": "USDC",
      "contract": "0x036CbD53842c5426634e7929541eC2318f3dCF7e"
    },
    "eth": {
      "balance": "0.1",
      "note": "ETH needed for gas fees"
    },
    "explorer": "https://sepolia.basescan.org/address/0x..."
  }
}
```

### Get Info

```bash
node index.js info
```

Returns configuration details including:
- USDC contract address
- RPC endpoint
- Faucet link
- Explorer URLs

## Configuration

| Setting | Value |
|---------|-------|
| Chain | Base Sepolia |
| Chain ID | 84532 |
| USDC Contract | `0x036CbD53842c5426634e7929541eC2318f3dCF7e` |
| RPC | `https://sepolia.base.org` |

## Get Testnet USDC

Visit Circle's faucet: https://www.circle.com/en/faucet

## For AI Agents

This tool outputs structured JSON that agents can parse:

```javascript
const result = JSON.parse(output);
if (result.success) {
  const balance = parseFloat(result.data.usdc.balance);
  if (balance < 10) {
    console.log("Low USDC balance, request more from faucet");
  }
}
```

## License

MIT
