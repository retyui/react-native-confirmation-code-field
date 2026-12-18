---
'react-native-confirmation-code-field': patch
---

`useClearByFocusCell` accepts an optional `cellCount`. Cells past it are ignored, so after `cellCount` is lowered, a press where a removed cell used to be no longer trims the value.
