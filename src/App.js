import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import LostItem from "./pages/LostItem"
import FoundItem from "./pages/FoundItem"
import User from "./pages/User"
import UploadLostItem from "./pages/UploadLostItem"
import UploadFoundItem from "./pages/UploadFoundItem"
import Navbar from "./components/Navbar"
import Login from "./pages/Login"
import SignUp from "./pages/SignUp"
import ProtectedRoute from "./components/ProtectedRoute"
import AdminHome from "./pages/AdminHome"
import AdminRequests from "./pages/AdminRequests"
import AdminUnclaim from "./pages/AdminUnclaim"
import AdminUser from "./pages/AdminUser"
import PublicPage from "./pages/PublicPage"
import ProtectedPage from "./pages/ProtectedPage"

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/public-page" element={<PublicPage />} />
        <Route path="/protected-page" element={<ProtectedPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/lost" element={<LostItem />} />
          <Route path="/found" element={<FoundItem />} />
          <Route path="/user" element={<User />} />
          <Route path="/upload-lost" element={<UploadLostItem />} />
          <Route path="/upload-found" element={<UploadFoundItem />} />
          <Route path="/admin">
            <Route index element={<AdminHome />} />
            <Route path="requests" element={<AdminRequests />} />
            <Route path="unclaim" element={<AdminUnclaim />} />
            <Route path="user" element={<AdminUser />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  )
}

export default App

