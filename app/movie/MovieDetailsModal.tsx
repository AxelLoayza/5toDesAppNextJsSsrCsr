"use client"

import { useEffect, useState } from 'react'
import axios from 'axios'
import Image from 'next/image'

interface MovieDetail {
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
  imdbRating?: string
  imdbID?: string
  Type?: string
  Response?: string
}

export default function MovieDetailsModal({ imdbID, onClose }:{ imdbID:string, onClose: ()=>void }) {
  const [movie, setMovie] = useState<MovieDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      try {
        const res = await axios.get(`https://www.omdbapi.com/?apikey=fb9cae52&i=${imdbID}`)
        if (mounted) setMovie(res.data as MovieDetail)
      } catch {
        // ignore
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [imdbID])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-gray-900 text-white max-w-3xl w-full rounded-lg overflow-hidden">
        <div className="p-4 flex justify-between items-center border-b border-gray-800">
          <h3 className="text-xl font-bold">Detalle</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">Cerrar ✕</button>
        </div>

        <div className="p-4">
          {loading && <p>Cargando...</p>}
          {movie && (
            <div className="flex gap-4">
              {movie.Poster && movie.Poster !== 'N/A' ? (
                <div className="relative w-40 h-56 rounded overflow-hidden">
                  <Image src={movie.Poster} alt={movie.Title} fill sizes="160px" className="object-cover" />
                </div>
              ) : (
                <div className="w-40 h-56 bg-gray-700 rounded flex items-center justify-center text-gray-400">No Image</div>
              )}
              <div>
                <h4 className="text-2xl font-bold">{movie.Title} <span className="text-gray-400 text-sm">({movie.Year})</span></h4>
                <p className="mt-2 text-gray-300">{movie.Plot}</p>
                <div className="mt-4 text-sm text-gray-400">
                  <p>Director: {movie.Director}</p>
                  <p>Actores: {movie.Actors}</p>
                  <p>Género: {movie.Genre}</p>
                  <p>IMDB: {movie.imdbRating}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
