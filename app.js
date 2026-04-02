const express = require('express');
const app = express();
const PORT = 3000;

// Root endpoint
app.get('/', (req, res) => {
res.send('Hello from CI/CD Pipeline Project!');
});

// Start server
app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});