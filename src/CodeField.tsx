import {
  ComponentPropsWithoutRef,
  ComponentRef,
  ComponentType,
  ElementType,
  FC,
  JSX,
  ReactNode,
  Ref,
} from 'react';
import type {
  StyleProp,
  TextInputProps,
  TextStyle,
  ViewProps,
} from 'react-native';
import {Platform, TextInput, View} from 'react-native';

import {styles} from './CodeField.styles';
import {useFocusState} from './useFocusState';
import {getSymbols} from './utils';

export interface RenderCellOptions {
  symbol: string;
  index: number;
  isFocused: boolean;
}

export interface Props extends Omit<TextInputProps, 'style'> {
  renderCell: (options: RenderCellOptions) => ReactNode;
  RootProps?: ViewProps;
  RootComponent?: ComponentType<ViewProps>;
  rootStyle?: ViewProps['style'];
  textInputStyle?: StyleProp<TextStyle>;
  cellCount?: number;
  ref?: Ref<ComponentRef<typeof TextInput>>;
}

// Based on: https://github.com/mui/material-ui/blob/c3d02722da19e3bcb9b97eb640c21475fecd501c/packages/mui-material/src/OverridableComponent/index.ts#L10
export interface CodeFieldOverridableComponent extends FC<Props> {
  // Overload for custom InputComponent to consume correct props
  <TInput extends ElementType>(
    props: {InputComponent: TInput} & Omit<
      ComponentPropsWithoutRef<TInput>,
      'style'
    > &
      Props,
  ): JSX.Element | null;
}

const DEFAULT_CELL_COUNT = 4;
const autoComplete = Platform.select({
  android: 'sms-otp',
  default: 'one-time-code',
});

export const CodeField: CodeFieldOverridableComponent = ({
  rootStyle,
  textInputStyle,
  value,
  renderCell,
  cellCount = DEFAULT_CELL_COUNT,
  RootProps,
  RootComponent = View,
  InputComponent = TextInput,
  ref,
  ...rest
}: Props & {InputComponent?: ComponentType<any>}) => {
  'use memo';
  const [isFocused, onFocus, onBlur] = useFocusState(rest.onBlur, rest.onFocus);

  const symbols = getSymbols(value || '', cellCount);
  const emptyIndex = symbols.indexOf('');

  return (
    <RootComponent
      {...RootProps}
      style={rootStyle ? [styles.root, rootStyle] : styles.root}
    >
      {symbols.map((symbol, index) =>
        renderCell({
          index,
          symbol,
          isFocused: isFocused && emptyIndex === index,
        }),
      )}
      <InputComponent
        disableFullscreenUI
        // Use `caretHidden={false}` when `value={''}` and user can't paste\copy text because menu doesn't appear
        // See more: https://github.com/retyui/react-native-confirmation-code-field/issues/140
        caretHidden={true}
        spellCheck={false}
        autoCorrect={false}
        blurOnSubmit={false}
        clearButtonMode="never"
        autoCapitalize="characters"
        underlineColorAndroid="transparent"
        maxLength={cellCount}
        autoComplete={autoComplete}
        {...rest}
        value={value}
        onBlur={onBlur}
        onFocus={onFocus}
        style={
          textInputStyle ? [styles.textInput, textInputStyle] : styles.textInput
        }
        ref={ref}
      />
    </RootComponent>
  );
};

CodeField.displayName = 'CodeField';
