import express from "express";

const router = express.Router();

// TEST ROUTE
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  res.json({
    message: "Login successful",
    user: { email },
  });
});

export default router;

router.post("/verify-pin", async (req, res) => {
  try {
    const { pin } = req.body;

    const userId = req.user?.id || 1; // simple fallback for now

    const user = await pool.query("SELECT * FROM users WHERE id = $1", [
      userId,
    ]);

    if (!user.rows.length) {
      return res.status(400).json({ message: "User not found" });
    }

    if (user.rows[0].pin !== pin) {
      return res.status(400).json({ message: "Invalid PIN" });
    }

    res.json({ message: "PIN verified" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
