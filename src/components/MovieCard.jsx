import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div className="border p-3 rounded shadow">
      <img src={movie.poster} alt={movie.title} />

      <h2 className="text-lg font-bold mt-2">
        {movie.title}
      </h2>

      <p>Duration: {movie.duration} mins</p>

      {/* ✅ Only ONE button wrapped in Link */}
      <Link to={`/movie/${movie.id}`}>
        <button className="bg-black text-white px-3 py-1 mt-2 rounded">
          View Shows
        </button>
      </Link>
    </div>
  );
}

export default MovieCard;