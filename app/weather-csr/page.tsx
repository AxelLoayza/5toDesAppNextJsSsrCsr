import ClientWeatherWidget from './ClientWeatherWidget'

export default function WeatherCSRPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-yellow-400 text-center py-3 px-6 rounded-t-xl border-4 border-black">
          <h1 className="text-3xl font-bold">🌤️ Weather CSR</h1>
          <p className="text-sm mt-1">Client-Side Rendering - Selecciona una ciudad</p>
        </div>

        <div className="bg-white rounded-b-xl shadow-2xl p-8 border-4 border-black border-t-0">
          <ClientWeatherWidget />
        </div>
      </div>
    </div>
  )
}
