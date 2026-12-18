---
'react-native-confirmation-code-field': patch
---

`MaskSymbol` now masks every earlier symbol at once when several are entered in one change (paste or SMS one-time-code autofill). Before, only the second-to-last symbol was masked, so the others stayed visible until the `delay` ran out. `isLastFilledCell(value, index)` now returns `true` for every filled cell before the last one.
