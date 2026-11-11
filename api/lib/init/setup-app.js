import express from "express";

import { errorHandler } from "./error-handler.js";
import { routes } from "./routes.js";
import { middleware } from "./middleware.js";

export function setupApp() {
  const app = express();

  // Make sure dates are displayed in the correct timezone
  process.env.TZ = "Europe/Stockholm";

  app.disable("x-powered-by");

  middleware(app);
  routes(app);

  app.use(errorHandler);
  return app;
}
