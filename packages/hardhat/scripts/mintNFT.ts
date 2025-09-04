/* eslint-disable prettier/prettier */
import { ethers } from "hardhat";

async function main() {
  console.log("Minting NFT on IOPN Testnet");
  console.log("===========================");
  
  if (!process.env.__RUNTIME_DEPLOYER_PRIVATE_KEY) {
    console.error("Error: __RUNTIME_DEPLOYER_PRIVATE_KEY not set");
    process.exit(1);
  }
  
  const deployer = new ethers.Wallet(process.env.__RUNTIME_DEPLOYER_PRIVATE_KEY!, ethers.provider);
  console.log(`Deployer address: ${deployer.address}`);
  
  // Contract address from previous deployment
  const contractAddress = "0x3CfA077a5fdE19d2E4Ca3584FEA4F057FB4f7243";
  console.log(`Contract address: ${contractAddress}`);
  
  // Get contract instance
  const BasicNFT = await ethers.getContractFactory("BasicNFT");
  const basicNFT = BasicNFT.attach(contractAddress);
  
  // Check nextId before minting
  const nextIdBefore = await (basicNFT as any).nextId();
  console.log(`Next ID before minting: ${nextIdBefore}`);
  
  // Check balance before minting
  const balanceBefore = await ethers.provider.getBalance(deployer.address);
  console.log(`OPN Balance before minting: ${ethers.formatEther(balanceBefore)} OPN`);
  
  // Mint NFT with test metadata URI
  const testMetadataURI = "ipfs://QmTest123456789/1.json";
  console.log(`\nMinting NFT with metadata URI: ${testMetadataURI}`);
  
  const mintTx = await (basicNFT as any).mint(deployer.address, testMetadataURI);
  console.log(`Mint transaction hash: ${mintTx.hash}`);
  
  // Wait for transaction confirmation
  const receipt = await mintTx.wait();
  console.log(`Transaction confirmed in block: ${receipt.blockNumber}`);
  
  // Check nextId after minting
  const nextIdAfter = await (basicNFT as any).nextId();
  console.log(`Next ID after minting: ${nextIdAfter}`);
  
  // Check balance after minting
  const balanceAfter = await ethers.provider.getBalance(deployer.address);
  console.log(`OPN Balance after minting: ${ethers.formatEther(balanceAfter)} OPN`);
  
  // Calculate gas used for minting
  const gasUsed = balanceBefore - balanceAfter;
  console.log(`Gas used for minting: ${ethers.formatEther(gasUsed)} OPN`);
  
  // Verify NFT ownership (token ID is nextIdBefore since it starts from 0)
  const mintedTokenId = nextIdBefore;
  const owner = await (basicNFT as any).ownerOf(mintedTokenId);
  console.log(`NFT #${mintedTokenId} owner: ${owner}`);
  
  // Get token URI
  const tokenURI = await (basicNFT as any).tokenURI(mintedTokenId);
  console.log(`NFT #${mintedTokenId} metadata URI: ${tokenURI}`);
  
  // Get contract info
  const name = await (basicNFT as any).name();
  const symbol = await (basicNFT as any).symbol();
  
  console.log("\nNFT Collection Status:");
  console.log(`Collection Name: ${name}`);
  console.log(`Collection Symbol: ${symbol}`);
  console.log(`Next Token ID: ${nextIdAfter}`);
  
  console.log("\nNFT minting completed successfully!");
  console.log(`Minted NFT #${mintedTokenId} to ${deployer.address}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
