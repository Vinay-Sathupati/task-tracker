const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectToDatabase = require('./src/db/connection')

dotenv.config()

const app = express()
app.use(express.json())
app.use(cors())

const port = process.env.port
let db;

// initialize server
const initializeDbAndServer = async () =>{
    try{
        db = await connectToDatabase()

        app.locals.db = db
        
        app.listen(port, ()=>{
            console.log(`Server Running at http://localhost:${port}/`)
        })
    } catch (error) {
        console.log(`DB Error: ${error.message}`)
        process.exit(1)
    }
}

initializeDbAndServer();


//Routes
const usersRoute = require('./src/routes/users.router')
const tasksRoute = require('./src/routes/tasks.router')


app.use('/users/', usersRoute)
app.use('/tasks/', tasksRoute)