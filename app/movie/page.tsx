import axios from 'axios'
import ClientMovieWidget from './Clientmovie'
import MovieCard from './MovieCard'

interface MovieData {
  Title: string
  Year: string
  Rated?: string
  Released?: string
  Runtime?: string
  Genre?: string
  Director?: string
  Writer?: string
  Actors?: string
  Plot?: string
  Language?: string
  Country?: string
  Awards?: string
  Poster?: string
  Ratings?: Array<{ Source: string; Value: string }>
  Metascore?: string
  imdbRating?: string
  imdbVotes?: string
  imdbID?: string
  Type?: string
  DVD?: string
  BoxOffice?: string
  Production?: string
  Website?: string
  Response: string
}

export default async function MoviePage() {
  // Cartelera: fetch paralelo de varias películas por título (ejemplo)
  const titles = ['The Matrix', 'Inception', 'Interstellar', 'The Dark Knight', 'Parasite', 'Avengers: Endgame']
  const requests = titles.map(t => axios.get(`https://www.omdbapi.com/?t=${encodeURIComponent(t)}&apikey=fb9cae52`))
  const responses = await Promise.all(requests)
  const movies = responses.map(r => r.data as MovieData)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8 text-white">
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-extrabold">CARTELERA - Cine Next</h1>
            <p className="text-gray-300 mt-1">Las funciones más importantes de la semana</p>
          </div>
          <div className="w-96">
            <ClientMovieWidget />
          </div>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((m) => (
            <MovieCard key={m.imdbID || m.Title} movie={m} />
          ))}
        </section>
      </div>
    </div>
  )
}
