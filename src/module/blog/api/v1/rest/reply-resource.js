const express = require('express');

const router = express.Router();

// Mock database for replies
let replies = [];

// Get all replies
router.get('/', (req, res) => {
    res.json(replies);
});

// Get a reply by ID
router.get('/:id', (req, res) => {
    const reply = replies.find(r => r.id === req.params.id);
    if (!reply) {
        return res.status(404).json({ message: 'Reply not found' });
    }
    res.json(reply);
});

// Create a new reply
router.post('/', (req, res) => {
    const { content, author } = req.body;
    const newReply = {
        id: String(Date.now()),
        content,
        author,
        createdAt: new Date()
    };
    replies.push(newReply);
    res.status(201).json(newReply);
});

// Update a reply
router.put('/:id', (req, res) => {
    const reply = replies.find(r => r.id === req.params.id);
    if (!reply) {
        return res.status(404).json({ message: 'Reply not found' });
    }
    reply.content = req.body.content || reply.content;
    reply.author = req.body.author || reply.author;
    res.json(reply);
});

// Delete a reply
router.delete('/:id', (req, res) => {
    const index = replies.findIndex(r => r.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: 'Reply not found' });
    }
    replies.splice(index, 1);
    res.status(204).send();
});

module.exports = router;