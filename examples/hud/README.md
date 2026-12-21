# Ridgeline • an offline HUD exercise

[Português](README.pt-BR.md) · [Bridge API](../../packages/skymp-ui-bridge/README.md) · [Skyrim Platform guide](../../14-ui-development/README.md)

From the repository root with Node.js 22.14+ run the following commands.

```sh
node --test examples/hud/hud.test.js
node examples/hud/serve.mjs
```

Visit `http://127.0.0.1:7865/examples/hud/` in a current browser. The trailing slash matters. Stop with Ctrl+C. The local server serves only the three exercise files and the bridge module. There are no remote assets. Opening HTML directly may block module imports.

1. Begin at River camp with sequence 1.
2. Select **Replay** and **Bad data**. Two updates are dropped. Neither changes the location or the sequence.
3. Select **Next checkpoint** four times. The accepted sequence reaches 5 and the button becomes unavailable.
4. Switch languages, then reset. The cursor starts over at 1 and the dropped counter clears.

The original route is fictional. `app.js` dispatches local CustomEvents. The test uses a minimal DOM substitute to exercise controls and delivery. Layout, input capture and the native game bridge require separate checks.
