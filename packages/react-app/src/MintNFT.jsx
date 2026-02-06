```javascript
import React, { useState } from "react";
import { uploadFileToIPFS, uploadJSONToIPFS } from "./utils/pinata";
import { ethers } from "ethers";
import NFTAbi from "./contract/NFT.json";

// Update this with the deployed contract address after deployment
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; 

const MintNFT = () => {
  const [file, setFile] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [url, setURL] = useState("");
  const [isMinting, setIsMinting] = useState(false);

  const onFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const connectWallet = async () => {
      if (window.ethereum) {
          try {
              const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
              return accounts[0];
          } catch (error) {
              setStatus("❌ Connection failed: " + error.message);
          }
      } else {
          setStatus("❌ Please install MetaMask!");
      }
      return null;
  };

  const onMintPressed = async () => {
    if (!file || !name || !description) {
        setStatus("❌ Please fill all fields");
        return;
    }
    
    setIsMinting(true);
    setStatus("⏳ Uploading to IPFS...");
    
    try {
        // 1. Upload File
        const fileResponse = await uploadFileToIPFS(file);
        if (!fileResponse.success) {
            throw new Error("File upload failed: " + fileResponse.message);
        }
        const fileUrl = fileResponse.pinataUrl;

        // 2. Upload Metadata
        const metadata = {
            name,
            description,
            image: fileUrl
        };

        setStatus("⏳ Uploading Metadata...");
        const metadataResponse = await uploadJSONToIPFS(metadata);
        if (!metadataResponse.success) {
            throw new Error("Metadata upload failed: " + metadataResponse.message);
        }
        const tokenURI = metadataResponse.pinataUrl;
        setURL(tokenURI);

        // 3. Mint NFT
        setStatus("⏳ Confirm in Wallet...");
        const walletAddress = await connectWallet();
        if (!walletAddress) { 
            throw new Error("Wallet not connected"); 
        }

        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const contract = new ethers.Contract(CONTRACT_ADDRESS, NFTAbi.abi, signer);

        const tx = await contract.mint(walletAddress, tokenURI);
        setStatus("⏳ Minting...");
        await tx.wait();

        setStatus("✅ Minted! Transaction: " + tx.hash);
        console.log("Details:", { txHash: tx.hash, tokenURI });
    } catch (error) {
        console.error(error);
        setStatus("❌ Error: " + (error.message || "Unknown error"));
    } finally {
        setIsMinting(false);
    }
  };

  return (
    <div className="Minter">
      <form>
        <h2>🖼️ Upload NFT Asset</h2>
        <input
          type="text"
          placeholder="e.g. My First NFT"
          onChange={(event) => setName(event.target.value)}
          disabled={isMinting}
        />
        <input
          type="text"
          placeholder="e.g. This is a cool NFT"
          onChange={(event) => setDescription(event.target.value)}
          disabled={isMinting}
        />
        <input type="file" onChange={onFileChange} disabled={isMinting} />
      </form>
      <button id="mintButton" onClick={(e) => { e.preventDefault(); onMintPressed() }} disabled={isMinting}>
        {isMinting ? "Minting..." : "Mint NFT"}
      </button>
      <p id="status">
        {status}
      </p>
      {url && <p className="metadata-url">Metadata: <a href={url} target="_blank" rel="noreferrer" className="truncate">{url}</a></p>}
    </div>
  );
};

export default MintNFT;
```
