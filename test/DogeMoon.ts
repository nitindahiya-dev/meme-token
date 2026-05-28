import { expect } from "chai";
import hre from "hardhat";

describe("DogeMoon", function () {

  it("Should deploy correctly", async function () {

    const { ethers } = await hre.network.create();

    const dogeMoon = await ethers.deployContract("DogeMoon");

    await dogeMoon.waitForDeployment();

    expect(await dogeMoon.name())
      .to.equal("DogeMoon");

    expect(await dogeMoon.symbol())
      .to.equal("DMOON");

    const totalSupply = await dogeMoon.totalSupply();

    expect(totalSupply)
      .to.equal(1000000n * 10n ** 18n);
  });

});