# omp-clearscreen

Press `Ctrl+\`, or run the `/clearscreen` command in [omp](https://github.com/can1357/oh-my-pi) to clear the screen.

`/clearscreen` works just like the `clear` command does in a Bash terminal. The messages move up into the terminal's
scrollback. If you need to see what was on the screen before, just scroll up and it's still there.

> The session and the model's context are kept. This is not related to omp's own `/clear`, which drops the context from
> your session.

## Requirements

- The extension requires omp 19.2+
- The keyboard shortcut clears the screen only while the prompt has the keyboard (e.g. the `keyWindow`)

## Install

```sh
omp plugin install npm:@webdavis/omp-clearscreen
```

Restart omp after the install.

## Usage

Press `Ctrl+\`, or run `/clearscreen`.

> [!NOTE]
> If you run clearscreen while a response is running, the extension shows a warning and clears nothing.

## Configuring a different key binding

`Ctrl+\` is the default. To clear the screen with another key, set it and then restart omp:

```sh
omp plugin config set @webdavis/omp-clearscreen key ctrl+l
```

Alternatively, you can configure it in your `~/.omp/plugins/omp-plugins.lock.json` file, like so:

```json
"settings": {
  "@webdavis/omp-clearscreen": {
    "key": "ctrl+l"
  }
}
```

## Develop

```sh
bun install
bun test           # the fast tests, which load nothing from omp
bun run test:all   # also the tests that run omp's own code
bun run check      # typecheck
bun run format     # format with Prettier
```
