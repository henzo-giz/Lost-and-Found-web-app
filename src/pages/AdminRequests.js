"use client"

import { useEffect, useState } from "react"
import api from "../utils/api"

const AdminRequests = () => {
  const [requests, setRequests] = useState([])

  useEffect(() => {
    const fetchRequests = async () => {
      const res = await api.get("/api/admin/requests")
      setRequests(res.data)
    }
    fetchRequests()
  }, [])

  const handleApprove = async (id) => {
    await api.put(`/api/admin/approve-claim/${id}`, { status: "approved" })
    setRequests(requests.filter((request) => request._id !== id))
  }

  const handleDeny = async (id) => {
    await api.put(`/api/admin/approve-claim/${id}`, { status: "denied" })
    setRequests(requests.filter((request) => request._id !== id))
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Claim Requests</h1>
      <div className="mt-4">
        {requests.map((request) => (
          <div key={request._id} className="bg-white p-4 rounded shadow-md mb-4">
            <p>{request.description}</p>
            <p className="text-sm text-gray-500">{request.location}</p>
            <div className="mt-2">
              <button onClick={() => handleApprove(request._id)} className="bg-green-500 text-white p-2 rounded mr-2">
                Approve
              </button>
              <button onClick={() => handleDeny(request._id)} className="bg-red-500 text-white p-2 rounded">
                Deny
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminRequests

