"use client"

import { useEffect, useState } from "react"
import api from "../utils/api"

const AdminHome = () => {
  const [activities, setActivities] = useState([])

  useEffect(() => {
    const fetchActivities = async () => {
      const res = await api.get("/api/admin/activities")
      setActivities(res.data)
    }
    fetchActivities()
  }, [])

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Recent Activities</h1>
      <div className="mt-4">
        {activities.map((activity) => (
          <div key={activity._id} className="bg-white p-4 rounded shadow-md mb-4">
            <p>{activity.description}</p>
            <p className="text-sm text-gray-500">{activity.location}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminHome

