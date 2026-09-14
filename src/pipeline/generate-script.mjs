import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic(); // lit ANTHROPIC_API_KEY automatiquement

const SYSTEM = `Tu écris des scripts de vidéos courtes (TikTok / Shorts / Reels) en français.
Règles impératives :
- Durée cible : 45 à 55 secondes à voix haute (environ 130 à 150 mots).
- Le hook (première phrase) doit accrocher en moins de 2 secondes : question choc, fait contre-intuitif, ou promesse.
- Phrases courtes, langage oral, aucun jargon.
- Termine par une chute ou une question qui pousse au commentaire.
- AUCUNE indication scénique, aucun emoji, aucun titre : uniquement le texte qui sera lu par la voix off.
Réponds UNIQUEMENT avec un objet JSON : {"title": "...", "script": "..."} sans backticks ni texte autour.`;

/**
 * Génère un script de vidéo courte à partir d'un sujet.
 * @param {string} topic - ex: "3 faits insolites sur l'espace"
 * @returns {Promise<{title: string, script: string}>}
 */
export async function generateScript(topic) {
  const msg = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: SYSTEM,
    messages: [{ role: "user", content: `Sujet de la vidéo : ${topic}` }],
  });

  const raw = msg.content
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n")
    .replace(/```json|```/g, "")
    .trim();

  const parsed = JSON.parse(raw);
  if (!parsed.title || !parsed.script) {
    throw new Error("Réponse du modèle invalide : " + raw.slice(0, 200));
  }
  return parsed;
}
