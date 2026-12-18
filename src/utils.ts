export const isLastFilledCell = (
  value: string | null | undefined,
  index: number,
): boolean => value != null && index < value.length - 1;

export const getSymbols = (codeValue: string, codeLength: number): string[] => {
  const symbols = new Array<string>(codeLength);
  for (let i = 0; i < codeLength; i++) {
    symbols[i] = codeValue[i] ?? '';
  }
  return symbols;
};
