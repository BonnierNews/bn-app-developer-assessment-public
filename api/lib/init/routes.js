import { listNews, ValidationError } from "../news/news-service.js";

export function routes(app) {
  app.get("/", (req, res) => {
    res.send(
      "<html><body style='background: red'><h1 style='color: white'>Hello from node starterapp</h1></body></html>"
    );
  });

  app.get("/api/news", (req, res) => {
    const { page, pageSize } = req.query;
    try {
      res.json(listNews({ page, pageSize }));
    } catch (error) {
      if (!(error instanceof ValidationError)) throw error;
      res.status(400).json({ error: error.message });
    }
  });
}
