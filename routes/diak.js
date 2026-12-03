import express from 'express';
import db from '../config/db.js';

const router = express.Router();

// osszes diak lekerdezese
router.get('/', async (req, res) => {
    try {
        const [result] = await db.query(`SELECT diak.id, diak.nev, iskola, szazalek, verseny_id, versenyek.nev AS verseny, versenyek.datum FROM diak INNER JOIN versenyek ON verseny_id = versenyek.id`)
        res.json(result);
    } catch (error) {
        console.log(error);
        status(500).json({error: "Internal server error"});
    }
});

// diak hozzaaadasa
router.post('/', async (req, res) => {
    try {
        const {nev, iskola, diak, verseny_id} = req.body;
        const [result] = await db.query(`INSERT INTO diak (nev, iskola, szazalek, verseny_id) VALUES (?,?,?,?)`, [nev, iskola, diak, verseny_id])
        res.status(201).json({message: "Created"});
    } catch (error) {
        console.log(error);
        status(400).json({error: "Bad request"});
    }
})

export default router;