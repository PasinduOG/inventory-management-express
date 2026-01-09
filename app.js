import express from "express"
import { configDotenv } from "dotenv"
const app = express()
configDotenv()

app.get("/", (req, res) => {
    res.send("Hello Express")
})

const port = process.env.PORT;
app.listen(port, () => {
    console.log(`Server now listening to http://localhost:${port}`)
})