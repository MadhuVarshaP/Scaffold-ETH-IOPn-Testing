/* eslint-disable prettier/prettier */
import { ethers } from "hardhat";

async function main() {
  console.log("Fresh Deployment with Balance Tracking");
  console.log("=====================================");
  
  if (!process.env.__RUNTIME_DEPLOYER_PRIVATE_KEY) {
    console.error("Error: __RUNTIME_DEPLOYER_PRIVATE_KEY not set");
    process.exit(1);
  }
  
  const deployer = new ethers.Wallet(process.env.__RUNTIME_DEPLOYER_PRIVATE_KEY!, ethers.provider);
  console.log(`Deployer address: ${deployer.address}`);
  
  // Check balance BEFORE deployment
  const balanceBefore = await ethers.provider.getBalance(deployer.address);
  console.log(`OPN Balance BEFORE deployment: ${ethers.formatEther(balanceBefore)} OPN`);
  
  console.log("\nDeploying BasicNFT contract...");
  
  // Deploy the contract
  const BasicNFT = await ethers.getContractFactory("BasicNFT");
  const basicNFT = await BasicNFT.deploy("MyNFT", "MNFT");
  await basicNFT.waitForDeployment();
  
  const contractAddress = await basicNFT.getAddress();
  console.log(`BasicNFT deployed to: ${contractAddress}`);
  
  // Check balance AFTER deployment
  const balanceAfter = await ethers.provider.getBalance(deployer.address);
  console.log(`OPN Balance AFTER deployment: ${ethers.formatEther(balanceAfter)} OPN`);
  
  // Calculate gas used
  const gasUsed = balanceBefore - balanceAfter;
  console.log(`Total gas used: ${ethers.formatEther(gasUsed)} OPN`);
  
  // Verify contract details
  const name = await (basicNFT as any).name();
  const symbol = await (basicNFT as any).symbol();
  const nextId = await (basicNFT as any).nextId();
  const owner = await (basicNFT as any).owner();
  
  console.log("\nNFT Collection Verification:");
  console.log(`Collection Name: ${name}`);
  console.log(`Collection Symbol: ${symbol}`);
  console.log(`Next Token ID: ${nextId}`);
  console.log(`Contract Owner: ${owner}`);
  
  console.log("\nFresh deployment completed successfully!");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
