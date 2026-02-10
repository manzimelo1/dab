module.exports = (req, res, next) => {
  const hour = new Date().getHours();

  if (hour < 8 || hour > 17)
    return res.status(403).json({ error: "Access only during work hours" });

  next();
};
