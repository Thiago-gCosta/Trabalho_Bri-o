const express = require('express');
const userRoutes = require('./src/routes/userRoutes');
const petRoutes = require('./src/routes/petRoutes');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/users', userRoutes);
app.use('/pets', petRoutes);
app.listen(PORT, ()=>{
    console.log('Server rodando normalmente no ${PORT}');
});