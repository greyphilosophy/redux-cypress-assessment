# Redux Assessment

## Development

Use Node.js 24 LTS (or another version allowed by `package.json`) and npm. The
checked-in `package-lock.json` is the dependency source of truth.

```sh
nvm use
npm ci
npm start
```

The development server runs at http://localhost:3000. It fails if that port is
already occupied, so browser tests cannot accidentally target another app.

```sh
npm test          # unit tests, once
npm run test:watch
npm run build    # production files in build/
npm run test:e2e # Cypress against the production build; manages its own server
npm run audit   # all dependencies, including development tools
```

For interactive Cypress tests, keep `npm start` running in another terminal and
run `npm run cy:open`. Specs live in `cypress/integration/`, and shared commands
remain in `cypress/support/commands.js`. Each test must visit its own starting
page because Cypress isolates tests from one another.

Vite and Vitest replace the retired Create React App toolchain. JSX source files
use the `.jsx` extension. Public files stay in `public/`, while the HTML entry
point is `index.html`. For deployment under a subdirectory, pass a base path:
`npm run build -- --base=/assessment/`. React 16, React Router 5, React Redux 7,
and React Bootstrap 1 retain the APIs used by the assessment stories.

CI runs the dependency audit, unit tests, production build, and Cypress smoke
test. Dependabot checks npm dependencies and GitHub Actions weekly.

## Assessment

To get started, fork this project to your own repository. Then give your proctor access to it so they can assess your progress.

Start new work from the current `master` branch. The `story1-test` and
`story1-code` branches are historical snapshots with the old dependency files.
To reuse those exercises, apply their story-specific source and test changes
to a branch created from current `master`, keep the current toolchain files,
and use `.jsx` for any source file containing JSX.

For this assessment you will be given a task from STORIES.md and a starting point prepared from current `master`. Each story consists of three parts:
- Test Writing
- Coding
- Styling

Depending on what you are being tested on you may be asked to perform a single part, or all parts. Our standard development practice is to have a single branch for each story, however for the purpose of this assessment make a new branch for each part to make it easier to evaluate. After you are finished with a part make a pull request.

Don't assume that the branch you are given is state of the art. If you see anything that should be improved upon please let us know!

Use this [React Style Guide](https://github.com/RadialDevGroup/React-Style-Guide) for consistency.

Composites can be found [here](https://projects.invisionapp.com/share/DAUAYG5TMQW#/screens) to give you an idea of what we are going for. It needs to look good on both desktop and mobile devices.

You may use any resource you have at your disposal to accomplish the tasks, so long as you understand what it is you are doing (no blind copy pasta!)
