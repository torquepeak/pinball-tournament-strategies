export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { machine } = req.body || {};
  if (!machine || typeof machine !== "string") {
    return res.status(400).json({ error: "Missing machine name" });
  }

  const webhookUrl = process.env.PINBALL_WEBHOOK_URL;
  const webhookKey = process.env.PINBALL_WEBHOOK_KEY;

  if (!webhookUrl || !webhookKey) {
    return res.status(500).json({ error: "Webhook not configured" });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${webhookKey}`
      },
      body: JSON.stringify({ machine: machine.trim() })
    });

    if (response.ok) {
      return res.status(200).json({ success: true, message: "Request sent to bot" });
    } else {
      const text = await response.text();
      return res.status(response.status).json({ error: "Bot request failed", details: text });
    }
  } catch (err) {
    return res.status(500).json({ error: "Failed to contact bot", details: err.message });
  }
}
