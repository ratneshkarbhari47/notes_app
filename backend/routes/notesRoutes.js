import express from "express"
const router = express.Router()
import { getAllNotes,createNote,updateNote,deleteNote } from "../src/controllers/notesController.js"


// Routes
router.get("/", getAllNotes)
router.post("/", createNote)
router.put("/:id", updateNote)
router.delete("/:id", deleteNote)
export default router

