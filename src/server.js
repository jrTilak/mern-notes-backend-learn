import express from 'express'
import mongoose from 'mongoose';
import dotenv from 'dotenv'
import { authRoute } from './routes/auth.route.js';
import { noteRoute } from './routes/note.route.js';
import cors from "cors"
dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/auth", authRoute)
app.use("/notes", noteRoute)


mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected!')
        app.listen(5000)
        console.log("Server start at 5000")
    }).catch((err) => {
        console.log(err)
    })
