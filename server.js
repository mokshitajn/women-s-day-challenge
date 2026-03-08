const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let biases = [
    {
        id: 1,
        name: "System Admin",
        bias: "Girls are not good at coding",
        reality: "Ada Lovelace wrote the first computer algorithm in the 1800s."
    },
    {
        id: 2,
        name: "System Admin",
        bias: "Women cannot lead countries",
        reality: "Indira Gandhi, Jacinda Ardern, and Angela Merkel led nations with strength."
    },
    {
        id: 3,
        name: "System Admin",
        bias: "Women are weak",
        reality: "Marie Curie won Nobel Prizes. Serena Williams dominated tennis for decades."
    }
];

app.get('/api/biases', (req, res) => {
    res.json(biases);
});

app.post('/api/biases', (req, res) => {
    const { name, bias, reality } = req.body;
    if (!name || !bias || !reality) {
        return res.status(400).json({ error: "All fields required" });
    }
    const newBias = { id: Date.now(), name, bias, reality };
    biases.push(newBias);
    res.status(201).json(newBias);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});