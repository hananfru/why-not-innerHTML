import express from 'express';
import cors from 'cors'
const app = express()

app.use(express.json());
app.use(cors())
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    next()
})



app.post('/', (req, res) => {
    res.send(`<pre>${JSON.stringify(req.body, null, 2)}
         </pre>`)
})
app.listen(3000, () => console.log('Listening on port 3000'));