import React from 'react'
import MovieCard from './components/MovieCard'

const movies = [
  {
    title: 'Kingsglaive',
    subtitle: 'Final Fantasy XV',
    description: 'King Regis, who oversees the land of Lucis...',
    image: 'https://occ-0-8407-92.1.nflxso.net/dnm/api/v6/Z-WHgqd_TeJxSuha8aZ5WpyLcX8/AAAABWG7EuCNaZlkZh7EUrDvNNwyQc5sOajE5g_7grDsOToQx-xGgAR3dct5UI_zAU672mc8oDF4PAqzWm7MrS5MuezJH-Q5w-RssEPW.jpg?r=86e',
    rating: 4.5
  },
  {
    title: 'Final Fantasy',
    subtitle: 'Spirits Within',
    description: 'A scientist makes a last stand on Earth...',
    image: 'https://a.ltrbxd.com/resized/sm/upload/gb/m7/75/qu/final%20fantasy-1200-1200-675-675-crop-000000.jpg?v=6200619fd6',
    rating: 4.5
  },
  {
    title: 'Ghost in The Shell',
    subtitle: 'Ghost In The Shell',
    description: 'A hacker known as the Puppet Master...',
    image: 'https://m.media-amazon.com/images/M/MV5BYzllNGRjYTctY2Q2MS00M2Y3LWE5ZTktODc5ZmMwODE5OTVlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    rating: 5
  }
]

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold text-center mb-6"> Movie Cards</h1>
      <div className="flex flex-wrap justify-center">
        {movies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>
    </div>
  )
}


export default App