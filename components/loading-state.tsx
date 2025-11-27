export default function LoadingState() {
  return (
    <div className="mt-12 text-center py-16 bg-white rounded-2xl shadow-lg border border-slate-200">
      <div className="inline-block">
        <div className="w-16 h-16 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
      </div>
      <p className="text-2xl font-bold text-slate-900 mb-2">Analizando tu perfil...</p>
      <p className="text-slate-600">La IA está revisando cada detalle. Esto toma unos segundos.</p>
    </div>
  )
}
