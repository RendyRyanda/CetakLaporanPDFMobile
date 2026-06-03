import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { generateReportPDF } from "../services/pdfService";

export default function ReportScreen() {
  const [laporan, setLaporan] = useState("");

  const handlePrint = async () => {
    await generateReportPDF(laporan);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>📝 Buat Laporan</Text>
        <Text style={styles.subtitle}>
          Ketik laporan yang ingin dicetak menjadi PDF.
        </Text>

        <TextInput
          placeholder="Tulis laporan di sini..."
          placeholderTextColor="#999"
          value={laporan}
          onChangeText={setLaporan}
          multiline
          style={styles.input}
        />

        <TouchableOpacity style={styles.button} onPress={handlePrint}>
          <Text style={styles.buttonText}>📄 Cetak PDF</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FC",
    justifyContent: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E3A8A",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    minHeight: 180,
    padding: 15,
    fontSize: 16,
    backgroundColor: "#F9FAFB",
    textAlignVertical: "top",
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
