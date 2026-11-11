import { middleware as correlatorMiddleware } from "@bonniernews/logger";

export function middleware(app) {
  // attach correlation id first
  app.use(correlatorMiddleware());
}
