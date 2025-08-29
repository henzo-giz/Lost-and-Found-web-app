"use client"

import { useState } from "react"
import api from "../utils/api"
import { useNavigate } from "react-router-dom"

const UploadFoundItem = () => {
  const [description, setDescription] = useState("")
  const [location, setLocation] = useState("")
  const [dateFound, setDateFound] = useState("")
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!description || !location || !dateFound) {
      setError("Please fill in all required fields")
      return
    }

    const formData = new FormData()
    formData.append("description", description)
    formData.append("location", location)
    formData.append("dateLost", dateFound) // Using dateLost field for consistency with backend

    // Append each image file to formData
    for (let i = 0; i < images.length; i++) {
      formData.append("images", images[i])
    }

    try {
      setLoading(true)
      setError("")
      await api.post("/items/upload-found", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      navigate("/found") // Redirect after successful upload
    } catch (err) {
      console.error("Error uploading found item:", err)
      setError(err.response?.data?.message || "Failed to upload item. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files)
    if (files.length > 3) {
      setError("You can only upload up to 3 images")
      return
    }
    setImages(files)
    setError("")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Report Found Item</h1>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Images (up to 3)</label>
            <input
              type="file"
              onChange={handleImageChange}
              accept="image/*"
              multiple
              className="w-full p-2 border rounded"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the found item"
              className="w-full p-2 border rounded"
              required
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Where was it found?"
              className="w-full p-2 border rounded"
              required
            />
          </div>

          {/* Date of Found */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Found *</label>
            <input
              type="date"
              value={dateFound}
              onChange={(e) => setDateFound(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 disabled:bg-blue-300"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Report"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default UploadFoundItem

