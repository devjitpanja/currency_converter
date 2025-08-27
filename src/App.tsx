import {
  StatusBar,
  StyleSheet,
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
} from 'react-native';
import React, { JSX, useState } from 'react';
import Snackbar from 'react-native-snackbar';

//importing constraints
import { currencyByRupee } from './constraints';

//importing components
import CurrencyBtn from './components/CurrencyBtn';

const App = (): JSX.Element => {
  const [inputValue, setInputValue] = useState('');
  const [resultValue, setResultValue] = useState('');
  const [resultValueSymbol, setResultValueSymbo] = useState('');
  const [tragetCurrency, setTragetCurrency] = useState('');

  const buttonPress = (targetValue: Currency) => {
    if (!inputValue) {
      return Snackbar.show({
        text: 'Enter a value to convert',
        backgroundColor: '#0c0000ff',
        textColor: '#ffffffff',
        duration: Snackbar.LENGTH_SHORT,
      });
    }

    const inputAmount = parseFloat(inputValue);

    if (!isNaN(inputAmount)) {
      const convertedValue = inputAmount * targetValue.value;
      const result = convertedValue.toFixed(2);
      setResultValue(result);
      setResultValueSymbo(targetValue.symbol);
      setTragetCurrency(targetValue.name);
    } else {
      return Snackbar.show({
        text: 'Not a valid number to convert',
        backgroundColor: '#a50202ff',
        textColor: '#ffffffff',
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  return (
    <>
      <StatusBar backgroundColor={'#E3E6EB'} barStyle={'dark-content'} />
      <View style={styles.container}>
        <View style={styles.heading}>
          <Text style={styles.headingTxt}>Currency converter</Text>
        </View>

        <View style={styles.topContainer}>
          <View style={styles.rupeesContainer}>
            <Text style={styles.rupee}>₹</Text>
            <TextInput
              maxLength={14}
              value={inputValue}
              clearButtonMode="always"
              onChangeText={setInputValue}
              keyboardType="number-pad"
              placeholder="Place number in rupee"
              style={styles.amountInput}
            />
          </View>

          {resultValue && (
            <>
              <View style={styles.convertedAmountContainer}>
                <Text style={styles.convertedAmountTitle}>
                  Converted amount
                </Text>
              </View>

              <View style={styles.result}>
                <View style={styles.resultSymbol}>
                  <Text style={styles.resultSymbolTxt}>
                    {resultValueSymbol}
                  </Text>
                </View>
                {resultValue && (
                  <Text style={styles.resultTxt}>{resultValue}</Text>
                )}
              </View>
            </>
          )}
        </View>

        <View style={styles.bottomContainer}>
          <View style={styles.selectCurrencyHeadingContainer}>
            <Text style={styles.selectCurrencyHeadingContainerTxt}>
              Select a currency to convert
            </Text>
          </View>
          <FlatList
            numColumns={3}
            data={currencyByRupee}
            keyExtractor={item => item.name}
            renderItem={({ item }) => (
              <Pressable
                style={[
                  styles.button,
                  tragetCurrency === item.name && styles.selected,
                ]}
                onPress={() => buttonPress(item)}
              >
                <CurrencyBtn {...item} />
              </Pressable>
            )}
          />
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  heading: {
    height: 50,
    justifyContent: 'center',
    padding: 10,
    marginTop: 15,
  },
  headingTxt: {
    color: 'black',
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'Jost-Regular',
  },
  container: {
    flex: 1,
    backgroundColor: '#E3E6EB',
  },
  topContainer: {
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  result: {
    backgroundColor: '#248AE0',
    width: '95%',
    padding: 14,
    borderRadius: 10,
    flex: 0,
    flexDirection: 'row',
  },

  resultTxt: {
    fontSize: 28,
    color: '#ffffffff',
    fontWeight: '800',
    marginLeft: 10,
  },
  resultSymbol: {
    backgroundColor: 'white',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
  },
  resultSymbolTxt: {
    fontSize: 20,
    color: '#302f2fff',
  },
  rupee: {
    marginLeft: 10,
    fontSize: 22,
    color: '#000000',
    fontWeight: '600',
    fontFamily: 'Jost-Regular',
  },
  amountInput: {
    marginLeft: 10,
    fontSize: 18,
    fontFamily: 'Jost-Regular',
    width: '100%',
  },
  rupeesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '95%',
    padding: 8,
    borderWidth: 1,
    borderColor: '#bbbbbbff',
    borderRadius: 60,
    marginBottom: 20,
    overflow: 'hidden',
  },

  bottomContainer: {
    flex: 3,
  },
  button: {
    flex: 1,
    margin: 5,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#fff',
    // elevation: 2,
    // shadowOffset: {
    //   width: 1,
    //   height: 1,
    // },
    // shadowColor: '#333',
    // shadowOpacity: 0.1,
    // shadowRadius: 1,
    borderWidth: 1,
    borderColor: '#e7e7e7ff',
  },
  selected: {
    backgroundColor: '#c1e3ffff',
    borderWidth: 2,
    borderColor: '#008cffff',
  },

  convertedAmountContainer: {
    width: '100%',
    marginLeft: 20,
    marginBottom: 10,
  },

  convertedAmountTitle: {
    fontSize: 15,
    fontFamily: 'Jost-Regular',
  },
  selectCurrencyHeadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  selectCurrencyHeadingContainerTxt: {
    fontFamily: 'Jost-Regular',
    fontSize: 15,
  },
});
export default App;
