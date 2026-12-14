import { PenSquareIcon, TrashIcon } from 'lucide-react'
import {Link} from 'react-router'
import { formatDate } from './lib/utils'
import api from './lib/axios'
import toast from 'react-hot-toast'

const NoteCard = ({ note, setNotes }) => {

  

  const handleDelete = async (e, id) => {
    e.preventDefault()
    // Implement delete functionality here
    if(!window.confirm('Are you sure you want to delete this note?')) return;



    try{
      await api.delete(`/notes/${id}`)
      setNotes(prevNotes => prevNotes.filter(note => note._id !== id))
      toast.success('Note deleted successfully.')
    }catch{
      toast.error('Error deleting note. Please try again.')
    }
    
    
    
  }

  return (
    <Link to={`/notes/${note._id}`} className="card bg-base-100 hover:shadow-lg transition-all duration-200 
      border-t-4 border-solid border-[#00FF9D]"
    >
      <div className="card-body">
        <h3 className="text-lg font-boldmb-2 card-title text-base-content">{note.title}</h3>
        <p className="text-base-content/70 line-clamp-3">{note.content}</p>
        <div className="card-actions justify-end text-sm text-base-content/50">
          <span className="text-sm text-base-content/50">{formatDate(note.createdAt)}</span>
          <div className="flex items-center gap-1">
            <PenSquareIcon className="w-4 h-4" />
            <button className="btn btn-ghost btn-xs text-red-400" onClick={(e) => handleDelete(e, note._id)}>
              <TrashIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default NoteCard