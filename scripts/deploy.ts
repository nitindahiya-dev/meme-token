import hre from "hardhat";

async function main() {
  const { ethers } = await hre.network.create();

  const dogeMoon = await ethers.deployContract("DogeMoon");
  await dogeMoon.waitForDeployment();

  console.log(`DogeMoon deployed to: ${await dogeMoon.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});