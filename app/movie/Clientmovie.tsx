"use client"

import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import Image from 'next/image'
import MovieDetailsModal from './MovieDetailsModal'

interface SearchResult {
  Title: string
  Year: string
  imdbID: string
  Type: string
  Poster: string
}

export default function ClientMovie() {
  const [query, setQuery] = useState('marvel')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const debounceRef = useRef<number | null>(null)
  const [panelMode, setPanelMode] = useState<'overlay' | 'bottom'>('overlay')
  const panelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    // Debounced live search
    if (!query || query.length < 2) {
      setResults([])
      setError(null)
      return
    }

    setLoading(true)
    if (debounceRef.current) window.clearTimeout(debounceRef.current)
    debounceRef.current = window.setTimeout(async () => {
      try {
        const res = await axios.get(`https://www.omdbapi.com/?apikey=fb9cae52&s=${encodeURIComponent(query)}`)
        if (res.data?.Response === 'True') {
          setResults(res.data.Search as SearchResult[])
          setError(null)
        } else {
          setResults([])
          setError(res.data?.Error || 'No se encontraron resultados')
        }
      } catch {
        setError('Error en la búsqueda')
      } finally {
        setLoading(false)
      }
    }, 400)

    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current)
    }
  }, [query])

  // Close panel when clicking outside or pressing Escape
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        // clicking outside
        // only close if panel is open (query focused or results visible)
        if (results.length > 0 || query.length > 0) {
          setQuery('')
          setResults([])
        }
      }
    }

    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setQuery('')
        setResults([])
      }
    }

    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [results, query])

  return (
    <div className="relative">
      <div className="flex items-center gap-2 mb-3">
        <div className="flex-1">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar películas o series..."
            className="w-full p-2 bg-gray-800 text-white border-2 border-gray-700 rounded"
            onFocus={() => { /* open panel by starting to type */ }}
          />
        </div>
        <div className="flex gap-2">
          <button onClick={() => setPanelMode(panelMode === 'overlay' ? 'bottom' : 'overlay')} className="px-3 py-1 bg-gray-700 rounded text-sm text-white">Modo: {panelMode === 'overlay' ? 'Overlay' : 'Abajo'}</button>
        </div>
      </div>

      {/* Overlay mode */}
      {panelMode === 'overlay' && (results.length > 0 || query.length > 0) && (
        <div className="fixed inset-0 z-40 flex items-start justify-center pointer-events-auto">
          <div className="absolute inset-0 bg-black/60" />
          <div ref={panelRef} className="relative z-50 mt-20  px-2">
            <div className="bg-gray-900 rounded-lg p-4 border-2 border-gray-700 ">
              <div className="flex justify-between items-center mb-2">
                <div className="text-white font-semibold">Resultados de búsqueda</div>
                <button onClick={() => { setQuery(''); setResults([]) }} className="text-gray-400">Cerrar</button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
                {loading && <p className="text-gray-300">Buscando...</p>}
                {error && <p className="text-red-500">{error}</p>}
                {results.map(r => (
                  <button
                    key={r.imdbID}
                    onClick={() => setSelectedId(r.imdbID)}
                    className="text-left bg-gray-800 p-2 rounded hover:scale-105 transition-transform"
                  >
                    {r.Poster && r.Poster !== 'N/A' ? (
                      <div className="relative w-full h-40 mb-2 rounded-md overflow-hidden">
                        <Image src={r.Poster} alt={r.Title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                      </div>
                    ) : (
                      <div className="w-full h-40 mb-2 rounded-md bg-gray-700 flex items-center justify-center text-gray-400">No Image</div>
                    )}
                    <div className="text-white font-semibold">{r.Title}</div>
                    <div className="text-gray-400 text-sm">{r.Year}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom mode */}
      {panelMode === 'bottom' && (results.length > 0 || query.length > 0) && (
        <div className="fixed left-0 right-0 bottom-0 z-40">
      <div ref={panelRef} className="w-full px-2 pb-6">
        <div className="bg-gray-900 rounded-t-lg p-4 border-2 border-gray-700 w-full">
              <div className="flex justify-between items-center mb-2">
                <div className="text-white font-semibold">Resultados de búsqueda</div>
                <button onClick={() => { setQuery(''); setResults([]) }} className="text-gray-400">Cerrar</button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
                {loading && <p className="text-gray-300">Buscando...</p>}
                {error && <p className="text-red-500">{error}</p>}
                {results.map(r => (
                  <button
                    key={r.imdbID}
                    onClick={() => setSelectedId(r.imdbID)}
                    className="text-left bg-gray-800 p-2 rounded hover:scale-105 transition-transform"
                  >
                    {r.Poster && r.Poster !== 'N/A' ? (
                      <div className="relative w-full h-40 mb-2 rounded-md overflow-hidden">
                        <Image src={r.Poster} alt={r.Title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                      </div>
                    ) : (
                      <div className="w-full h-40 mb-2 rounded-md bg-gray-700 flex items-center justify-center text-gray-400">No Image</div>
                    )}
                    <div className="text-white font-semibold">{r.Title}</div>
                    <div className="text-gray-400 text-sm">{r.Year}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedId && (
        <MovieDetailsModal imdbID={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </div>
  )
}
