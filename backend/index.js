import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10
});

// SIGNUP
app.post('/api/auth/signup', async (req, res) => {
    const { Fname, Lname, Email, Password, Phone } = req.body;

    if (!Fname || !Lname || !Email || !Password || !Phone) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const conn = await db.getConnection();
    try {
        const [existing] = await conn.query(
            'SELECT CustID FROM customer WHERE Email = ?',
            [Email]
        );
        if (existing.length > 0) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        const hash = await bcrypt.hash(Password, 10);

        await conn.beginTransaction();

        const [result] = await conn.query(
            'INSERT INTO customer (Fname, Lname, Email, Password_hash) VALUES (?, ?, ?, ?)',
            [Fname, Lname, Email, hash]
        );

        await conn.query(
            'INSERT INTO customer_phone (CustID, Phone) VALUES (?, ?)',
            [result.insertId, Phone]
        );

        await conn.commit();

        res.status(201).json({
            message: 'Customer registered successfully',
            CustID: result.insertId
        });
    } catch (err) {
        await conn.rollback();
        console.error(err);
        res.status(500).json({ message: 'Signup failed' });
    } finally {
        conn.release();
    }
});

// LOGIN
app.post('/api/auth/login', async (req, res) => {
    const { Email, Password } = req.body;

    if (!Email || !Password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    try {
        const [rows] = await db.query(
            'SELECT * FROM customer WHERE Email = ?',
            [Email]
        );

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const customer = rows[0];
        const valid = await bcrypt.compare(Password, customer.Password_hash);

        if (!valid) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const token = jwt.sign(
            { CustID: customer.CustID, Email: customer.Email },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            message: 'Login successful',
            token,
            customer: {
                CustID: customer.CustID,
                Fname: customer.Fname,
                Lname: customer.Lname,
                Email: customer.Email
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Login failed' });
    }
});



// TURF PROFILE
app.get('/api/turfs/:id', async (req, res) => {
    const turfID = req.params.id;

    try {
        // Get turf information
        const [turfRows] = await db.query(
            'SELECT * FROM turf WHERE TurfID = ?',
            [turfID]
        );

        if (turfRows.length === 0) {
            return res.status(404).json({
                message: 'Turf not found'
            });
        }

        // Get available sports
        const [sports] = await db.query(
            'SELECT Sport_type FROM turf_sport_type WHERE TurfID = ?',
            [turfID]
        );

        // Get operating hours
        const [hours] = await db.query(
            `SELECT Day, Open_time, Close_time
             FROM turf_operating_hours
             WHERE TurfID = ?
             ORDER BY FIELD(Day, 'Sunday', 'Monday', 'Tuesday',
             'Wednesday', 'Thursday', 'Friday', 'Saturday')`,
            [turfID]
        );

        res.json({
            turf: turfRows[0],
            sports: sports,
            hours: hours
        });

    } catch (err) {
        console.error('Turf Profile Error:', err);
        res.status(500).json({
            message: 'Failed to retrieve turf profile'
        });
    }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));