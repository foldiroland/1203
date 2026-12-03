import express from 'express';
import db from '../config/db.js';


const router = express.Router();

// osszes verseny lekerdezese
router.get('/', async (req, res) => {
    try {
        const [result] = await db.query(`SELECT * FROM versenyek`)
        res.json(result);
    } catch (error) {
        console.log(error);
        status(500).json({error: "Internal server error"});
    }
});

// verseny datumanak modositasa
router.put('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const {datum} = req.body;
        const [result] = await db.query(`UPDATE versenyek SET datum = ? WHERE id = ?`, [datum, id]); 
        const [lekerdezes] = await db.query(`SELECT * FROM versenyek WHERE id LIKE ?`, [id]);
        res.status(200).json(lekerdezes)
    } catch (error) {
        console.log(error);
        res.status(400).json({error: "Érvénytelen dátumformátum. Használj YYYY-MM-DD formátumot!"})
    }
})

export default router;