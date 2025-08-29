"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import api from "../utils/api"

const Home = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const [lostResponse, foundResponse] = await Promise.all([api.get("/items/lost"), api.get("/items/found")])
        const allItems = [...lostResponse.data, ...foundResponse.data]
        setItems(allItems)
      } catch (err) {
        console.error("Error fetching items:", err)
        setError("Failed to load items. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [])

  const handleClaim = async (itemId, itemType) => {
    try {
      await api.put(`/items/${itemId}/${itemType === "lost" ? "found" : "claim"}`)
      // Update the item status in the local state
      setItems(items.map((item) => (item._id === itemId ? { ...item, status: "returned" } : item)))
    } catch (err) {
      console.error("Error claiming item:", err)
      setError("Failed to claim item. Please try again.")
    }
  }

  if (loading) return <div className="text-center py-4">Loading items...</div>
  if (error) return <div className="text-red-500 text-center py-4">{error}</div>

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Lost and Found Items</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item._id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 bg-gray-200">
              {item.images && item.images.length > 0 ? (
                <img
                  src={`http://localhost:5000/${item.images[0]}`}
                  alt={item.description}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.src = "/placeholder.svg?height=200&width=400"
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500">No image available</div>
              )}
            </div>
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{item.description}</h2>
              <p className="text-gray-600 mb-2">Location: {item.location}</p>
              <p className="text-gray-600 mb-2">Date: {new Date(item.dateLost || item.date).toLocaleDateString()}</p>
              <p className="text-gray-600 mb-2">
                Status:{" "}
                <span className={item.status === "returned" ? "text-green-500" : "text-yellow-500"}>{item.status}</span>
              </p>
              <p className="text-gray-600 mb-4">Type: {item.type}</p>
              {item.status !== "returned" && (
                <button
                  onClick={() => handleClaim(item._id, item.type)}
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300"
                >
                  {item.type === "lost" ? "Found It" : "Claim"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link
          to="/upload-lost"
          className="bg-green-500 text-white px-4 py-2 rounded mr-4 hover:bg-green-600 transition duration-300"
        >
          Report Lost Item
        </Link>
        <Link
          to="/upload-found"
          className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition duration-300"
        >
          Report Found Item
        </Link>
      </div>
    </div>
  )
}

export default Home

