const crypto = require('crypto');
const axios = require('axios'); // ✅ Import axios to call AI API

class Block {
    constructor(index, timestamp, data, previousHash = '', successPrediction = null) {
        this.index = index;
        this.timestamp = timestamp;
        this.data = data;
        this.previousHash = previousHash;
        this.nonce = 0;
        this.successPrediction = successPrediction; // ✅ Store AI prediction
        this.hash = this.calculateHash();
    }

    calculateHash() {
        return crypto.createHash('sha256')
            .update(this.index + this.timestamp + JSON.stringify(this.data) + this.previousHash + this.nonce + this.successPrediction)
            .digest('hex');
    }

    mineBlock(difficulty) {
        while (this.hash.substring(0, difficulty) !== "0".repeat(difficulty)) {
            this.nonce++;
            this.hash = this.calculateHash();
        }
        console.log(`Block Mined! Hash: ${this.hash} | Nonce: ${this.nonce}`);
    }
}

class Blockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()];
        this.difficulty = 3;
    }

    createGenesisBlock() {
        return new Block(0, Date.now().toString(), "Genesis Block", "0", null);
    }

    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    async addBlock(newBlock) {
        // newBlock.previousHash = this.getLatestBlock().hash;

        // ✅ Call AI model before mining
        try {
            const response = await axios.post("http://localhost:5000/predict", {
                amount: newBlock.data.amount,
                time: Math.floor(Math.random() * 30),  // Mock time since last transaction
                user_rating: Math.floor(Math.random() * 5) + 1  // Mock user rating
            });
            newBlock.successPrediction = response.data.success_prediction;  // ✅ Store AI prediction
        } catch (error) {
            console.error("AI Prediction Failed:", error);
            newBlock.successPrediction = null;
        }

        newBlock.mineBlock(this.difficulty);
        this.chain.push(newBlock);
    }

    isChainValid() {
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            if (currentBlock.hash !== currentBlock.calculateHash()) {
                return false;
            }

            if (currentBlock.previousHash !== previousBlock.hash) {
                return false;
            }
        }
        return true;
    }
}

module.exports = { Block, Blockchain };
