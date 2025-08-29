import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const LostItem = () => {
  const [lostItems, setLostItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchLostItems();
  }, []);

  const fetchLostItems = async () => {
    try {
      setLoading(true);
      const res = await api.get('/items/lost');
      setLostItems(res.data);
      setError('');
    } catch (err) {
      console.error('Failed to fetch lost items', err);
      setError('Failed to load lost items. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleFoundIt = async (itemId) => {
    try {
      await api.put(`/items/${itemId}/found`);
      // Refresh the items list
      fetchLostItems();
    } catch (err) {
      console.error('Error marking item as found:', err);
      setError('Failed to update item status. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Lost Items</h1>
          <button
            onClick={() => navigate('/upload-lost')}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Report Lost Item
          </button>
        </div>

        {/* Loading and Error States */}
        {loading && <p className="text-center py-4">Loading items...</p>}
        {error && <p className="text-red-500 text-center py-4">{error}</p>}

        {/* List of Lost Items */}
        {!loading && !error && lostItems.length === 0 && (
          <p className="text-center py-4">No lost items reported yet.</p>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lostItems.map((item) => (
            <div key={item._id} className="bg-white p-4 rounded-lg shadow-md flex flex-col">
              {/* Image */}
              <div className="h-48 mb-4 overflow-hidden rounded-lg">
                {item.images && item.images.length > 0 ? (
                  <img
                    src={`http://localhost:5000/${item.images[0]}`}
                    alt={item.description}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/placeholder.svg?height=200&width=400';
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-500">No image available</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-lg font-semibold mb-2">{item.description}</p>

              {/* Location and Date */}
              <div className="text-sm text-gray-600 mb-2">
                <p>
                  <span className="font-medium">Location:</span> {item.location}
                </p>
                <p>
                  <span className="font-medium">Date Lost:</span>{' '}
                  {new Date(item.dateLost || item.date).toLocaleDateString()}
                </p>
              </div>

              {/* Status */}
              <p className="text-sm font-medium mb-2">
                Status: <span className={item.status === 'returned' ? 'text-green-500' : 'text-yellow-500'}>{item.status}</span>
              </p>

              {/* Found It Button */}
              {item.status !== 'returned' && (
                <button
                  onClick={() => handleFoundIt(item._id)}
                  className="mt-auto bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                >
                  Found It
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LostItem;
