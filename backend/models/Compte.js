const mongoose = require('mongoose');

const compteSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    login: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    actif: {
        type: Boolean,
        default: true
    },

    dateCreation: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model('Compte', compteSchema);