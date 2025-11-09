import express from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';
import userRoute from './routes/authRoute.js';
import profileRoute from './routes/profileRoute.js';
dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(helmet());
app.use(morgan('common'));


/*app.get('/', (req, res) => {
    res.send('Hello World!');
});*/

//  user routes
app.use('/api/users', userRoute);

// profile routes
app.use("/api/profile", profileRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT , () => console.log(`Server running on port ${PORT}`));