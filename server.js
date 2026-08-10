import express from "express";

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Threads OAuth server is running.");
});

app.get("/auth/threads/callback", (req, res) => {
  const { code, error, error_description } = req.query;

  if (error) {
    return res.status(400).send(`
      <h2>Threads OAuth Error</h2>
      <p>${error}</p>
      <p>${error_description || ""}</p>
    `);
  }

  res.send(`
    <h2>Threads OAuth Code</h2>
    <p>Авторизация прошла.</p>
    <p><strong>Code:</strong></p>
    <textarea style="width:100%;height:150px">${code || ""}</textarea>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});