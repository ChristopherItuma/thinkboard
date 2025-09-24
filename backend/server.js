import express from "express"
import noteRoutes from "./routes/notesRoutes.js"
import { databaseConnection } from "./config/db.js"
import { rateLimiter } from "./middlewares/rateLimiter.js"
import cors from "cors"
const app = express()
app.use(express.json())
app.use(cors())
app.use(rateLimiter)


app.use("/api/notes", noteRoutes)
databaseConnection().then(()=>{
app.listen(process.env.PORT, ()=>console.log("server is running at port 5001"))
})
