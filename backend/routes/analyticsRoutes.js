const express = require('express');
const User = require('../models/User');

const router = express.Router();

router.get('/stats', async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const activeUsers = await User.countDocuments({ status: 'active' });
        const newUsersToday = await User.countDocuments({
            createdAt: { $gte: new Date().setHours(0,0,0,0) }
        });

        res.json({
            totalUsers,
            activeUsers,
            sales: 56000,       // Later replace with real sales collection
            newUsersToday
        });

    } catch (err) {
        res.status(500).json({ error: 'Something went wrong' });
    }
});

module.exports = router;
