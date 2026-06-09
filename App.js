import React, { useState, useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Animated,
  Pressable,
} from "react-native";

export default function App() {
  const [displayValue, setDisplayValue] = useState("0");
  const [operator, setOperator] = useState(null);
  const [previousValue, setPreviousValue] = useState(null);
  const [history, setHistory] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isScientific, setIsScientific] = useState(false);

  const handleInput = (type, value) => {
    if (type === "number") {
      if (value === "." && displayValue.includes(".")) return;
      setDisplayValue(
        displayValue === "0" && value !== "." ? value : displayValue + value,
      );
    }

    if (type === "operator") {
      setOperator(value);
      setPreviousValue(displayValue);
      setDisplayValue("0");
    }

    if (type === "clear") {
      setDisplayValue("0");
      setOperator(null);
      setPreviousValue(null);
    }

    if (type === "backspace") {
      if (displayValue.length > 1) {
        setDisplayValue(displayValue.slice(0, -1));
      } else {
        setDisplayValue("0");
      }
    }

    if (type === "percentage") {
      const current = parseFloat(displayValue);
      if (!isNaN(current)) setDisplayValue(String(current / 100));
    }

    if (type === "math_function") {
      const current = parseFloat(displayValue);
      let result = 0;

      if (value === "pi") result = Math.PI;
      else if (value === "sqrt") result = Math.sqrt(current);
      else if (value === "sin") result = Math.sin(current);
      else if (value === "cos") result = Math.cos(current);
      else if (value === "tan") result = Math.tan(current);

      const finalResult = String(result);
      setDisplayValue(finalResult);
      setHistory([`func(${current}) = ${finalResult}`, ...history]);
    }

    if (type === "equal") {
      if (!operator || previousValue === null) return;

      const current = parseFloat(displayValue);
      const previous = parseFloat(previousValue);
      let result = 0;
      let opSymbol = operator;

      if (operator === "*") opSymbol = "×";
      if (operator === "/") opSymbol = "÷";

      if (operator === "+") result = previous + current;
      else if (operator === "-") result = previous - current;
      else if (operator === "*") result = previous * current;
      else if (operator === "/") result = previous / current;
      else if (operator === "^") result = Math.pow(previous, current);

      const finalResult = String(result);
      setDisplayValue(finalResult);
      setHistory([
        `${previous} ${opSymbol} ${current} = ${finalResult}`,
        ...history,
      ]);

      setOperator(null);
      setPreviousValue(null);
    }
  };

  const theme = {
    bg: isDarkMode ? "#000000" : "#F2F2F7",
    text: isDarkMode ? "#FFFFFF" : "#000000",
    historyText: isDarkMode ? "#888888" : "#8E8E93",
    buttonDefault: isDarkMode ? "#333333" : "#FFFFFF",
    buttonLight: isDarkMode ? "#A5A5A5" : "#D1D1D6",
    buttonAccent: "#FF9F0A",
    buttonTextDefault: isDarkMode ? "#FFFFFF" : "#000000",
    borderColor: isDarkMode ? "#222222" : "#E5E5EA",
  };

  const CalculatorButton = ({ title, type, value, bgColor, textColor }) => {
    const scaleValue = useRef(new Animated.Value(1)).current;

    const handlePress = () => {
      Animated.sequence([
        Animated.timing(scaleValue, {
          toValue: 0.8,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.spring(scaleValue, {
          toValue: 1,
          friction: 3,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();

      handleInput(type, value || title);
    };

    return (
      <Pressable onPress={handlePress}>
        <Animated.View
          style={[
            styles.button,
            {
              backgroundColor: bgColor || theme.buttonDefault,
              transform: [{ scale: scaleValue }],
            },
          ]}
        >
          <Text
            style={[
              styles.buttonText,
              { color: textColor || theme.buttonTextDefault },
            ]}
          >
            {title}
          </Text>
        </Animated.View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.calculatorWrapper}>
        <View style={styles.controlBar}>
          <TouchableOpacity
            onPress={() => setIsDarkMode(!isDarkMode)}
            style={styles.toggleBtn}
          >
            <Text style={{ color: theme.text, fontSize: 16 }}>
              {isDarkMode ? "☀️ Claro" : "🌙 Escuro"}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setIsScientific(!isScientific)}
            style={styles.toggleBtn}
          >
            <Text style={{ color: theme.text, fontSize: 16 }}>
              {isScientific ? "Básico" : "Científico 🔬"}
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.historyWrapper,
            { borderBottomColor: theme.borderColor },
          ]}
        >
          <Text style={[styles.historyTitle, { color: theme.historyText }]}>
            Histórico
          </Text>
          <ScrollView
            style={styles.historyScroll}
            contentContainerStyle={{ alignItems: "flex-end" }}
            showsVerticalScrollIndicator={false}
          >
            {history.map((item, index) => (
              <Text
                key={index}
                style={[styles.historyText, { color: theme.historyText }]}
              >
                {item}
              </Text>
            ))}
            {history.length === 0 && (
              <Text
                style={[styles.emptyHistoryText, { color: theme.historyText }]}
              >
                Nenhum cálculo recente
              </Text>
            )}
          </ScrollView>
          {history.length > 0 && (
            <TouchableOpacity onPress={() => setHistory([])}>
              <Text style={styles.clearHistoryButton}>Limpar Histórico</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.displayContainer}>
          <Text
            style={[styles.displayText, { color: theme.text }]}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {displayValue}
          </Text>
        </View>

        <View style={styles.keypad}>
          {isScientific && (
            <View style={styles.row}>
              <CalculatorButton
                title="π"
                type="math_function"
                value="pi"
                bgColor={theme.buttonDefault}
              />
              <CalculatorButton
                title="√"
                type="math_function"
                value="sqrt"
                bgColor={theme.buttonDefault}
              />
              <CalculatorButton
                title="sin"
                type="math_function"
                value="sin"
                bgColor={theme.buttonDefault}
              />
              <CalculatorButton
                title="xⁿ"
                type="operator"
                value="^"
                bgColor={theme.buttonAccent}
                textColor="#FFF"
              />
            </View>
          )}

          <View style={styles.row}>
            <CalculatorButton
              title="C"
              type="clear"
              bgColor={theme.buttonLight}
              textColor="#000"
            />
            <CalculatorButton
              title="⌫"
              type="backspace"
              bgColor={theme.buttonLight}
              textColor="#000"
            />
            <CalculatorButton
              title="%"
              type="percentage"
              bgColor={theme.buttonLight}
              textColor="#000"
            />
            <CalculatorButton
              title="÷"
              type="operator"
              value="/"
              bgColor={theme.buttonAccent}
              textColor="#FFF"
            />
          </View>
          <View style={styles.row}>
            <CalculatorButton title="7" type="number" />
            <CalculatorButton title="8" type="number" />
            <CalculatorButton title="9" type="number" />
            <CalculatorButton
              title="×"
              type="operator"
              value="*"
              bgColor={theme.buttonAccent}
              textColor="#FFF"
            />
          </View>
          <View style={styles.row}>
            <CalculatorButton title="4" type="number" />
            <CalculatorButton title="5" type="number" />
            <CalculatorButton title="6" type="number" />
            <CalculatorButton
              title="-"
              type="operator"
              value="-"
              bgColor={theme.buttonAccent}
              textColor="#FFF"
            />
          </View>
          <View style={styles.row}>
            <CalculatorButton title="1" type="number" />
            <CalculatorButton title="2" type="number" />
            <CalculatorButton title="3" type="number" />
            <CalculatorButton
              title="+"
              type="operator"
              value="+"
              bgColor={theme.buttonAccent}
              textColor="#FFF"
            />
          </View>
          <View style={styles.row}>
            <CalculatorButton title="0" type="number" value="0" />
            <CalculatorButton title="." type="number" value="." />
            <CalculatorButton
              title="="
              type="equal"
              bgColor={theme.buttonAccent}
              textColor="#FFF"
            />
            {isScientific ? (
              <CalculatorButton
                title="cos"
                type="math_function"
                value="cos"
                bgColor={theme.buttonDefault}
              />
            ) : (
              <View style={{ width: 75 }} />
            )}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  calculatorWrapper: {
    width: "100%",
    maxWidth: 400,
    flex: 1,
    justifyContent: "flex-end",
    padding: 15,
  },
  controlBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    marginTop: 20,
  },
  toggleBtn: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: "rgba(150, 150, 150, 0.2)",
  },
  historyWrapper: {
    flex: 1,
    maxHeight: 150,
    borderBottomWidth: 1,
    paddingBottom: 10,
    marginBottom: 10,
    marginTop: 10,
  },
  historyTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 5,
  },
  historyScroll: {
    flex: 1,
  },
  historyText: {
    fontSize: 18,
    marginBottom: 5,
  },
  emptyHistoryText: {
    fontSize: 14,
    fontStyle: "italic",
  },
  clearHistoryButton: {
    color: "#FF9F0A",
    fontSize: 12,
    textAlign: "right",
    marginTop: 5,
  },
  displayContainer: {
    justifyContent: "flex-end",
    alignItems: "flex-end",
    marginBottom: 15,
    paddingHorizontal: 10,
  },
  displayText: {
    fontSize: 75,
    fontWeight: "300",
  },
  keypad: {
    paddingBottom: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  button: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  buttonText: {
    fontSize: 28,
  },
});
