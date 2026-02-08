const express = require('express');
const router = express.Router();
const Ticket = require('./schema');
const cors = require('cors');
const app = express();

router.use(cors());
router.use(express.json());

router.post('/booking', async (req, res) => {
    const { movie,slot,seat} = req.body;

    try {
        const myData = new Ticket({
            movie,
            slot,
            seat
        });

        const saved = await myData.save();
        res.status(200).json({ data:myData ,message: 'Booking successful' });
    } catch (err) {
        res.status(500).json({ 
            data:null,
            message: "Booking failed"});
    }   
});

router.get('/booking', async (req, res) => {
    try {
        const myData = await Ticket.find().sort({ _id: -1 }).limit(1);

        if (myData.length === 0) {
            return res.status(200).json({ data: null, message: 'No bookings found' });
        }else {
            res.status(200).json({ data: myData[0]});
        }

    } catch (err) {
        res.status(500).json({ data: null, message: 'Failed to retrieve bookings' });
    }
});

module.exports = router;