module.exports = (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Utilise POST" });
  }
  const text = String((req.body && req.body.text) || "").trim().slice(0, 1000);
  if (!text) {
    return res.status(400).json({ error: "Le champ text est vide" });
  }
  res.status(200).json({ ok: true, length: text.length });
};
