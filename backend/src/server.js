import express from "express"
import dotenv from "dotenv"

dotenv.config()

const port = process.env.PORT
const app = express()

app.get("/", (req, res)=>{
    res.send("Love u")
})

app.listen(port, () => {
    console.log(`App is listening on port ${port}`)
})