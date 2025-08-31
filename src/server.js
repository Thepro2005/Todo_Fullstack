import express from 'express'
import path from 'path'
import {dirname} from 'path';
import { fileURLToPath } from 'url';
import authroutes from './routes/authRoutes.js'
import todoroutes from './routes/todoRoutes.js'
import authMiddleware from './middleware/authMiddleware.js';

const __filename= fileURLToPath(import.meta.url);
const __dirname= dirname(__filename);

const PORT= process.env.PORT|| 5000
const app=express();

app.use(express.static(path.join(__dirname, '../public')))
app.use(express.json())
app.use('/auth', authroutes)
app.use('/todos', authMiddleware, todoroutes)

app.get('/', (req,res)=> {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.listen(PORT, ()=>{
    console.log(`Server has started on port: ${PORT}`);
})