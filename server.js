const express = require('express');
const db = require('./db'); // Import our mock database
const app = express();

app.use(express.json());

// Task: Insert expense and income records
app.post('/api/records', async (req, res) => {
    const { amount, category, type } = req.body;

    if (!amount || !type) {
        return res.status(400).json({ error: "Amount and Type are required" });
    }

    const record = await db.insert({ amount, category, type });
    res.status(201).json(record);
});

// Task: Retrieve and Validate stored data (Aggregation for Dashboard)
app.get('/api/dashboard', async (req, res) => {
    const summary = await db.getDashboard();
    res.status(200).json(summary);
});

// Important: This is for the CI Pipeline to run tests without starting a real server
if (require.main === module) {
    const PORT = 3000;
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}

// Export the app for Supertest to use in integration.test.js
module.exports = app;