
function comprobarApiKey(req, res, next) {
  const apiKey = req.headers["x-api-key"];

  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(401).json({
      error: "API key ausente o no válida",
    });
  }

  next();
}

module.exports = comprobarApiKey;
