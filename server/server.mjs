import express from "express";

const app = express();
const port = Number(process.env.PORT ?? 4173);

app.get("/health", (_request, response) => {
  response.json({
    ok: true,
    service: "longtan-living-archive",
    status: "placeholder"
  });
});

app.get("*", (_request, response) => {
  response.type("text/plain").send("Longtan Living Archive placeholder server");
});

app.listen(port, "127.0.0.1", () => {
  console.log(`Longtan Living Archive placeholder server running on http://127.0.0.1:${port}`);
});
