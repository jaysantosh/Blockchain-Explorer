const express = require('express');
const bodyParser = require('body-parser');
const { Block, Blockchain } = require('./blockchain');  
const axios = require('axios');

const app = express();
const blockchain = new Blockchain();

// ✅ Set EJS as View Engine
app.set('view engine', 'ejs');
app.use(express.static('public')); // Serve static files (CSS, JS)
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true })); // Parse form data

// ✅ Show Blockchain (EJS)
app.get('/', (req, res) => {
    res.render('index', { blocks: blockchain.chain });
});

// ✅ Mine a New Block from UI
app.post('/mine', async (req, res) => {
    const { user, amount } = req.body;
    const transaction = {
        transactionID: Date.now(),
        user: user,
        amount: amount,
        timestamp: new Date().toISOString()
    };

    // ✅ Send transaction data to FastAPI AI model
    // try {
    //     const response = await axios.post("http://localhost:5000/predict", {
    //         amount: transaction.amount,
    //         time: Math.floor(Math.random() * 30),  // Mock time since last transaction
    //         user_rating: Math.floor(Math.random() * 5) + 1  // Mock user rating
    //     });

    //     transaction.success_prediction = response.data.success_prediction;
    // } catch (error) {
    //     console.error("AI Prediction Failed:", error);
    //     transaction.success_prediction = null;
    // }

    // ✅ Add transaction to a new block
    const newBlock = new Block(
        blockchain.chain.length,//index
        Date.now().toString(),//timestamp
        transaction,//data
        blockchain.getLatestBlock().hash//previousHash
    );

    blockchain.addBlock(newBlock);
    res.redirect('/');
});
// ✅ Check Blockchain Validity
app.get('/validate', (req, res) => {
    res.json({ valid: blockchain.isChainValid() });
});

// ✅ Start Server
app.listen(3000, () => {
    console.log("Blockchain API running on http://localhost:3000");
});
