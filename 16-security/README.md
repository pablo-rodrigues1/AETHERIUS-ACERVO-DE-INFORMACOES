# 16 · Trust boundaries for a roleplay server

[English](README.md) · [Português](README.pt-BR.md)

This is a defensive design for an independent game mode. Start with a single privileged action such as renaming a community room. Write down the actor, room, permitted change and durable record before integrating a UI. The UI can request a change. Only the server decides whether to persist it.

## Trace one command end to end

| Boundary | Required control | Expected failure behavior |
|---|---|---|
| Transport → decoder | Cap message bytes before parsing and bound queue length per session and globally. | Refuse work over budget with a stable reason. |
| Decoder → command | Accept a known version, exact fields and bounded values. | Reject unknown fields without persisting the payload. |
| Session → actor | Resolve a live identity and current connection generation on the server. | Discard delayed events from an expired session. |
| Actor → room | Require explicit permission for this room in the current world. Recheck access before commit if state may change. | Deny by default, including after role revocation. |
| Command → store | Use bound values, a server-scoped request key and a transaction. | Return the old receipt on a genuine retry. |
| Store → clients | Publish committed projections only to authorized recipients. | Reload after a missed update. |

## Local policy exercise

Paste this isolated JavaScript into a Node.js REPL. `grants` represents a trusted per-session permission set. A real adapter must also validate the message and check that the room exists in the correct world. No particular SkyMP API is assumed.

```js
const mayRename = (session, room) =>
  session?.active === true &&
  typeof room === "string" && /^[a-z0-9_-]{1,32}$/.test(room) &&
  session.grants instanceof Set && session.grants.has(`room:${room}:rename`);
const actor = { active: true, grants: new Set(["room:garden:rename"]) };
console.log(mayRename(actor, "garden"), mayRename(actor, "hall"));
actor.grants.clear();
console.log(mayRename(actor, "garden"), mayRename(null, "garden"));
```

Expect `true false` then `false false`. Test this transition with an already open menu. Authorization must change as soon as the role is revoked. Keep request IDs separate from identity. The [SQLite example](../examples/storage/README.md) assumes its caller already verified permissions.

## Operations and response

- Run the service under a dedicated OS identity with write access only to its state, logs and temporary files. Limit management access independently of game access. Store credentials in a managed secret store. Give staging separate credentials and synthetic data.
- Log a UTC timestamp, opaque correlation ID, action, reason code, release and outcome. Avoid chat bodies, tokens, raw session IDs and full commands. Restrict access and define retention. Count repeated denials separately from server failures. Never punish a player solely for a network retry.
- For suspected exposure, restrict the affected capability, preserve access-controlled evidence, revoke or rotate affected credentials and verify the old access no longer works. Review related records and restore service gradually. Removing a value from the latest commit cannot revoke it.
- Evaluate incoming contributions with read-only permissions and no deployment credentials. Review changes to workflows, scripts and dependency locks. Pin third-party actions to full commit IDs and update them through review.

[OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [Input validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) · [Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) · [Secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) · [GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use)
