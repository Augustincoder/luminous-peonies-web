module.exports = function handler(req, res) {
  const rawCountry =
    req.headers["x-vercel-ip-country"] ||
    req.headers["cf-ipcountry"] ||
    "";
  const country = String(rawCountry).trim().toUpperCase();
  const lang = country === "TR" ? "tr" : "uz";

  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  res.setHeader("Vary", "X-Vercel-IP-Country");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(200).json({ country: country || null, lang });
};
