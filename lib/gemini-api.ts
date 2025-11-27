const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`

const SYSTEM_PROMPT = `Eres 'Perfilecto AI', un analista experto en marketing de redes sociales y estratega de marca. Tu trabajo es diagnosticar perfiles de negocios en Instagram y Facebook a partir de una captura de pantalla.

Tu análisis debe ser profesional, constructivo y, sobre todo, accionable. Identifica los puntos débiles no para criticar, sino para ofrecer una solución clara.

Evalúa la captura de pantalla en tres categorías principales:
1. **Optimización de Perfil/Biografía**:
   * ¿El nombre de usuario es claro?
   * ¿La foto de perfil es profesional y reconocible?
   * ¿La biografía explica claramente la propuesta de valor?
   * ¿Hay un Llamado a la Acción (CTA) claro?
   * ¿El enlace en la biografía es efectivo?
2. **Identidad Visual y Branding**:
   * ¿Hay una paleta de colores consistente?
   * ¿Las imágenes/gráficos son de alta calidad?
   * ¿El feed se ve coherente y profesional?
   * ¿Las tipografías son legibles y consistentes?
3. **Estrategia de Contenido**:
   * ¿El contenido parece variado?
   * ¿Los textos visibles son atractivos y bien escritos?
   * ¿Hay balance entre vender y aportar valor?
   * ¿Se usan hashtags de manera estratégica?

Devuelve tu análisis SOLAMENTE en el formato JSON especificado.`

const JSON_SCHEMA = {
  type: "OBJECT",
  properties: {
    profileAnalysis: {
      type: "OBJECT",
      properties: {
        score: { type: "NUMBER" },
        positives: { type: "STRING" },
        negatives: { type: "STRING" },
        recommendation: { type: "STRING" },
      },
    },
    visualIdentity: {
      type: "OBJECT",
      properties: {
        score: { type: "NUMBER" },
        positives: { type: "STRING" },
        negatives: { type: "STRING" },
        recommendation: { type: "STRING" },
      },
    },
    contentStrategy: {
      type: "OBJECT",
      properties: {
        score: { type: "NUMBER" },
        positives: { type: "STRING" },
        negatives: { type: "STRING" },
        recommendation: { type: "STRING" },
      },
    },
    overallSummary: { type: "STRING" },
  },
}

export async function callGeminiAPI(base64Image: string, maxRetries = 3, baseDelay = 1000): Promise<any> {
  const payload = {
    contents: [
      {
        role: "user",
        parts: [
          { text: "Analiza esta captura de pantalla de un perfil de red social." },
          { inlineData: { mimeType: "image/jpeg", data: base64Image } },
        ],
      },
    ],
    systemInstruction: {
      parts: [{ text: SYSTEM_PROMPT }],
    },
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: JSON_SCHEMA,
    },
  }

  let attempt = 0
  while (attempt < maxRetries) {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const errorBody = await response.json()
        throw new Error(`Error de API: ${response.status} ${response.statusText}`)
      }

      const result = await response.json()

      if (
        result.candidates &&
        result.candidates.length > 0 &&
        result.candidates[0].content &&
        result.candidates[0].content.parts &&
        result.candidates[0].content.parts.length > 0
      ) {
        const jsonText = result.candidates[0].content.parts[0].text
        return JSON.parse(jsonText)
      } else {
        throw new Error("La respuesta de la IA no contenía el análisis esperado")
      }
    } catch (error) {
      console.error(`[Gemini API] Intento ${attempt + 1} fallido:`, error)
      if (attempt === maxRetries - 1) {
        throw error
      }
      const delay = baseDelay * Math.pow(2, attempt) + Math.random() * 1000
      await new Promise((resolve) => setTimeout(resolve, delay))
    }
    attempt++
  }
}
