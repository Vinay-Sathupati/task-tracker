const dotenv = require('dotenv')
const {open} = require('sqlite')
const sqlite3 = require('sqlite3')
const path = require('path')


dotenv.config()

const dbpath = process.env.dbpath

const connectToDatabase = async () =>{
    const db = await open({
        filename: dbpath,
        driver: sqlite3.Database
    });

    await db.exec('PRAGMA foreign_keys = ON;');

    console.log('DB initialized')
    return db
}


module.exports = connectToDatabase