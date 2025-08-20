const {Pool} = require("pg")
require("dotenv").config()

const connectionDb = new Pool({
  user: process.env.DB_USER,       // your PostgreSQL username
  host:process.env.DB_HOST,     // database host
  database: process.env.DB_DATABASE, // your created database name
  password: process.env.DB_PASSWORD, // your PostgreSQL password
  port: process.env.DB_PORT,             // default PostgreSQL port
});

connectionDb.connect()
.then(()=>console.log("database connected successfully"))
.catch((err)=>console.log("database not connect"))

module.exports = connectionDb