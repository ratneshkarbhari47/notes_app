import React from 'react'

const NotesNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">  
      <h2 className="text-2xl font-bold mb-4 text-white">No Notes Found</h2>
      <p className="text-indigo-400">You haven't created any notes yet. Start by creating a new note!</p>
    </div>
  )
}

export default NotesNotFound