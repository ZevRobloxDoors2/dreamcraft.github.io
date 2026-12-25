# Dreamcraft Multiplayer Security Spec

## Data Invariants
1. No PII (email, phone, address) is stored in any room, player, blockEdit, or message document.
2. Every room requires an authenticated owner (`ownerId == request.auth.uid`), an immutable integer seed (`0..999999`), status `'open'` or `'closed'`, and server timestamps.
3. Subcollection writes require the parent room to exist and be `'open'`.
4. Player avatar documents at `rooms/{roomId}/players/{playerId}` can only be written or deleted by `playerId == request.auth.uid` with `uid == request.auth.uid`.
5. Block edit documents must carry valid integer world coordinates, a block ID in `0..30`, `authorId == request.auth.uid`, and server `updatedAt`.
6. Chat messages are immutable after creation, capped at 160 characters, and stamped with server `createdAt`.
7. Room `list` queries are restricted on the rule side to `resource.data.status == 'open'`.

## Adversarial Test Payloads
1. Unauthenticated read/write to `rooms/AB12CD` -> DENY.
2. Room create with spoofed `ownerId` != `request.auth.uid` -> DENY.
3. Room create with shadow field `isAdmin: true` -> DENY.
4. Room create with client timestamp instead of `request.time` -> DENY.
5. Room create with invalid ID containing spaces or > 128 chars -> DENY.
6. Room update attempting to change immutable `seed` or `ownerId` -> DENY.
7. Room update by non-owner -> DENY.
8. Room `list` query without `status == 'open'` filter -> DENY.
9. Player doc create where `playerId != request.auth.uid` -> DENY.
10. Player doc update with `color: 'red'` (fails hex regex) or 1MB `name` -> DENY.
11. Block edit with `blockId: 999` or non-existent parent room -> DENY.
12. Chat message with `text` > 160 chars or attempt to update an existing chat message -> DENY.
