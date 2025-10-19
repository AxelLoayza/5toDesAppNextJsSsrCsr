import Image from 'next/image'

interface MovieData {
  Title: string
  Year: string
  Poster?: string
  Genre?: string
  imdbRating?: string
  Plot?: string
  imdbID?: string
}

export default function MovieCard({ movie }: { movie: MovieData }) {
  // Simular horarios de funciones
  const showtimes = ['13:00', '16:00', '19:30', '22:00']

  return (
    <article className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border-2 border-gray-700">
      <div className="flex gap-4 p-4">
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <div className="relative w-32 h-48 rounded overflow-hidden">
            <Image src={movie.Poster} alt={movie.Title} fill sizes="128px" className="object-cover" />
          </div>
        ) : (
          <div className="w-32 h-48 bg-gray-700 rounded flex items-center justify-center text-gray-400">No Image</div>
        )}
        <div className="flex-1">
          <h3 className="text-xl font-bold">{movie.Title} <span className="text-sm text-gray-400">({movie.Year})</span></h3>
          <p className="text-sm text-gray-300 mt-2 line-clamp-3">{movie.Plot}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {showtimes.map(s => (
              <button key={s} className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm font-semibold">{s}</button>
            ))}
          </div>

          <div className="mt-3 text-xs text-gray-400">
            <span className="mr-2">⭐ {movie.imdbRating || '-'}</span>
            <span className="px-2 py-0.5 bg-gray-700 rounded">Sala 1</span>
          </div>
        </div>
      </div>
    </article>
  )
}
