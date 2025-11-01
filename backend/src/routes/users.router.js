const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const router = express.Router()

//Register User API
router.post('/register/', async (request,response) =>{
    const db = request.app.locals.db;
    const secret_key = process.env.secret_key;
    const {username, email, password} = request.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const selectUserQuery = `
    SELECT * 
    FROM users
    WHERE email = ?;
    `;

    const dbUser = await db.get(selectUserQuery, [email]);

    if (dbUser === undefined) {
        //Create new user
        const createUserQuery = `
        INSERT INTO users (username, email, password)
        VALUES (?, ?, ?);
        `;
        await db.run(createUserQuery, [username, email, hashedPassword]);
        response.send('User created successfully');
    } else {
        //User already exists
        response.status(400);
        response.send('User already exists');
    }

});


//Login User API
router.post('/login/', async (request, response) =>{
    const db = request.app.locals.db;
    const secret_key = process.env.secret_key;
    const {email, password} = request.body;
    const selectUserQuery = `
    SELECT *
    FROM users
    WHERE email = ?;
    `;
    const dbUser = await db.get(selectUserQuery, [email]);
    if (dbUser === undefined){
        //Invalid user
        response.status(400);
        response.send('Invalid User');
    } else {
        //check password
        const isPasswordMatched = await bcrypt.compare(password,dbUser.password);
        if (isPasswordMatched){
            const payload = {userId: dbUser.id, email: dbUser.email};
            const jwtToken = jwt.sign(payload, secret_key);
            response.send({
                message: 'Login Success!',
                jwtToken: jwtToken
            });
        } else {
            response.status(400);
            response.send('Invalid Password');
        }
    }
});


module.exports = router;