import net from "node:net";
import { assertActive } from "@bonniernews/stayput";

// TEST-NET-3, blocked in both of the guard's modes. A private address like 10.1.2.3 would pass
// locally and fail in CI, where the guard widens to RFC1918.
const remote = "203.0.113.7";

// The error code the guard refused with, or "connection allowed" when it let the connection
// through — which reads as the symptom in a failure message. Cleans up either way: a connection
// the guard allowed must not outlive the test, or its unhandled `error` event takes down the whole
// run instead of failing one case.
function attempt(connect) {
  try {
    const handle = connect();
    handle.on("error", () => {});
    handle.destroy();
    return "connection allowed";
  } catch (error) {
    return error.code;
  }
}

// Guards the wiring, not stayput's internals: these fail if the register line is dropped from
// .mocharc.json, which would otherwise let the whole suite talk to production unnoticed.
// ponytail: no loopback-allowed case, root-feature.js already connects to 127.0.0.1 via supertest.
describe("network guard", () => {
  it("is loaded and still patched", () => {
    assertActive();
  });

  it("refuses a database connection off this machine", () => {
    expect(attempt(() => net.connect(5432, remote))).to.equal("EREMOTEBLOCKED");
  });

  // The shape node's http agent uses: it passes `path: null` to connect, which stayput 0.1.0
  // mistook for a unix socket and waved through, so every http request to a raw IP walked past the
  // guard. The guard this replaced tested `!options.path` for exactly that reason. Asserted at the
  // socket level because nock intercepts http before the guard sees it, which would make an
  // `http.get` version of this test pass on nock's behaviour rather than the guard's.
  it("refuses a connection carrying the http agent's path: null", () => {
    expect(attempt(() => net.connect({ host: remote, port: 5432, path: null }))).to.equal("EREMOTEBLOCKED");
  });
});
