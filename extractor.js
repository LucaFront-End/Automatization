const fs = require("fs");
const path = require("path");
require("dotenv").config();

async function extractData(message) {
    try {
        const ollamaHost = process.env.OLLAMA_HOST || "http://localhost:11434";
        const ollamaModel = process.env.OLLAMA_MODEL || "llama3.2";

        const promptTemplate = fs.readFileSync(path.join(__dirname, "extractor_prompt.md"), "utf8");
        const fullPrompt = promptTemplate.replace("{{MESSAGE}}", message);

        const response = await fetch(`${ollamaHost}/api/generate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: ollamaModel,
                prompt: fullPrompt,
                stream: false,
                format: "json" // Ensure Ollama returns JSON
            }),
        });

        if (!response.ok) {
            throw new Error(`Ollama error: ${response.statusText}`);
        }

        const data = await response.json();
        let text = data.response.trim();
        console.log(`[EXTRACTOR RAW]: ${text}`);

        // Safety check for JSON parsing
        try {
            const rawJson = JSON.parse(text);
            return normalizeData(rawJson);
        } catch (e) {
            const match = text.match(/\{[\s\S]*\}/);
            if (match) {
                return normalizeData(JSON.parse(match[0]));
            }
            throw new Error("Could not parse JSON from model response");
        }
    } catch (error) {
        console.error("Error extracting data:", error.message);
        return {
            nombre_completo: null,
            dni: null,
            localidad: null,
            monto_solicitado: null,
            telefono: null,
            banco: null,
            producto_interes: null
        };
    }
}

function normalizeData(data) {
    const normalized = {};
    for (let [key, value] of Object.entries(data)) {
        // Convert various forms of "null" or empty/meaningless strings to actual null
        const valStr = String(value).toLowerCase().trim();
        const nullValues = ["null", "", "none", "n/a", "no", "no mencionado", "nan", "undefined", "no informa"];

        if (value === null || nullValues.includes(valStr) || valStr.includes("no especifica")) {
            value = null;
        }

        // Ensure monto_solicitado is a number if present
        if (key === "monto_solicitado" && value !== null) {
            const num = parseInt(String(value).replace(/\D/g, ""));
            value = isNaN(num) ? null : num;
        }

        normalized[key] = value;
    }
    return normalized;
}

module.exports = { extractData };
