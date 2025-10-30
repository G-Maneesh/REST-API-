const express = require('express');
const app = express();
const userRoutes = require('./user.routes');
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('User Management API is running! Ready for /users endpoints.');
});

app.use('/users', userRoutes); 

app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found.' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('API Endpoints: /users (GET, POST, PUT, DELETE)');
    console.log('Press CTRL+C to stop the server.');
});
