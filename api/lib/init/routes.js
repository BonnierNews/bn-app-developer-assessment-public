export function routes(app) {
  app.get("/", (req, res) => {
    res.send(
      "<html><body style='background: red'><h1 style='color: white'>Hello from node starterapp</h1></body></html>"
    );
  });
}
