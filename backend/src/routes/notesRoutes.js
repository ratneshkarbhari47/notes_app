import express from "express"
const router = express.Router()
import { getAllNotes,getNoteById,createNote,updateNote,deleteNote } from "../controllers/notesController.js"


// Routes
router.get("/", getAllNotes)
router.get("/:id", getNoteById) // Assuming you have a controller function to get a note by ID
router.post("/", createNote)
router.put("/:id", updateNote)
router.delete("/:id", deleteNote)
export default router

