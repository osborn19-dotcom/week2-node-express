require('dotenv').config();



const express = require('express');
const app = express();
const port = process.env.port;

app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} . ${new Date()}"`);
    next();
});
app.get('/', (req, res) => {
    res.send('My Week 2 API!');
});

app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    console.log(id)
    res.send(`User ${id} profile`);
});
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: "Missing required fields: name and email are required" });
    }

    res.status(200).send(`Hello, ${name}!`);
});

app.listen(port, () => {
    console.log(`App listening on ${port}`);
});


