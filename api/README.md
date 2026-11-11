# Node Starter App

## Description

Fork this project when creating new Node.js backend projects. The goal of the project structure is:

- Any developer should be able to quickly understand the project, develop it and deploy it

Checking out the code and running `npm install && npm test` should take you most of the way.

## The correct way to start a new repo

Create a repo on github (or ask someone with permissions to create it for you)

```bash
git clone git@github.com:BonnierNews/<your-new-repo>.git
cd <your-new-repo>

git remote add starterapp git@github.com:BonnierNews/node-starterapp.git
git fetch starterapp
git merge --allow-unrelated-histories starterapp/master
```

Now you have a project to start developing in!

## To get changes/files

To get changes or files from this repo do

```bash
git remote add starterapp git@github.com:BonnierNews/node-starterapp.git
git fetch starterapp

# apply a commit
git cherry-pick <some-commit>

# get a file from the starterapp
git checkout starterapp -- <path-to-file>
```

## Docker setup

At some point after starting the repo, but before it is built, the repo should
be setup to use docker.

```bash
# Commit the generated files: docker-compose.yml, Dockerfile, .dockerignore
git add docker-compose.yml Dockerfile .dockerignore
git commit
```

## Local setup

```bash
npm install # install dependencies
npm test # run tests
npm install -g nodemon # install process monitor
nodemon # start server and restart on any file changes
```

## Utilities

Other Bonnier News projects that you are advised to use:

- https://www.npmjs.com/package/exp-amqp-connection - for working with rabbitmq
- https://www.npmjs.com/package/exp-fetch - for caching requests to external resources.
- https://www.npmjs.com/package/exp-cachebuster - cache busting.

## Branch strategy

Prefer development straight on the master branch. Make small isolated commits.
Never commit anything that breaks tests, they should work every commit so that
`git bisect` can be used if necessary.

For larger changes, or when you want feedback before committing to master, use
feature branches with [git flow][11]
inspired names such as `feature/add-cachebuster` or `spike/switch-to-iojs` and
make a pull request from [github][12].

## Testing strategy

Tests go in the `test` directory. All tests must be deterministic and fast.
Use [mocha][1] for unit style tests and follow the
naming/structure from the project. Unit tests for module `lib/foo.js` go in
`test/lib/foo-test.js`. Use [mocha-cakes-2][2]
for end to end tests and put them in `test/features`. Use [nock][5]
and [supertest][6] in the feature tests.

Tests can only open connections to this machine, and in CI to the private network the runner sits
in: [stayput][9], loaded from `.mocharc.json`, refuses every other TCP connection with
`EREMOTEBLOCKED`, whether it comes from a database driver, `fetch`, or `http`. In these tests nock
gets to `fetch` and `http` first and refuses them with an error of its own, so the guard is what
catches database drivers and raw sockets. It allows loopback only. In CI, where `CI` is
set, private ranges (RFC1918) are allowed as well, which is needed if the job runs in a container,
so it can reach its services by name. This is alright in any jobs running on GitHub, but presents
a risk in self-hosted runners, where the job may reach local networks: In self-hosted runners,
`privateRanges` needs to be blocked and any services explicitly allowed with `STAYPUT_ALLOW`.

Run databases for tests locally and give them names ending in `_test`. Publish their ports
(`127.0.0.1:5432`) and nothing needs configuring; Actions service containers are reached the same
way, at `localhost:<mapped port>`, when the job runs on the runner itself. Reaching a container by
its own IP, or running the tests inside a container where compose service names resolve, crosses a
private network rather than loopback and is refused — those setups need the container
subnet in `STAYPUT_ALLOW`, and docker's defaults live in `172.16.0.0/12`.

A test failing with `EREMOTEBLOCKED` is pointing at something outside this machine: fix the target,
do not edit the guard. Two escape hatches exist — `STAYPUT_ALLOW` adds hosts or CIDRs, and
`STAYPUT_DISABLE=I_UNDERSTAND_THE_RISK`, only that exact string, turns the guard off entirely. A
local `STAYPUT_ALLOW` for your own container subnet is your business; anything reaching further, and
`STAYPUT_DISABLE` in any form, belongs in the workflow file where review and a fleet-wide grep can
see it. Never set by an agent, and never to make a red test go green.

## Deploy

To be written.

## Common project structure

```bash
## Directories
lib/ - this is where the code is
config/ - configuration
docs/ - documentation in .md files
logs/ - logs for tests
node_modules/ - dependencies
public/ - client side resources
scripts/ - various executable bash/js-scripts for deploying, manual testing etc.
test/ - test code
tmp/ - everything in here is ignored, put your own one off experiments here

## Files
README.md - see below
nodemon.json - define nodemon config params like what to watch/ignore
package.json - define dependencies etc.
app.js - start the service in a single process
```

### Readme

A `README.md` must be included and include:

- _Description_: Describe the service, what does it do?
- _Local setup_: How to get the application up and running locally (software to install, hosts-file/`$PATH` changes etc) and possibly information on how to develop/debug the application effectively
- _Branch strategy_: How to work with branches, pull requests, code review etc. in this project
- _Testing strategy_: What is tested and how? What kinds of tests exists. When introducing new functionality what new tests should be written?
- _Deploy_: How to deploy the application in the environments where it runs

## npm and package.json

npm is used as the task runner of choice for basic tasks. These are the standard tasks that all projects should have:

```bash
npm install # Installs dependencies and builds minified CSS/JS, etc.
npm test # Runs all tests
npm start # Runs the service locally
```

Minimize the need to run commands manually by bundling them in the scripts section of package.json:

Notes:

- prepublish runs on `npm install` and must return successful exit code even when only production dependencies are installed.

- The project's main file should be set in package.json's field "main". This will make the application easy to start with `node .` or `nodemon`.

- [eslint][3] should be used to verify that the code is well structured and looks nice. To make sure the code stays nice these tools are run on `npm test` (see scripts above).

- All tools used (above: [mocha][1], [eslint][3]) should be configured in such a way that they can be run manually when needed. Prefer checked in configuration files (for example `mocha.opts`) over specifying many command line arguments. When debugging a specific test case you should be able to run just [mocha][1] without any special arguments.

Avoid:

- relying on globally installed `npm` modules ([mocha][1], [eslint][3] etc.), include them in `package.json` as dependencies or dev dependencies instead. Put `node_modules/.bin` in your `PATH` to run the binaries manually or use [npx](https://www.npmjs.com/package/npx)!

## Configuration

Configuration is handled with [exp-config][8] via a mix of configuration files and environment variables. It reads configuration for the correct environment (controlled by the `NODE_ENV` environment variable, or `NODE_CONFIG_ENV` when that is set).

Apart from reading the correct json file it will also read, if available, a file called `.env` in the project's root directory. In this file you can override entries in the config files for local development. Here is an example .env file:

```shell
# Local overrides only. Never put production hosts or credentials in this file: a .env that
# points at production is one mistake away from a test suite doing the same. Use the sanctioned
# short-lived database access path when you need real data.
apiUrl=http://localhost:4000
requestLogging=false
toggle.ads=false
```

As you can see this file looks like a shell file setting environment variables. It can contain comments.

Environment variables have the highest priority: `requestLogging=true node .`

Tests run through `.mocharc.json` always use `config/test.json`. Nothing in `.env` and nothing exported in your shell can change that.

This is done by `test/helpers/env.js`, which mocha loads before any other file. It sets `NODE_ENV` and `NODE_CONFIG_ENV` to `test`, so exp-config picks the test config. It also turns off `ALLOW_TEST_ENV_OVERRIDE`, so exp-config ignores environment variables while tests run. The file has no imports on purpose: an import would run before the file's own lines and could read the environment before it is pinned.

`env.js` only protects apps that use exp-config. It sets the three variables exp-config reads, and nothing else.

If your app reads `.env` in another way, for example with the dotenv package or with `node --env-file`, follow two rules:

- Load `.env` in the script that starts the app, such as `npm run dev`. Do not load it inside the app's own code. Tests import the app's code, so a `.env` loaded there ends up in the tests too.
- Do not use dotenv's `override` option. Without it, dotenv leaves variables that are already set alone, and the test pin stays in place.

The network guard works no matter how you load settings: it blocks every connection that does not go to this machine, and it does not read the app's configuration.

## Shared code

If you have a piece of code that you feel would be useful to other teams, release it as a public npm module. Most of our common code is fairly generic (logging, configuration, cacheBusting) and can be turned into real open source modules.

## Testing

Tests are run using `npm test` which in turn runs tools that test the code and verify that it follows certain code conventions.

Test tools that we use:

- [mocha][1] - for running tests and formatting results
- [mocha-cakes-2][2] - BDD-plugin for mocha, use for full stack tests
- [eslint][3] - javascript static code & style analysis
- [nock][5] - http mocking
- [supertest][6] - http test framework
- [chai][7] - assertion library

Tests should be deterministic, fast and full stack. Static code analysis and code style is part of the tests.

To make the application possible to test with [supertest][6] you need to export the application from the main file:

```javascript
// In app.js
var express = require("express");
var app = express();

app.get(...) // Setup routes

modules.exports = app; // Expose app to tests

// Only listen if started, not if included
if (require.main === module) {
  app.listen(...)
}
```

Now the tests can include [supertest][6] to make requests to the application on a random port which avoids a port conflict if the application is already running:

```javascript
var request = require("supertest");
var app = require("../");

describe("/", function () {
  it("gives 200 OK", function (done) {
    request(app).get("/").expect(200, done);
  });
});
```

## Code style

When writing node code you don't need to work around browser quirks and you can use modern JavaScript features such as array.map, array.forEach etc.

We rely on [eslint][3] to detect certain errors such as unused variables, duplicate declaration etc. This means that you should not adapt your coding style because of hoisting. Declare variables when they are needed, not at the top of the scope.

To avoid calling a callback twice, always return the result of the callback. Since calling the callback with an error is done so much this should be done as a one-liner:

```javascript
function doStuff(id, callback) {
  database.find(id, function (err, data) {
    if (err) return callback(err);

    // do your thing...

    return callback(null, data);
  });
}
```

We use [eslint](https://eslint.org/) configured using [@bonniernews/eslint-config](https://www.npmjs.com/package/@bonniernews/eslint-config) as code formatter. Ensure that your editor runs eslint --fix on save.

## Operations

To be written.

[1]: https://github.com/mochajs/mocha
[2]: https://github.com/iensu/mocha-cakes-2
[3]: http://eslint.org/
[5]: https://github.com/pgte/nock
[6]: https://github.com/ladjs/supertest
[7]: http://chaijs.com/
[8]: https://github.com/BonnierNews/exp-config
[9]: https://github.com/BonnierNews/stayput
[10]: https://github.com/BonnierNews/exp-asynccache
[11]: http://jeffkreeftmeijer.com/2010/why-arent-you-using-git-flow/
[12]: https://github.com/
