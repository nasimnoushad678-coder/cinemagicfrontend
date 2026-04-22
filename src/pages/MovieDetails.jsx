import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();
  const [shows, setShows] = useState([]);

  useEffect(() => {
    fetchShows();
  }, []);

  const fetchShows = async () => {
    try {
      const res = await api.get(`movies/shows/?movie=${id}`);
      setShows(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Available Shows
      </h1>

      <div className="space-y-4">
        {shows.map((show) => (
          <div
            key={show.id}
            className="border p-4 rounded flex justify-between"
          >
            <div>
              <p>🎭 Theatre: {show.theatre}</p>
              <p>⏰ Time: {show.start_time}</p>
              <p>💰 Price: ₹{show.price}</p>
            </div>

            {/* ✅ FIX: Move Link inside map */}
            <Link to={`/seats/${show.id}`}>
              <button className="bg-black text-white px-4 py-2 rounded">
                Book Now
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieDetails;