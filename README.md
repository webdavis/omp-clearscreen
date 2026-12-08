# omp-clearscreen

Press `Ctrl+\`, or run the `/clearscreen` command in [omp](https://github.com/can1357/oh-my-pi) to clear the screen.

`/clearscreen` works like `Ctrl+L` in a Bash terminal. The messages move up into the terminal's scrollback. To see them
again, scroll up.

> The extension keeps the session and the model's context. This is different from omp's own `/clear`, which removes the context
> from your session.

## Requirements

- The extension requires omp 19.2+
- The keyboard shortcut clears the screen only while the prompt has the keyboard

## Install

```bash
omp plugin install npm:@webdavis/omp-clearscreen
```

Restart omp after the install.

## Usage

Press `Ctrl+\`, or run `/clearscreen`.

> [!NOTE]
> If you run clearscreen while omp writes a response, the extension shows a warning and clears nothing.

## Use a different key

`Ctrl+\` is the default. To clear the screen with another key, set it and then start a new session or restart omp:

```bash
omp plugin config set @webdavis/omp-clearscreen key ctrl+l
```

You can also set the key in your `~/.omp/plugins/omp-plugins.lock.json` file:

```json
"settings": {
  "@webdavis/omp-clearscreen": {
    "key": "ctrl+l"
  }
}
```

## Develop

```bash
bun install                # installs the dependencies in package.json
bun test                   # runs all the tests
bun test test/unit         # runs the unit tests, which load nothing from omp
bun test test/integration  # runs the integration tests, which use a fake omp
bun test test/omp          # runs the tests that load the real omp code
bun run typechecker        # runs the TypeScript type-checker on src/ and test/
bun run format             # formats the files with Prettier
bun run format:check       # checks the format and changes no file
bun run verify             # runs the CI checks: the tests, the type-checker and the format check
bun run workflows:check    # runs actionlint and zizmor on the GitHub Actions workflows
bun run scripts:check      # runs shellcheck and shfmt on the shell scripts
```

`workflows:check` needs `actionlint` and `zizmor`. They are separate programs, not dependencies. Install them:

```bash
brew install actionlint zizmor
```

`workflows:check` also needs a `gh` login. Then zizmor can do the audits that call the GitHub API, as CI does. Log in:

```bash
gh auth login
```

`scripts:check` needs `shellcheck` and `shfmt`. They are separate programs, not dependencies. Install them:

```bash
brew install shellcheck shfmt
```

## Release

Each merge to `main` makes a release. No manual step is necessary. The `publish` workflow does these steps:

1. It does the checks.
2. It calculates the next version from the commits since the last git tag. A breaking change increases the first number. A `feat` commit increases the second number. All other commits increase the third number.
3. It writes the version to `package.json`, commits the change to `main` and creates a git tag for the commit. The commit and the git tag are signed.
4. It publishes the package to npm and creates the GitHub release.

After a merge, pull `main` to get the version commit.
