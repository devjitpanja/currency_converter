import React, { JSX } from 'react';
import type { PropsWithChildren } from 'react';

import { Text, View, StyleSheet } from 'react-native';

type CurrencyBtnProps = PropsWithChildren<{
  name: string;
  value: number;
  flag: string;
}>;

const CurrencyBtn = (props: CurrencyBtnProps): JSX.Element => {
  return (
    <View style={styles.btnContainer}>
      <Text style={[styles.flag, styles.textStyle]}>{props.flag}</Text>
      <Text style={[styles.country, styles.textStyle]}>{props.name}</Text>
      <Text style={[styles.textStyle]}> ₹1 = {props.value.toFixed(2)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  textStyle: {
    fontFamily: 'Jost-Regular',
  },
  btnContainer: {
    alignItems: 'center',
  },
  flag: {
    fontSize: 28,
    color: '#FFFFFF',

    marginBottom: 4,
  },
  country: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000000ff',
  },
});

export default CurrencyBtn;
