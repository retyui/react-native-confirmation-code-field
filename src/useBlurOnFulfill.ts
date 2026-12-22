import type {ComponentRef, RefObject} from 'react';
import {useEffect, useRef} from 'react';
import type {TextInput} from 'react-native';

interface Options {
  value?: string;
  cellCount: number;
}

export const useBlurOnFulfill = <
  TInput extends ComponentRef<typeof TextInput>,
>({
  value,
  cellCount,
}: Options): RefObject<TInput | null> => {
  'use memo';
  const ref = useRef<TInput | null>(null);

  useEffect(() => {
    if (value != null && value.length >= cellCount) {
      ref.current?.blur();
    }
  }, [value, cellCount]);

  return ref;
};
