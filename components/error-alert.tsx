interface ErrorAlertProps {
  message: string
}

export default function ErrorAlert({ message }: ErrorAlertProps) {
  return (
    <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
      <div className="flex items-center gap-3">
        <span className="text-2xl">⚠️</span>
        <div>
          <p className="font-semibold text-red-900">Error en el análisis</p>
          <p className="text-red-700 text-sm">{message}</p>
        </div>
      </div>
    </div>
  )
}
