---
'react-native-confirmation-code-field': patch
---

`useBlurOnFulfill` now also blurs when the value is longer than `cellCount`, for example after `cellCount` is lowered while a longer code is entered. Before, it blurred only when the length matched exactly.
