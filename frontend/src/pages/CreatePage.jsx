import React from 'react'
import { Link } from 'react-router'
import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import api from '../components/lib/axios'

const CreatePage = () => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate an API call to create a note
    if(!title || !content) {
 
      toast.error('Please fill in both title and content fields.')
      
      setLoading(false)
      return
    }
    api.post('/notes', { title, content })
      .then(response => {
        setLoading(false)
        toast.success('Note created successfully!')
      })
      .catch(error => {
        setLoading(false)
        if(res.status === 429) {
          toast.error('Too many requests. Please try again later.')
        } else {
        console.error('Error creating note:', error)
          toast.error('Error creating note. Please try again.')
          }
      })

  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto py-8">
        <Link to="/" className="text-blue-500 hover:underline mb-4 inline-block">
          &larr; Back to Home
        </Link>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h1 className="text-3xl font-bold mb-4 text-gray-900">Create a New Note</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Title 
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900 p-2"
                placeholder="Enter note title"
              />
            </div>
            <div>
              <label htmlFor="content" className="block text-sm font-medium text-gray-700">
                Content
              </label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900 p-2"
                rows={4}
                placeholder="Enter note content"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Creating...' : 'Create Note'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreatePage