const express = require('express');
const User = require('../models/user');

const router = express.Router();

// CREATE
router.post('/', async (req, res) => {
    try {
        const user = new User(req.body);
        const savedUser = await user.save();
        res.status(201).send(savedUser);
    } catch (err) {
        res.status(400).send(err);
    }
});

// READ ALL
router.get('/', async (req, res) => {
    try {
        const users = await User.find({});
        res.status(200).send(users);
    } catch (err) {
        res.status(500).send(err);
    }
});

// READ BY ID
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).send();
        res.status(200).send(user);
    } catch (err) {
        res.status(500).send(err);
    }
});

// UPDATE
router.patch('/:id', async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedUser) return res.status(404).send();
        res.status(200).send(updatedUser);
    } catch (err) {
        res.status(400).send(err);
    }
});

// DELETE
router.delete('/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).send('User not found');
        res.status(200).send({ message: 'User Deleted Successfully ', name: user.name });
    } catch (err) {
        res.status(500).send(err);
    }
});

module.exports = router;