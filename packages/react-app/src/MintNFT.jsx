import React, { useState } from "react";
import { uploadFileToIPFS, uploadJSONToIPFS } from "./utils/pinata";

const MintNFT = () => {
    const [file, setFile] = useState(null);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("");
    const [url, setURL] = useState("");

    const onFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const onMintPressed = async () => {
        if (!file || !name || !description) {
            setStatus("❌ Please fill all fields");
            return;
        }

        setStatus("⏳ Uploading to IPFS...");

        // 1. Upload File
        const fileResponse = await uploadFileToIPFS(file);
        if (!fileResponse.success) {
            setStatus("❌ File upload failed: " + fileResponse.message);
            return;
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
            setStatus("❌ Metadata upload failed: " + metadataResponse.message);
            return;
        }
        const tokenURI = metadataResponse.pinataUrl;
        setURL(tokenURI);

        // 3. Mint NFT (TODO: Interact with Contract)
        setStatus("✅ IPFS Upload Complete! Token URI: " + tokenURI);
        console.log("Token URI:", tokenURI);

        // TODO: Call contract mint function here
    };

    return (
        <div className="Minter">
            <form>
                <h2>🖼️ Upload NFT Asset</h2>
                <input
                    type="text"
                    placeholder="e.g. My First NFT"
                    onChange={(event) => setName(event.target.value)}
                />
                <input
                    type="text"
                    placeholder="e.g. This is a cool NFT"
                    onChange={(event) => setDescription(event.target.value)}
                />
                <input type="file" onChange={onFileChange} />
            </form>
            <button id="mintButton" onClick={(e) => { e.preventDefault(); onMintPressed() }}>
                Mint NFT
            </button>
            <p id="status">
                {status}
            </p>
            {url && <p>Metadata URL: <a href={url} target="_blank" rel="noreferrer">{url}</a></p>}
        </div>
    );
};

export default MintNFT;
