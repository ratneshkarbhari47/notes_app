import React from 'react'
import RateLimitedUI from '../components/RateLimitedUI'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import { useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import NotesNotFound from '../components/NotesNotFound'
import NoteCard from '../components/NoteCard'

const HomePage = () => {

  const [isRateLimited, setIsRateLimited] = useState(false)
  const [notes, setNotes] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/notes')
      
        
        let data = response.data
      
        setNotes(data)
        setIsLoading(false)
        setIsRateLimited(false)
        
      }catch (error) {
        console.error('Error fetching notes:', error) 
        if(error.response && error.response.status === 429) {
          setIsRateLimited(true)
          toast.error('You have exceeded the rate limit. Please try again later.')
        }else{
          toast.error('An error occurred while fetching notes. Please try again later.')
        }
      }
    }
    fetchNotes()
  },[])

  return (
    <div className="min-h-screen">
      <Navbar/>
      {isRateLimited && <RateLimitedUI />}
      <div className="max-w-7xl mx-auto p-4 mt-6">
        {isLoading && <div className="text-center text-primary py-10">Loading notes...</div>}

        {notes.length === 0 && !isRateLimited && <NotesNotFound />}
    
        {notes.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes}/>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default HomePage