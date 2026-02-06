const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NFT", function () {
    it("Should mint and set token URI", async function () {
        const [owner] = await ethers.getSigners();
        const NFT = await ethers.getContractFactory("NFT");
        const nft = await NFT.deploy();

        const tokenURI = "ipfs://QmTest";
        await nft.mint(owner.address, tokenURI);

        expect(await nft.tokenURI(0)).to.equal(tokenURI);
        expect(await nft.ownerOf(0)).to.equal(owner.address);
    });

    it("Should increment token IDs", async function () {
        const [owner] = await ethers.getSigners();
        const NFT = await ethers.getContractFactory("NFT");
        const nft = await NFT.deploy();

        await nft.mint(owner.address, "uri1");
        await nft.mint(owner.address, "uri2");

        expect(await nft.ownerOf(0)).to.equal(owner.address);
        expect(await nft.ownerOf(1)).to.equal(owner.address);
    });
});
