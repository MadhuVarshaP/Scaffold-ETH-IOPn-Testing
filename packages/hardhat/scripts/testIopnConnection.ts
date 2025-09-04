/* eslint-disable prettier/prettier */
import { ethers } from "hardhat";

async function main() {
  console.log("🔍 Testing IOPN network connection...");
  
  try {
    // Test connection to IOPN network
    const provider = new ethers.JsonRpcProvider("https://val1.iopn.pectra.zeeve.net");
    
    // Test basic network calls
    console.log("📡 Testing network connection...");
    const network = await provider.getNetwork();
    console.log(`✅ Network connected! Chain ID: ${network.chainId}`);
    
    // Test getting latest block
    const latestBlock = await provider.getBlockNumber();
    console.log(`✅ Latest block: ${latestBlock}`);
    
    // Check deployer balance
    const deployer = new ethers.Wallet(process.env.__RUNTIME_DEPLOYER_PRIVATE_KEY!, provider);
    const balance = await provider.getBalance(deployer.address);
    console.log(`✅ Deployer address: ${deployer.address}`);
    console.log(`✅ Balance: ${ethers.formatEther(balance)} OPN`);
    
    // Test gas estimation
    console.log("⛽ Testing gas estimation...");
    const gasPrice = await provider.getFeeData();
    console.log(`✅ Gas price: ${ethers.formatUnits(gasPrice.gasPrice || 0, "gwei")} gwei`);
    
    console.log("🎉 IOPN network connection test successful!");
    console.log("🚀 Ready to deploy!");
    
  } catch (error) {
    console.error("❌ IOPN network connection failed:");
    console.error(error);
    
    console.log("\n🔄 Trying backup RPC endpoints...");
    
    // Try backup endpoints
    const backupUrls = [
      "https://iopn-rpc.pectra.zeeve.net",
      "https://iopn.dwellir.com"
    ];
    
    for (const url of backupUrls) {
      try {
        console.log(`🔄 Testing ${url}...`);
        const backupProvider = new ethers.JsonRpcProvider(url);
        const network = await backupProvider.getNetwork();
        console.log(`✅ Backup endpoint ${url} works! Chain ID: ${network.chainId}`);
        
        const deployer = new ethers.Wallet(process.env.__RUNTIME_DEPLOYER_PRIVATE_KEY!, backupProvider);
        const balance = await backupProvider.getBalance(deployer.address);
        console.log(`✅ Deployer balance: ${ethers.formatEther(balance)} OPN`);
        
        console.log(`💡 Use this endpoint: ${url}`);
        break;
      } catch (backupError) {
        const errorMessage = backupError instanceof Error ? backupError.message : String(backupError);
        console.log(`❌ Backup endpoint ${url} failed: ${errorMessage}`);
      }
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
