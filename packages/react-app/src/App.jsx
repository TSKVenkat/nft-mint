import { useState } from 'react'
import './App.css'
import MintNFT from './MintNFT'

function App() {

  return (
    <div className="App">
      <header className="App-header">
        <h1>NFT Minter</h1>
        <p>Upload an image and mint your NFT to the blockchain.</p>
      </header>
      <main>
        <MintNFT />
      </main>
    </div>
  )
}

export default App
