// Loaded first (see .mocharc.json) and import-free on purpose: ES-module imports run before a
// file's own statements, so anything imported here would read the environment before it is pinned.
// Values are set, not deleted: dotenv in its default mode never overwrites an existing variable,
// so a later dotenv.config() from application code cannot fill a deleted one from .env.
process.env.NODE_ENV = "test";
process.env.NODE_CONFIG_ENV = "test"; // exp-config prefers it over NODE_ENV and would load another config
process.env.ALLOW_TEST_ENV_OVERRIDE = ""; // anything truthy lets real environment variables override test config
