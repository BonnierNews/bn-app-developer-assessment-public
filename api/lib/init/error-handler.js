import { getTraceId } from "@bonniernews/logger";

import logger from "../logger.js";

export function errorHandler(err, req, res, next) {
  if (!err) return next();
  logger.error(err, "errorHandler");

  res.status(500).send({
    error: err.message,
    traceId: getTraceId(),
  });
}
