import Note from "../models/Note.js"

export async function getAllNotes (req, res)  {
    
    try{
        // sort notes by createdAt in descending order
        const notes = await Note.find().sort({ createdAt: -1 }) 
        if(notes.length === 0){
            return res.status(404).json({ message: "No notes found" })
        }
        res.status(200).json(notes)
    }  catch (error) {
        res.status(500).json({ message: "Error fetching notes", error: error.message })
    }
}

export async function createNote (req, res)  {
    try {
        const { title, content } = req.body
        const note = new Note({ title, content })
        await note.save()
        res.status(201).json(note)
    } catch (error) {
        res.status(500).json({ message: "Error creating note", error: error.message })
    }
}

export async function updateNote (req, res)  {
    try {
        const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true })
        res.status(200).json(note)
    } catch (error) {
        res.status(500).json({ message: "Error updating note", error: error.message })
    }
}

export async function deleteNote (req, res)  {
    try {
        const note = await Note.findByIdAndDelete(req.params.id)
        if(!note) {
            return res.status(404).json({ message: "Note not found" })
        }
        res.status(200).json({ message: "Note deleted", note })
    } catch (error) {
        res.status(500).json({ message: "Error deleting note", error: error.message })
    }
}

export async function getNoteById (req, res)  {
    try {
        const note = await Note.findById(req.params.id)
        if(!note) {
            return res.status(404).json({ message: "Note not found" })
        }
        res.status(200).json(note)
    } catch (error) {
        res.status(500).json({ message: "Error fetching note", error: error.message })
    }
}