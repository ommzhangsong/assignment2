const express = require('express');
const mysql = require('mysql2');
const app = express();
const jwt = require('jsonwebtoken');
const SECRET_KEY = 'xxxxxxxxxxxxxxxx'; // secret key for JWT
const PORT = 3000;


const pool = mysql.createPool({
    connectionLimit: 10,
    host: 'localhost',
    user: "Ryan",
    password: '123',
    database: 'assignment2'
});

app.use(express.static('./public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.post('/login', (req, res) => {

    const { account, pwd } = req.body;
    const query = 'SELECT * FROM users WHERE account = ? ';
    // login API
    pool.query(query, [account], (err, results) => {
        if (err) {
            console.error('Database query failed:', err);
            return res.status(500).json({ success: false, message: 'Database query failed' });
        }
        if (results.length === 0) {
            return res.status(401).json({ success: false, message: 'account or password wrong' });
        }

        const user = results[0];


        if (pwd === user.pwd) {

            const token = jwt.sign(
                { id: user.id, account: user.account },
                SECRET_KEY,
                { expiresIn: '1h' }
            );
            res.json({ success: true, message: 'login success', token: token });
        } else {
            res.status(401).json({ success: false, message: 'account or password wrong' });
        }
    });
});
// register API
app.post("/register", (req, rsp) => {
    const { account, pwd } = req.body;


    if (!account || !pwd) {
        return rsp.status(400).json({ success: false, message: 'account or pwd can not be empty' });
    }
    const checkQuery = 'SELECT * FROM users WHERE account = ?';
    pool.query(checkQuery, [account], (err, results) => {
        if (err) {
            console.error('Database query failed:', err);
            return rsp.status(500).json({ success: false, message: 'database query failed' });
        }
        if (results.length > 0) {
            return rsp.status(409).json({ success: false, message: 'account already exists' });
        }
        const insertQuery = "INSERT INTO users (account, pwd) VALUES (?, ?)";
        pool.query(insertQuery, [account, pwd], (err, results) => {
            if (err) {
                console.error('Database insert failed:', err);
                return rsp.status(500).json({ success: false, message: 'Registration failed' });
            }
            rsp.json({ success: true, message: 'Registration successful' });
        });

    })
    // go!!!!!
})
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);

});
