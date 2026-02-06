// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract NFT is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    event Minted(address indexed recipient, uint256 tokenId, string tokenURI);

    constructor() ERC721("ArtNFT", "ANFT") Ownable(msg.sender) {}

    function mint(address recipient, string memory _tokenURI) public returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        _mint(recipient, tokenId);
        _setTokenURI(tokenId, _tokenURI);

        emit Minted(recipient, tokenId, _tokenURI);

        return tokenId;
    }
}
