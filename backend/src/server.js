
import express from "express"
import notesRoutes from "./routes/notesRoutes.js"
import connectDb from "./config/db.js"
import dotenv from "dotenv"
import rateLimiter from "./middlewares/rateLimiter.js"
import cors from "cors"

dotenv.config()

const app = express();


app.use(express.json())

app.use(cors()) // Enable CORS for all routes


// app.use((req, res, next) => {
//   console.log("request method:", req.method, "request url:", req.url)
//   next()
// })

app.use(rateLimiter) // Apply the rate limiter middleware to all routes

app.use("/api/notes", notesRoutes)


connectDb().then(() => {
    
  // Start the server
  app.listen(process.env.PORT, () => {
    console.log("Server is running on port 3000")
  })
}).catch((error) => {
  console.error("Error connecting to the database:", error)
  process.exit(1) // Exit the process with an error code
});

