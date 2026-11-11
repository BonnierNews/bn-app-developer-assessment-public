import "chai/register-expect.js"; // Using Expect style
import nock from "nock";

// Environment pinning lives in env.js and the network guard in @bonniernews/stayput; both load before this
// file (see .mocharc.json). nock only sees http/https and fetch, so it is kept for HTTP mocking,
// not as protection against reaching real databases.

// Make sure dates are displayed in the correct timezone
process.env.TZ = "Europe/Stockholm";

nock.enableNetConnect(/(localhost|127\.0\.0\.1):\d+/);
