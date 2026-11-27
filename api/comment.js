export default async function handler(req, res) {
  const allowedOrigin = process.env.ALLOWED_ORIGIN || "*";
  res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  const binId = process.env.JSONBIN_BIN_ID || "6b08facf3957a11c13b5d4e8";
  const masterKey = process.env.JSONBIN_MASTER_KEY;

  if (!masterKey) {
    return res.status(500).json({ error: "Chave secreta não configurada no servidor" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const author = String(body.author || "").trim().slice(0, 80);
    const quote = String(body.quote || "").trim().slice(0, 800);
    const rawRating = Number(body.rating);
    const rating = Number.isFinite(rawRating)
      ? Math.max(1, Math.min(5, Math.round(rawRating)))
      : 5;

    if (!author || !quote) {
      return res.status(400).json({ error: "Preencha nome e comentário" });
    }

    const binUrl = `https://api.jsonbin.io/v3/b/${binId}`;
    const getResp = await fetch(binUrl, {
      method: "GET",
      headers: {
        "X-Master-Key": masterKey
      }
    });

    if (!getResp.ok) {
      return res.status(502).json({ error: "Erro ao ler comentários atuais" });
    }

    const currentJson = await getResp.json();
    const existingList = Array.isArray(currentJson.record?.testimonials)
      ? currentJson.record.testimonials
      : Array.isArray(currentJson.testimonials)
        ? currentJson.testimonials
        : [];

    const newComment = {
      id: Date.now(),
      author,
      role: "Comentário de cliente",
      rating,
      quote
    };

    const updatedList = [...existingList, newComment];

    const putResp = await fetch(binUrl, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Master-Key": masterKey
      },
      body: JSON.stringify({ testimonials: updatedList })
    });

    if (!putResp.ok) {
      return res.status(502).json({ error: "Erro ao salvar comentário" });
    }

    return res.status(200).json({
      ok: true,
      comment: newComment,
      testimonials: updatedList
    });
  } catch (err) {
    return res.status(500).json({ error: "Erro interno ao processar comentário" });
  }
}
