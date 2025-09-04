import { ethers } from "hardhat";

async function main() {
  console.log("🚰 IOPN Testnet Token Information");
  console.log("=================================");

  const deployer = new ethers.Wallet(process.env.__RUNTIME_DEPLOYER_PRIVATE_KEY!, ethers.provider);
  console.log(`📍 Your address: ${deployer.address}`);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log(`💰 Current balance: ${ethers.formatEther(balance)} OPN`);

  if (balance === 0n) {
    console.log("\n⚠️  You have 0 OPN balance!");
    console.log("🔗 Get test OPN tokens from these sources:");
    console.log("   1. IOPN Faucet: https://faucet.iopn.pectra.net");
    console.log("   2. Pectra Faucet: https://faucet.pectra.net");
    console.log("   3. Discord/Telegram: Ask in IOPN community channels");

    console.log("\n📝 Steps to get test OPN:");
    console.log("   1. Visit one of the faucets above");
    console.log("   2. Connect your wallet or paste your address");
    console.log("   3. Request test OPN tokens (usually 1-10 OPN)");
    console.log("   4. Wait for confirmation (usually 1-5 minutes)");
    console.log("   5. Check your balance again");

    console.log("\n💡 Tip: You can also ask in the IOPN Discord or Telegram groups for test tokens");
  } else {
    console.log("\n✅ You have sufficient OPN balance for deployment!");
    console.log("🚀 Ready to deploy your contract!");
  }

  console.log("\n🔍 To check your balance again, run:");
  console.log("   yarn account:check-balance-iopn");
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
