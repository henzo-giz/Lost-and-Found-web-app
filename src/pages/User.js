"use client"

import { useEffect, useState } from "react"
import api from "../utils/api"
import { useNavigate } from "react-router-dom"

const User = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true)
        const res = await api.get("/auth/me")
        setUser(res.data)
        setError("")
      } catch (err) {
        console.error("Error fetching user profile:", err)
        setError("Failed to load user profile")
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login")
  }

  if (loading) return <div className="p-4 text-center">Loading profile...</div>
  if (error) return <div className="p-4 text-red-500 text-center">{error}</div>

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">User Profile</h1>

        {user && (
          <div className="space-y-4">
            {user.profilePicture && (
              <div className="flex justify-center">
                <img
                  src={`http://localhost:5000/${user.profilePicture}`}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.src = "/placeholder.svg?height=128&width=128"
                  }}
                />
              </div>
            )}

            <div className="border-t pt-4">
              <p className="text-gray-600">ID Number:</p>
              <p className="font-medium">{user.idNumber}</p>
            </div>

            <div>
              <p className="text-gray-600">Name:</p>
              <p className="font-medium">{user.name}</p>
            </div>

            <div>
              <p className="text-gray-600">Email:</p>
              <p className="font-medium">{user.email}</p>
            </div>

            <div>
              <p className="text-gray-600">Role:</p>
              <p className="font-medium capitalize">{user.role}</p>
            </div>

            <button onClick={handleLogout} className="w-full mt-6 bg-red-500 text-white p-2 rounded hover:bg-red-600">
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default User

