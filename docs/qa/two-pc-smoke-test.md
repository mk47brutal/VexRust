# VEXRUST two-PC smoke test

This checklist is for validating the real peer-to-peer application across two separate Windows PCs. It is intentionally manual: a CI build passing does not prove that NAT traversal, audio devices, cameras, invitations, or real-world networks work.

## Test setup

- PC A and PC B both install the exact same VEXRUST release.
- Record each app version, Windows version, network type, and whether either PC is behind a VPN, CGNAT, or a restrictive firewall.
- Use two separate identities. Do not restore the same identity/recovery phrase onto both PCs for this test.
- Keep both PCs online and note the UTC start time.

## 1. First launch and identity

- [ ] App opens without a crash on both PCs.
- [ ] Each PC creates a separate identity and displays its own profile.
- [ ] Restart each app and verify the identity persists.
- [ ] Confirm no account, profile, or message from PC A appears as PC B.

## 2. Invite and join

- [ ] Create a test server on PC A.
- [ ] Generate an invite link from the server's invite UI.
- [ ] Send the link to PC B using a separate channel (copy/paste).
- [ ] Open the link on PC B and inspect the server name before accepting.
- [ ] Accept the invite and verify both clients show the same server and membership.
- [ ] Restart PC B and verify the joined server remains available.

## 3. Messaging

- [ ] Send A-to-B and B-to-A text messages.
- [ ] Verify delivery, author, order, timestamps, and unread state.
- [ ] Test reply, reaction, edit, and message history.
- [ ] Disconnect PC B from the network briefly, send a message from PC A, reconnect B, and verify eventual delivery.
- [ ] Repeat with PC A temporarily offline.

## 4. Voice and video

- [ ] Join the same voice channel from both PCs.
- [ ] Verify each participant can hear the other without echo or persistent dropouts.
- [ ] Test mute, deafen, input-device selection, and output-device selection.
- [ ] Start camera video in both directions.
- [ ] Test camera off/on and verify the other PC sees the state change.
- [ ] Test screen sharing and shared-screen audio if supported by the selected OS/device.
- [ ] Leave and rejoin the call; verify the room recovers.

## 5. Network-path matrix

Repeat the core invite, messaging, and call checks under these network combinations:

- [ ] Both PCs on the same LAN.
- [ ] PC A on home broadband and PC B on a different home/mobile network.
- [ ] One PC behind a VPN or restrictive NAT, if available.

Record whether the app connected directly or used a relay, plus any visible network diagnostics. Never publish private IP addresses, invite secrets, recovery phrases, or diagnostic dumps containing identity keys.

## 6. Evidence and pass criteria

A test passes only when both clients show the same server state, messages arrive in both directions, and voice/video remain usable for at least five minutes on the tested network path.

Attach:
- App version and commit/tag.
- OS version on each PC.
- Network combination (not public IP addresses).
- Which checklist items passed or failed.
- Relevant sanitized logs and screenshots.

A successful GitHub Actions build is only a packaging check. It is not a substitute for this two-device test.
