import { Link, useNavigate } from "react-router-dom"

const Navbar = () => {
  const navigate = useNavigate()
  const isAuthenticated = localStorage.getItem("token")
  const user = JSON.parse(localStorage.getItem("user"))

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  return (
    <nav
      className="p-4"
      style={{
        // background: "rgb(32,165,194)",
        background: "linear-gradient(90deg, rgba(32,165,194,1) 0%, rgba(0,115,198,1) 93%)",
      }}
    >
      <div className="container mx-auto flex justify-between items-center font-semibold">
        <Link to="/" className="text-white text-xl font-bold font-serif">
          ItemTrack
        </Link>
        <div className="flex space-x-4">
          <Link to="/" className="text-white hover:text-black">
            Home
          </Link>
          <Link to="/lost" className="text-white hover:text-black">
            Lost Items
          </Link>
          <Link to="/found" className="text-white hover:text-black">
            Found Items
          </Link>
          {isAuthenticated && user?.role === "admin" && (
            <Link to="/admin" className="text-white hover:text-black">
              Admin Dashboard
            </Link>
          )}
          {isAuthenticated ? (
            <>
              <Link to="/user" className="text-white hover:text-black">
                Profile
              </Link>
              <button onClick={handleLogout} className="text-white hover:text-black">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="text-white hover:text-black">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar

