import { useEffect, useState } from "react";
import api from "../services/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get("bookings/my-bookings/");
      setBookings(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleCancel = async (id) => {
    try {
      await api.post("bookings/cancel/", {
        booking_id: id,
      });

      alert("Cancelled successfully");
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.error || "Cancel failed");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Tickets 🎟</h1>

      {bookings.map((b) => (
        <div
          key={b.id}
          className="border p-4 rounded mb-4 shadow"
        >
          <h2 className="text-lg font-bold">{b.movie}</h2>

          <p>🎭 {b.theatre}</p>
          <p>⏰ {new Date(b.time).toLocaleString()}</p>
          <p>💺 Seats: {b.seats.join(", ")}</p>
          <p>💰 ₹{b.total_price}</p>
          <p>Status: {b.status}</p>

          {b.status === "PAID" && (
            <button
              onClick={() => handleCancel(b.id)}
              className="mt-3 bg-red-500 text-white px-3 py-1 rounded"
            >
              Cancel Ticket
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default MyBookings;