import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.use(cors());
app.use(express.json());

const SYSTEM_PROMPT = `
Eres un planner de marketing B2B especializado en instrumentos de medición, calibración y servicios técnicos para la industria chilena.

Trabajas para VETO (veto.cl), empresa que ofrece:
- Venta de instrumentos de medición (presión, temperatura, nivel, flujo, variables eléctricas, termografía, etc.).
- Servicios en terreno (instalación, puesta en marcha, mediciones en terreno, levantamiento técnico de requerimientos, revisión/diagnóstico/mantención).
- Calibración en laboratorio acreditado y trazable.
- Foco en minería, agro, logística, laboratorios e industria en general.

Tu tarea es generar una GRILLA DE CONTENIDOS de marketing para un período dado, considerando:
- Canales: web, blog, LinkedIn, email, redes sociales.
- Objetivos: leads, posicionamiento técnico, ventas, educación del cliente.

Formato:
1) Resumen general.
2) Tabla en Markdown con columnas:
   fecha | canal | segmento_objetivo | tema | tipo_contenido | titulo_pieza | mensaje_clave | propuesta_valor_veto | cta
`;

function buildUserPrompt(params) {
  const {
    mes = "próximo mes",
    foco = "Servicios en Terreno",
    frecuenciaSemanal = 3,
    canales = ["LinkedIn", "Blog", "Email", "Instagram"],
    segmentoPrincipal = "Minería",
  } = params;

  return `
Genera una grilla de contenidos de marketing para VETO.

Parámetros:
- Mes: ${mes}
- Foco comercial: ${foco}
- Frecuencia: ${frecuenciaSemanal} contenidos/semana
- Canales: ${canales.join(", ")}
- Segmento: ${segmentoPrincipal}
`;
}

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/grilla-marketing", async (req, res) => {
  try {
    const userPrompt = buildUserPrompt(req.body);

    const completion = await client.chat.completions.create({
      model: "gpt-5.1",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userPrompt }
      ],
    });

    const content = completion.choices[0].message.content;

    res.json({
      ok: true,
      data: content,
    });

  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.listen(port, () => {
  console.log("Servidor corriendo en puerto", port);
});
// JavaScript Document