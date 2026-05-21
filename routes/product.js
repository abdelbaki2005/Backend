import express from 'express';
import Product from '../models/product.js';
import multer from 'multer';

const router = express.Router();

let filename = '';

const mystorage = multer.diskStorage({

    destination: './uploads',
    filename: (req, file, redirect) => {

        let date = Date.now();

        let fn = date + '.' + file.mimetype.split('/')[1];

        redirect(null, fn);

        filename = fn;

    }

});

const upload = multer( { storage: mystorage } );

// First Method ( Without ASYNC And AWAIT)

router.post('/post', upload.any('image'), (req, res) => {

    const data = req.body;

    const prod = new Product(data);

    prod.image = filename;

    prod.save().then((savedProd) => {

        filename = '';

        res.status(200).send(savedProd);

    }).catch((err) => res.status(400).send(err));

});

// Second Method ( With ASYNC And AWAIT)

router.post('/create', upload.any('image'), async (req, res) => {
    try {

        const data = req.body;

        const prod = new Product(data);

        prod.image = filename;

        const savedProd = await prod.save();

        filename = '';

        res.status(200).send(savedProd);

    } catch (error) {
        res.status(400).send(error);
    }
});

// First Method ( Without ASYNC And AWAIT)

router.get('/get', (req, res) => {

    Product.find( { price: 30, title: 'T-Shirt' } ).then((prods) => res.status(200).send(prods)).catch((err) => res.status(400).send(err));

});

// Second Method ( With ASYNC And AWAIT)

router.get('/make', async (req, res) => {

    try {

        const prods = await Product.find({ price: 30, title: 'Shoes' });
        res.status(200).send(prods);

    } catch (error) {
        res.status(400).send(error)
    }

});

// First Method ( Without ASYNC And AWAIT)

router.get('/getById/:id', (req, res) => {

    const myId = req.params.id;

    Product.findOne({ _id: myId }).then((prod) => res.status(200).send(prod)).catch((error) => res.status(400).send(error));

});

// Second Method ( With ASYNC And AWAIT)

router.get('/getbyid/:id', async (req, res) => {

    try {

        const myId = req.params.id;

        const prod = await Product.findById({ _id: myId });

        res.status(200).send(prod)

    } catch (error) {
        res.status(400).send(error);
    }

});

// All Products

router.get('/allproducts', async (req, res) => {

    try {

        const products = await Product.find();

        res.status(200).send(products);

    } catch (error) {
        res.status(400).send(error);
    }

});

// First Method ( Without ASYNC And AWAIT)

router.delete('/delete/:id', (req, res) => {

    const id = req.params.id;

    Product.findOneAndDelete({ _id: id }).then((deletedProd) => res.status(200).send(deletedProd)).catch((error) => res.status(400).send(error));

});

// Second Method ( With ASYNC And AWAIT)

router.delete('/remove/:id', async (req, res) => {

    try {

        const id = req.params.id;

        const deletedProd = await Product.findByIdAndDelete({ _id: id });

        res.status(200).send(deletedProd);

    } catch (error) {
        res.status(400).send(error);
    }

});

// First Method ( Without ASYNC And AWAIT)

router.put('/update/:id', (req, res) => {

    const id = req.params.id;

    const newData = req.body;

    Product.findByIdAndUpdate({ _id: id }, newData).then((updatedProd) => res.status(200).send(updatedProd)).catch((err) => res.status(400).send(err));

});

// Second Method ( With ASYNC And AWAIT)

router.put('/put/:id', async (req, res) => {

    try {

        const id = req.params.id;

        const newData = req.body;

        const updatedProd = await Product.findByIdAndUpdate({ _id: id }, newData);

        res.status(200).send(updatedProd);

    } catch (error) {
        res.status(400).send(error);
    }

});


export default router;