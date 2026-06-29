import { useState } from "react";
import movies from "./movies";
import Navbar from "./components/Navbar";
import MovieCard from "./components/MovieCard";
import MovieDetail from "./components/MovieDetail";
import CinemaInfo from "./components/CinemaInfo";
import Feedback from "./components/Feedback";
import "./App.css";

function App() {
  const [selectedMovie, setSelectedMovie] = useState(movies[0]);
  const [search, setSearch] = useState("");

  const filteredMovies = movies.filter((movie) =>
    movie.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <Navbar search={search} setSearch={setSearch} />

      <div className="movie-list">
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onClick={() => setSelectedMovie(movie)}
          />
        ))}
      </div>

      <div className="content">
        {selectedMovie && <MovieDetail movie={selectedMovie} />}
        {selectedMovie && <CinemaInfo cinema={selectedMovie.cinema || {}} />}
      </div>

      {selectedMovie && <Feedback feedback={selectedMovie.feedback || []} />}
    </div>
  );
}

export default App;