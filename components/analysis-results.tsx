interface AnalysisData {
  profileAnalysis: {
    score: number
    positives: string
    negatives: string
    recommendation: string
  }
  visualIdentity: {
    score: number
    positives: string
    negatives: string
    recommendation: string
  }
  contentStrategy: {
    score: number
    positives: string
    negatives: string
    recommendation: string
  }
  overallSummary: string
}

interface AnalysisResultsProps {
  data: AnalysisData
  image: string | null
}

export default function AnalysisResults({ data, image }: AnalysisResultsProps) {
  const getScoreColor = (score: number) => {
    if (score >= 8) return "bg-green-600"
    if (score >= 5) return "bg-yellow-500"
    return "bg-red-600"
  }

  const getScoreBgColor = (score: number) => {
    if (score >= 8) return "bg-green-100"
    if (score >= 5) return "bg-yellow-100"
    return "bg-red-100"
  }

  const AnalysisCard = ({
    title,
    data,
  }: {
    title: string
    data: typeof data.profileAnalysis
  }) => (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <div
          className={`${getScoreBgColor(data.score)} ${getScoreColor(data.score)} text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg flex-shrink-0`}
        >
          {data.score}
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-sm font-semibold text-slate-600 mb-1">Lo que está bien:</p>
          <p className="text-slate-700">{data.positives}</p>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-600 mb-1">Áreas de mejora:</p>
          <p className="text-slate-700">{data.negatives}</p>
        </div>

        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <p className="text-sm font-semibold text-blue-900 mb-1">💡 Recomendación clave:</p>
          <p className="text-blue-900 text-sm">{data.recommendation}</p>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-8">
      {/* Overall Summary */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white shadow-lg">
        <h2 className="text-3xl font-bold mb-3">Tu Diagnóstico</h2>
        <p className="text-lg text-blue-100">{data.overallSummary}</p>
      </div>

      {/* Image Preview */}
      {image && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <p className="text-sm font-semibold text-slate-600 mb-3">Imagen analizada:</p>
          <div className="relative w-full h-48 bg-slate-100 rounded-lg overflow-hidden">
            <img src={image || "/placeholder.svg"} alt="Imagen analizada" className="w-full h-full object-cover" />
          </div>
        </div>
      )}

      {/* Analysis Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AnalysisCard title="📱 Perfil y Biografía" data={data.profileAnalysis} />
        <AnalysisCard title="🎨 Identidad Visual" data={data.visualIdentity} />
        <AnalysisCard title="✍️ Estrategia de Contenido" data={data.contentStrategy} />
      </div>
    </div>
  )
}
