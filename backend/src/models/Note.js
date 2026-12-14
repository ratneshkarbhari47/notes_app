import mongoose from "mongoose"

/*
1 create a schema for the note model
2 create a model for the note schema
3 export the note model

*/

const noteSchema = mongoose.Schema(
    {
        title: {    
            type: String,
            required: [true, "Please add a title for the note"]
        },
        content: {    
            type: String,
            required: [true, "Please add content for the note"]
        }
    },
    {
        timestamps: true
    }
)

const Note = mongoose.model("Note", noteSchema)

export default Note