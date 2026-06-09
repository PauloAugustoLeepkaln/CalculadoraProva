import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';

export default function App() {
  const [displayValue, setDisplayValue] = useState('0');
  const [operator, setOperator] = useState(null);
  const [previousValue, setPreviousValue] = useState(null);

  // Função para lidar com o toque nos botões
  const handleInput = (type, value) => {
    if (type === 'number') {
      setDisplayValue(displayValue === '0' ? value : displayValue + value);
    }

    if (type === 'operator') {
      setOperator(value);
      setPreviousValue(displayValue);
      setDisplayValue('0');
    }

    if (type === 'clear') {
      setDisplayValue('0');
      setOperator(null);
      setPreviousValue(null);
    }

    if (type === 'equal') {
      const current = parseFloat(displayValue);
      const previous = parseFloat(previousValue);

      if (operator === '+') {
        setDisplayValue(String(previous + current));
      } else if (operator === '-') {
        setDisplayValue(String(previous - current));
      } else if (operator === '*') {
        setDisplayValue(String(previous * current));
      } else if (operator === '/') {
        setDisplayValue(String(previous / current));
      }
      
      setOperator(null);
      setPreviousValue(null);
    }
  };

  // Componente de Botão reutilizável
  const CalculatorButton = ({ title, type, value, color }) => (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color || '#333333' }]}
      onPress={() => handleInput(type, value || title)}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Tela da calculadora */}
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{displayValue}</Text>
      </View>

      {/* Teclado numérico e de operações */}
      <View style={styles.keypad}>
        <View style={styles.row}>
          <CalculatorButton title="C" type="clear" color="#A5A5A5" />
          <CalculatorButton title="+/-" type="number" value="" color="#A5A5A5" />
          <CalculatorButton title="%" type="number" value="" color="#A5A5A5" />
          <CalculatorButton title="÷" type="operator" value="/" color="#FF9F0A" />
        </View>
        <View style={styles.row}>
          <CalculatorButton title="7" type="number" />
          <CalculatorButton title="8" type="number" />
          <CalculatorButton title="9" type="number" />
          <CalculatorButton title="×" type="operator" value="*" color="#FF9F0A" />
        </View>
        <View style={styles.row}>
          <CalculatorButton title="4" type="number" />
          <CalculatorButton title="5" type="number" />
          <CalculatorButton title="6" type="number" />
          <CalculatorButton title="-" type="operator" value="-" color="#FF9F0A" />
        </View>
        <View style={styles.row}>
          <CalculatorButton title="1" type="number" />
          <CalculatorButton title="2" type="number" />
          <CalculatorButton title="3" type="number" />
          <CalculatorButton title="+" type="operator" value="+" color="#FF9F0A" />
        </View>
        <View style={styles.row}>
          <CalculatorButton title="0" type="number" value="0" />
          <CalculatorButton title="." type="number" value="." />
          <CalculatorButton title="=" type="equal" color="#FF9F0A" />
        </View>
      </View>
    </SafeAreaView>
  );
}

// Estilização do aplicativo (semelhante ao iOS escuro)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'flex-end',
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
  },
  displayText: {
    color: '#FFFFFF',
    fontSize: 70,
    fontWeight: '300',
  },
  keypad: {
    paddingBottom: 30,
    paddingHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  button: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 32,
  },
});