"use client"

import { useEffect, useState } from "react"
import api from "../utils/api"

const AdminUnclaim = () => {
  const [unclaimedItems, setUnclaimedItems] = useState([])

  useEffect(() => {
    const fetchUnclaimedItems = async () => {
      const res = await api.get("/api/admin/unclaimed")
      setUnclaimedItems(res.data)
    }
    fetchUnclaimedItems()
  }, [])

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Unclaimed Items</h1>
      <div className="mt-4">
        {unclaimedItems.map((item) => (
          <div key={item._id} className="bg-white p-4 rounded shadow-md mb-4">
            <p>{item.description}</p>
            <p className="text-sm text-gray-500">{item.location}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminUnclaim

