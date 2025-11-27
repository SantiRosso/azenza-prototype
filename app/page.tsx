"use client"

import { useState } from "react"
import FileUpload from "@/components/file-upload"
import AnalysisResults from "@/components/analysis-results"
import LoadingState from "@/components/loading-state"
import ErrorAlert from "@/components/error-alert"
import { callGeminiAPI } from "@/lib/gemini-api"

export default function Home() {
  const [image, setImage] = useState<string | null>(null)
  const [imageBase64, setImageBase64] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [results, setResults] = useState<any>(null)

  const handleFileSelect = (base64: string, preview: string) => {
    setImageBase64(base64)
    setImage(preview)
    setError(null)
  }

  const handleAnalyze = async () => {
    if (!imageBase64) {
      setError("Por favor selecciona una imagen")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const analysisResult = await callGeminiAPI(imageBase64)
      setResults(analysisResult)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error en el análisis")
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setImage(null)
    setImageBase64(null)
    setResults(null)
    setError(null)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="container mx-auto px-4 py-8 md:py-16 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">Perfilecto AI</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Analiza tu perfil de redes sociales con IA y descubre cómo mejorar tu presencia digital
          </p>
        </header>

        {/* Error Alert */}
        {error && <ErrorAlert message={error} />}

        {/* Main Content */}
        {!results ? (
          <>
            {/* File Upload */}
            <FileUpload
              onFileSelect={handleFileSelect}
              selectedImage={image}
              onAnalyze={handleAnalyze}
              loading={loading}
            />

            {/* Loading State */}
            {loading && <LoadingState />}
          </>
        ) : (
          <>
            {/* Results */}
            <AnalysisResults data={results} image={image} />

            {/* Reset Button */}
            <div className="text-center mt-10">
              <button
                onClick={handleReset}
                className="px-8 py-3 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors duration-200"
              >
                Analizar otro perfil
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  )
}
