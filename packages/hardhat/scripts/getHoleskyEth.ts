import { ethers } from "hardhat";

async function main() {
  console.log("🚰 Holesky Testnet ETH Faucet Information");
  console.log("==========================================");

  const deployer = new ethers.Wallet(process.env.__RUNTIME_DEPLOYER_PRIVATE_KEY!, ethers.provider);
  console.log(`📍 Your address: ${deployer.address}`);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log(`💰 Current balance: ${ethers.formatEther(balance)} ETH`);

  if (balance === 0n) {
    console.log("\n⚠️  You have 0 ETH balance!");
    console.log("🔗 Get test ETH from these faucets:");
    console.log("   1. Alchemy: https://www.alchemy.com/faucets/ethereum-sepolia-faucet");
    console.log("   2. Chainlink: https://faucets.chain.link/holesky");
    console.log("   3. QuickNode: https://faucet.quicknode.com/ethereum/holesky");
    console.log("   4. Infura: https://www.infura.io/faucet/holesky");

    console.log("\n📝 Steps to get test ETH:");
    console.log("   1. Visit one of the faucets above");
    console.log("   2. Connect your wallet or paste your address");
    console.log("   3. Request test ETH (usually 0.1-1 ETH)");
    console.log("   4. Wait for confirmation (usually 1-5 minutes)");
    console.log("   5. Check your balance again");

    console.log("\n💡 Tip: You can also ask in the Holesky Discord or Telegram groups for test ETH");
  } else {
    console.log("\n✅ You have sufficient ETH balance for deployment!");
    console.log("🚀 Ready to deploy your contract!");
  }

  console.log("\n🔍 To check your balance again, run:");
  console.log("   yarn account:check-balance");
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
