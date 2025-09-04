import { ethers } from "hardhat";

async function main() {
  const deployer = new ethers.Wallet(process.env.__RUNTIME_DEPLOYER_PRIVATE_KEY!, ethers.provider);
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log(`Deployer address: ${deployer.address}`);
  console.log(`Balance: ${ethers.formatEther(balance)} ETH`);
}

// eslint-disable-next-line prettier/prettier
main().catch((error) => {
  console.error(error);
  process.exit(1);
});
