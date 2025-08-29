"use client"

import { useState } from "react"
import api from "../utils/api"
import { useNavigate, Link } from "react-router-dom"

const SignUp = () => {
  const [idNumber, setIdNumber] = useState("")
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [profilePicture, setProfilePicture] = useState(null)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleFileChange = (e) => {
    setProfilePicture(e.target.files[0])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validate input
    if (!idNumber || !email || !name || !password || !confirmPassword) {
      setError("All fields are required!")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!")
      return
    }

    const formData = new FormData()
    formData.append("idNumber", idNumber)
    formData.append("email", email)
    formData.append("name", name)
    formData.append("password", password)
    if (profilePicture) {
      formData.append("profilePicture", profilePicture)
    }

    try {
      setError("")
      const res = await api.post("/auth/signup", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      localStorage.setItem("token", res.data.token)
      localStorage.setItem("user", JSON.stringify(res.data.user))
      navigate("/") // Redirect to home on success
    } catch (err) {
      setError(err.response?.data?.message || "Sign-up failed")
      console.error("Registration error:", err.response ? err.response.data : err)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl mb-4 font-bold text-center">Sign Up</h2>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        {/* Profile Picture Upload */}
        <div className="mb-4">
          <label className="block text-sm mb-2">Profile Picture</label>
          <input type="file" onChange={handleFileChange} accept="image/*" className="w-full p-2 border rounded" />
        </div>

        {/* ID Number */}
        <div className="mb-4">
          <label className="block text-sm mb-2">ID Number</label>
          <input
            type="text"
            value={idNumber}
            onChange={(e) => setIdNumber(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-sm mb-2">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-sm mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>

        {/* Confirm Password */}
        <div className="mb-4">
          <label className="block text-sm mb-2">Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>

        {/* Submit Button */}
        <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          Sign Up
        </button>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </form>
    </div>
  )
}

export default SignUp

