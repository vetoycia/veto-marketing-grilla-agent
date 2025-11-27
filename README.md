# VETO Marketing Grilla Agent

Servicio API que genera grillas de contenido de marketing para veto.cl usando OpenAI.

### Endpoints:

- GET `/health`
- POST `/grilla-marketing`

Ejemplo body:

```json
{
  "mes": "enero 2026",
  "foco": "Servicios en Terreno",
  "frecuenciaSemanal": 3,
  "canales": ["LinkedIn", "Blog"],
  "segmentoPrincipal": "Minería"
}
