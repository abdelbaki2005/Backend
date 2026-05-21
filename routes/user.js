import express from 'express';
import User from '../models/user.js';
import bcrypt, { hashSync } from 'bcrypt';
import jwt from 'jsonwebtoken';

const router = express.Router();


router.post('/register', async (req, res) => {

    const data = req.body;

    const user = new User(data);

    const salt = bcrypt.genSaltSync(10);

    const cryptedPass = await bcrypt.hashSync( data.password, salt);

    user.password = cryptedPass;

    user.save().then((saved) => res.status(200).send(saved)).catch((err) => res.status(400).send(err));

});

router.post('/login', async (req, res) => {

    const data = req.body;

    const user = await User.findOne( { email: data.email } );

    if (!user) {
        res.status(404).send('Email Or Password Is Invalid !');
    } else {
     
        const validPass = bcrypt.compareSync( data.password, user.password);

        if (!validPass) {

            res.status(401).send('Email Or Password Is Invalid');

        } else {

            const payload = {
                _id: user._id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName
            };

            const token = jwt.sign(payload, '1234567890');

            res.status(200).send( { mytoken: token } );

        }

    }

});

// First Method ( Without ASYNC And AWAIT)

router.post('/post', (req, res) => {
    
    const data = req.body;

    const user = new User(data);

    user.save().then((savedUser) => res.status(200).send(savedUser)).catch((err) => res.status(400).send(err));
    
});

// Second Method ( With ASYNC And AWAIT)

router.post('/create', async (req, res) => {
    try {
        const data = req.body;
        const user = new User (data);

        const savedUser = await user.save();

        res.status(200).send(savedUser);

    } catch (error) {
        res.status(400).send(error);
    }
});

// First Method ( Without ASYNC And AWAIT)

router.get('/get', (req, res) => {
    
    User.find( { age: 23, firstName: 'Abdelbaki'} ).then((users) => res.status(200).send(users)).catch((err) => res.status(400).send(err));

});

// Second Method ( With ASYNC And AWAIT)

router.get('/make', async (req, res) => {
    
    try {

        const users = await User.find( { age: 23, firstName: 'Abdelbaki' } );
        res.status(200).send(users);
        
    } catch (error) {
        res.status(400).send(error)
    }

});

// First Method ( Without ASYNC And AWAIT)

router.get('/getById/:id', (req ,res) => {

    const myId = req.params.id;

    User.findOne( { _id: myId } ).then((user) => res.status(200).send(user)).catch((error) => res.status(400).send(error));

});

// Second Method ( With ASYNC And AWAIT)

router.get('/getbyid/:id', async (req, res) => {

    try {

        const myId = req.params.id;

        const user = await User.findById( { _id: myId } );

        res.status(200).send(user)

    } catch (error) {
        res.status(400).send(error);
    }

});

// First Method ( Without ASYNC And AWAIT)

router.delete('/delete/:id', (req, res) => {
    
    const id = req.params.id;

    User.findOneAndDelete( { _id: id } ).then((deletedUser) => res.status(200).send(deletedUser)).catch((error) => res.status(400).send(error));

});

// Second Method ( With ASYNC And AWAIT)

router.delete('/remove/:id', async (req, res) => {

    try {
        
        const id = req.params.id;

        const deletedUser = await User.findByIdAndDelete( { _id: id } );

        res.status(200).send(deletedUser);

    } catch (error) {
        res.status(400).send(error);
    }

});

// First Method ( Without ASYNC And AWAIT)

router.put('/update/:id', (req, res) => {
    
    const id = req.params.id;

    const newData = req.body;

    User.findByIdAndUpdate( { _id: id }, newData ).then((updatedUser) => res.status(200).send(updatedUser)).catch((err) => res.status(400).send(err));

});

// Second Method ( With ASYNC And AWAIT)

router.put('/put/:id', async (req, res) => {

    try {
        
        const id = req.params.id;

        const newData = req.body;

        const updatedUser = await User.findByIdAndUpdate( { _id: id }, newData );

        res.status(200).send(updatedUser);

    } catch (error) {
        res.status(400).send(error);
    }

});


export default router;