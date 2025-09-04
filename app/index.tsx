import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const [input, setInput] = useState<string>("");
  const [result, setResult] = useState<string>("");

  const handlePress = (value: string) => {
    if (value === "=") {
      try {
        setResult(eval(input).toString()); // ⚠ only for demo
      } catch (error) {
        setResult("Error");
      }
    } else if (value === "C") {
      setInput("");
      setResult("");
    } else {
      setInput(input + value);
    }
  };

  const renderButton = (label: string) => (
    <TouchableOpacity
      style={styles.button}
      onPress={() => handlePress(label)}
      key={label}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=80",
      }}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Add gradient overlay on top of image for better readability */}
      <LinearGradient
        colors={["rgba(0,0,0,0.7)", "rgba(0,0,0,0.9)"]}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.container}>
          <View style={styles.display}>
            <Text style={styles.inputText}>{input}</Text>
            <Text style={styles.resultText}>{result}</Text>
          </View>

          <View style={styles.row}>{["7", "8", "9", "/"].map(renderButton)}</View>
          <View style={styles.row}>{["4", "5", "6", "*"].map(renderButton)}</View>
          <View style={styles.row}>{["1", "2", "3", "-"].map(renderButton)}</View>
          <View style={styles.row}>{["0", ".", "=", "+"].map(renderButton)}</View>
          <View style={styles.row}>{["C"].map(renderButton)}</View>
        </SafeAreaView>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "flex-end",
  },
  display: {
    marginBottom: 20,
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 10,
  },
  inputText: {
    fontSize: 36,
    color: "#fff",
    textAlign: "right",
  },
  resultText: {
    fontSize: 28,
    color: "#0f0",
    textAlign: "right",
    marginTop: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  button: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginHorizontal: 6,
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 24,
    color: "#fff",
  },
});
