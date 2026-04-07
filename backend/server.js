const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.get('/otp', (req, res) => {
    const lengthQuery = req.query.length;
    // Default to 6 digits if invalid length is provided
    const length = (lengthQuery === '4') ? 4 : 6;
    
    let otp = '';
    for (let i = 0; i < length; i++) {
        otp += Math.floor(Math.random() * 10);
    }
    
    // Slight delay to simulate network latency for the beautiful UI spinner
    setTimeout(() => {
        res.json({ otp });
    }, 500);
});

app.listen(PORT, () => {
    console.log(`OTP Generator server running on http://localhost:${PORT}`);
});
