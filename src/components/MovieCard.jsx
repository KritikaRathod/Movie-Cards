import React from 'react'

const MovieCard = ({ movie }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden w-full sm:w-80 m-4">
    <img src={movie.image} alt={movie.title} className="w-full h-48 object-cover" />
    <div className="p-4">
      <h2 className="text-lg font-bold">{movie.title}</h2>
      <h3 className="text-gray-600 text-sm mb-2">{movie.subtitle}</h3>
      <p className="text-sm text-gray-700 mb-4">{movie.description}</p>
      <div className="flex items-center justify-between">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-yellow-500">★</span>
          ))}
        </div>
        <span className="bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded">
          {movie.rating}
        </span>
      </div>
    </div>
  </div>
)

export default MovieCard