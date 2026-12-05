module.exports = (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    app: "cl",
    status: "ok",
    time: new Date().toISOString()
  });
};
