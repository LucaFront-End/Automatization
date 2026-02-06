const fs = require("fs");
const path = require("path");
require("dotenv").config();

async function classifyIntent(message) {
  try {
    const ollamaHost = process.env.OLLAMA_HOST || "http://localhost:11434";
    const ollamaModel = process.env.OLLAMA_MODEL || "llama3.2";

    const promptTemplate = fs.readFileSync(path.join(__dirname, "prompt.md"), "utf8");
    const fullPrompt = promptTemplate.replace("{{MENSAJE}}", message);

    const response = await fetch(`${ollamaHost}/api/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: ollamaModel,
        prompt: fullPrompt,
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama error: ${response.statusText}`);
    }

    const data = await response.json();
    const text = data.response.trim().toUpperCase();

    // Heuristic Check for DATOS (LLM often refuses raw data strings)
    // Check for DNI (7-8 digits) or Phone (10-11 digits)
    const hasDni = /\b\d{7,8}\b/.test(message);
    const hasPhone = /\b\d{10,11}\b/.test(message);
    const lowerMsg = message.toLowerCase();

    // PERO: Si el mensaje tiene una intención clara de PRESTAMO o CREDITO, no lo clasificamos como DATOS
    // Esto permite mensajes como "quiero un prestamo Luca 48379858" sea PRESTAMO, no DATOS
    const hasPrestamoIntent = lowerMsg.includes("prestamo") || lowerMsg.includes("préstamo") ||
      lowerMsg.includes("plata") || lowerMsg.includes("dinero") || lowerMsg.includes("efectivo") ||
      lowerMsg.includes("necesito plata") || lowerMsg.includes("prestame");
    const hasCreditoIntent = lowerMsg.includes("credito") || lowerMsg.includes("crédito") ||
      lowerMsg.includes("cuotas") || lowerMsg.includes("financ") || lowerMsg.includes("en cuotas");
    const hasExplicitIntent = (lowerMsg.includes("quiero") || lowerMsg.includes("necesito") ||
      lowerMsg.includes("puedo") || lowerMsg.includes("sacar") || lowerMsg.includes("dame") ||
      lowerMsg.includes("quisiera") || lowerMsg.includes("queria") || lowerMsg.includes("quería")) &&
      (hasPrestamoIntent || hasCreditoIntent);

    // Si tiene datos PERO también tiene intención explícita, priorizamos la intención
    if (hasDni || hasPhone) {
      if (hasExplicitIntent) {
        // Tiene datos + intención: clasificamos según la intención
        if (hasPrestamoIntent) return "PRESTAMO";
        if (hasCreditoIntent) return "CREDITO";
      } else if (message.length > 15) {
        // Solo tiene datos sin intención clara: es DATOS
        return "DATOS";
      }
    }

    // Heuristic Check for CREDITO (LLM sometimes misses the intent of "sacar con dni" or "cuotas")
    // lowerMsg already declared above

    // Palabras que indican SOLICITUD de crédito (no solo pregunta)
    const creditApplicationKeywords = [
      "quiero", "necesito", "puedo sacar", "puedo", "me interesa",
      "sacar", "sacando", "con mi dni", "con dni", "dame", "deme",
      "me dan", "me darian", "me darían", "quisiera", "quería", "queria"
    ];
    const creditTopicKeywords = [
      "cuotas", "financ", "financiar", "financiacion", "financiación",
      "pagar", "pago", "en cuotas", "a cuotas", "pagos"
    ];

    // Palabras que indican que es solo una PREGUNTA (no solicitud)
    const questionIndicators = [
      "aceptan", "tienen", "cuantas", "cuántas", "hacen",
      "trabajan con", "se puede", "es posible", "hasta cuantas", "hasta cuántas"
    ];

    const isApplication = creditApplicationKeywords.some(kw => lowerMsg.includes(kw));
    const hasCreditTopic = creditTopicKeywords.some(kw => lowerMsg.includes(kw));
    const isJustQuestion = questionIndicators.some(kw => lowerMsg.includes(kw)) && !isApplication;

    // Solo forzamos CREDITO si es una SOLICITUD (no una simple pregunta)
    // Las preguntas como "¿aceptan cuotas?" se dejan para el LLM (usualmente OTRO o PRODUCTO)
    const isCreditApplication = isApplication && (hasCreditTopic || lowerMsg.includes("dni"));

    // We only force CREDITO if the LLM didn't already find DATOS/PRESTAMO
    // This acts as a safety net against "PRODUCTO" classification

    // Ensure it only returns one of the allowed categories
    const allowed = ["DATOS", "SUCURSAL", "CREDITO", "PRESTAMO", "PRODUCTO", "OTRO"];

    // Override LLM if it's a clear credit APPLICATION (not just a question)
    if (isCreditApplication && !isJustQuestion) {
      if (text.includes("PRODUCTO") || text.includes("OTRO") || !allowed.some(cat => text.includes(cat))) {
        return "CREDITO";
      }
    }

    // Sometimes Ollama might add minor noise, so we check if the word is present
    for (const category of allowed) {
      if (text.includes(category)) {
        return category;
      }
    }

    console.warn(`Warning: Model returned unexpected text: "${text}"`);
    return "OTRO";
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.error("Error: No se pudo conectar con Ollama. ¿Está corriendo?");
    } else {
      console.error(`Error classifying intent [${message.substring(0, 20)}...]:`, error.message);
    }
    return "OTRO";
  }
}

// Example usage if run directly
if (require.main === module) {
  const testMessage = process.argv[2] || "hola";
  classifyIntent(testMessage).then((intent) => {
    console.log(`Mensaje: "${testMessage}"`);
    console.log(`Intención: ${intent}`);
  });
}

module.exports = { classifyIntent };
