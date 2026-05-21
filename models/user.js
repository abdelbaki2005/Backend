import mongoose from 'mongoose';

const User = mongoose.model('User', {

    firstName: {
        type: String
    },
    lastName: {
        type: String
    },
    age: {
        type: Number
    },
    email: {
        type: String
    },
    password: {
        type: String
    }
    
});

export default User;