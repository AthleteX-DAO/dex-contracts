const hre = require("hardhat");

async function main() {
  console.log("Deploying AthleteX DEX contracts to Sepolia...\n");

  // Get the deployer account
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  // Get contract factories
  const AthleteXFactory = await hre.ethers.getContractFactory("AthleteXFactory");
  const AthleteXRouter = await hre.ethers.getContractFactory("AthleteXRouter");

  // Deploy Factory
  console.log("\n1. Deploying AthleteXFactory...");
  // WETH address on Sepolia (from the config)
  const WETH_SEPOLIA = "0xf531b8a05b5bead35016dcda52e32db424b02e2e";
  
  const factory = await AthleteXFactory.deploy(WETH_SEPOLIA);
  await factory.deployed();
  console.log("   ✓ Factory deployed to:", factory.address);

  // Deploy Router (depends on Factory address)
  console.log("\n2. Deploying AthleteXRouter...");
  const router = await AthleteXRouter.deploy(factory.address, WETH_SEPOLIA);
  await router.deployed();
  console.log("   ✓ Router deployed to:", router.address);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("DEPLOYMENT COMPLETE");
  console.log("=".repeat(60));
  console.log("\nContract Addresses (Sepolia):");
  console.log("  AthleteXFactory:", factory.address);
  console.log("  AthleteXRouter: ", router.address);
  console.log("  WETH (reference):", WETH_SEPOLIA);

  // Save addresses to file
  const fs = require("fs");
  const addresses = {
    network: "sepolia",
    chainId: 11155111,
    factory: factory.address,
    router: router.address,
    weth: WETH_SEPOLIA,
    timestamp: new Date().toISOString(),
  };
  
  fs.writeFileSync(
    "./deployment-sepolia.json",
    JSON.stringify(addresses, null, 2)
  );
  console.log("\n✓ Addresses saved to deployment-sepolia.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
