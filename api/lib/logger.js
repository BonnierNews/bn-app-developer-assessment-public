import config from "exp-config";
import { logger } from "@bonniernews/logger";

export default logger({ level: config.logLevel });
