import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import connectdb from './db/db.js'
import route from './routes/routes.js'

dotenv.config()

const app = express();
const PORT = process.env.PORT || 5000

connectdb();

app.use(express.json())
app.use(cors());


// http:localpost:5000/todo/
app.use('/todo',route)

app.listen(PORT, () => {
    console.log (`server is running in ${PORT}`);
})