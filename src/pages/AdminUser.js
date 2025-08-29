import { useNavigate } from "react-router-dom"

const AdminUser = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Admin Profile</h1>
      <button onClick={handleLogout} className="bg-red-500 text-white p-2 rounded mt-4">
        Logout
      </button>
    </div>
  )
}

export default AdminUser

