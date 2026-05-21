import express from 'express';
import './config/connect.js';
import userRoute from './routes/user.js';
import productRoute from './routes/product.js';

const app = express();
app.use(express.json());

app.use('/product', productRoute);
app.use('/user', userRoute);


app.use('/getimage', express.static('./uploads'));


app.listen(3000, () => {
    console.log('Server Work');
});