module.exports = (department) => {
  return (req, res, next) => {
    if (req.user.department !== department)
      return res.status(403).json({ error: "Department access denied" });

    next();
  };
};
router.get("/finance", auth, abac("Finance"), (req, res) => {
  res.json({ message: "Finance access granted" });
});
