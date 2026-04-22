import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function SeatSelection() {
  const { showId } = useParams();
  const navigate = useNavigate();

  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [price, setPrice] = useState(0);

  useEffect(() => {
    fetchSeats();
  }, []);

  const fetchSeats = async () => {
    try {
      const res = await api.get(`movies/seats/?show=${showId}`);
      setSeats(res.data);

      // assume all seats same price
      if (res.data.length > 0) {
        setPrice(100); // or fetch from show API later
      }
    } catch (err) {
      console.log(err);
    }
  };

  // 🎯 Toggle seat
  const handleSeatClick = (seat) => {
    if (seat.is_booked) return;

    if (selectedSeats.includes(seat.id)) {
      setSelectedSeats(selectedSeats.filter(id => id !== seat.id));
    } else {
      setSelectedSeats([...selectedSeats, seat.id]);
    }
  };

  // 🎯 Group seats by row
  const groupedSeats = seats.reduce((acc, seat) => {
    const row = seat.seat_number[0];
    if (!acc[row]) acc[row] = [];
    acc[row].push(seat);
    return acc;
  }, {});

  // 🎯 Selected seat names
  const selectedSeatNames = seats
    .filter(seat => selectedSeats.includes(seat.id))
    .map(seat => seat.seat_number);

  // 🎯 Total price
  const totalPrice = selectedSeats.length * price;

  // 🎯 Booking
  const handleBooking = async () => {
  if (selectedSeats.length === 0) {
    alert("Select seats first");
    return;
  }

  try {
    const res = await api.post("bookings/create/", {
      show_id: showId,
      seat_ids: selectedSeats,
    });

    // ✅ Pass bookingId to checkout
    navigate("/checkout", {
      state: { bookingId: res.data.id }
    });

  } catch (err) {
    console.log(err)
    alert("Booking failed");
  }
};
  return (
    <div className="p-6">

      {/* 🎬 Screen */}
      <div className="text-center mb-6">
        <div className="bg-gray-400 h-2 w-1/2 mx-auto rounded"></div>
        <p className="text-sm mt-2">SCREEN</p>
      </div>

      {/* 🎨 Seat Grid */}
      {Object.keys(groupedSeats).map((row) => (
        <div key={row} className="flex justify-center gap-3 mb-3">
          <span className="w-6">{row}</span>

          {groupedSeats[row].map((seat) => {
            const isSelected = selectedSeats.includes(seat.id);

            return (
              <div
                key={seat.id}
                onClick={() => handleSeatClick(seat)}
                className={`
                  w-10 h-10 flex items-center justify-center rounded cursor-pointer text-sm
                  ${seat.is_booked ? "bg-red-500 text-white cursor-not-allowed" : ""}
                  ${isSelected ? "bg-blue-500 text-white" : ""}
                  ${!seat.is_booked && !isSelected ? "bg-gray-300" : ""}
                `}
              >
                {seat.seat_number}
              </div>
            );
          })}
        </div>
      ))}

      {/* 🎨 Legend */}
      <div className="flex justify-center gap-6 mt-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-300"></div>
          <span>Available</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500"></div>
          <span>Selected</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500"></div>
          <span>Booked</span>
        </div>
      </div>

      {/* 🧾 Selected Seats */}
      <div className="mt-6 text-center">
        <h2 className="font-bold">Selected Seats:</h2>
        <p>{selectedSeatNames.join(", ") || "None"}</p>
      </div>

      {/* 💰 Price */}
      <div className="mt-4 text-center font-bold">
        Total: ₹{totalPrice}
      </div>

      {/* 🚀 Button */}
      <div className="text-center mt-6">
        <button
          onClick={handleBooking}
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          Proceed to Payment
        </button>
      </div>

    </div>
  );
}

export default SeatSelection;