"use client"

import type React from "react"

import { useRef, useState } from "react"
import Image from "next/image"

interface FileUploadProps {
  onFileSelect: (base64: string, preview: string) => void
  selectedImage: string | null
  onAnalyze: () => Promise<void>
  loading: boolean
}

export default function FileUpload({ onFileSelect, selectedImage, onAnalyze, loading }: FileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragActive, setDragActive] = useState(false)

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Por favor selecciona una imagen válida (.png, .jpg, .webp)")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const resized = resizeImage(img)
        const base64 = resized.split(",")[1]
        onFileSelect(base64, resized)
      }
      img.src = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  const resizeImage = (img: HTMLImageElement): string => {
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")!
    const maxWidth = 1024
    let width = img.width
    let height = img.height

    if (width > maxWidth) {
      height = (maxWidth / width) * height
      width = maxWidth
    }

    canvas.width = width
    canvas.height = height
    ctx.drawImage(img, 0, 0, width, height)
    return canvas.toDataURL("image/jpeg", 0.9)
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(e.type === "dragenter" || e.type === "dragover")
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 md:p-12">
      {!selectedImage ? (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-200 ${
            dragActive ? "border-blue-500 bg-blue-50" : "border-slate-300 hover:border-slate-400 hover:bg-slate-50"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="hidden"
          />
          <svg className="w-16 h-16 mx-auto mb-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          <p className="text-xl font-semibold text-slate-900 mb-2">Arrastra tu captura aquí</p>
          <p className="text-slate-600">o haz clic para seleccionar</p>
          <p className="text-sm text-slate-500 mt-2">.png, .jpg o .webp</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="relative w-full h-64 bg-slate-100 rounded-lg overflow-hidden">
            <img src={selectedImage || "/placeholder.svg"} alt="Vista previa" className="w-full h-full object-cover" />
          </div>
          <button
            onClick={onAnalyze}
            disabled={loading}
            className="w-full py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-slate-400 transition-colors duration-200 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="animate-spin">⚙️</span>
                Analizando...
              </>
            ) : (
              <>
                <span>✨</span>
                Analizar Perfil
              </>
            )}
          </button>
          <button
            onClick={() => {
              fileInputRef.current?.click()
            }}
            className="w-full py-2 border-2 border-slate-300 text-slate-700 font-semibold rounded-lg hover:border-slate-400 hover:bg-slate-50 transition-colors duration-200"
          >
            Cambiar imagen
          </button>
        </div>
      )}
    </div>
  )
}
