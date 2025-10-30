import { StyleSheet, View } from "react-native";
import Header from "./src/components/Header";
import Footer from "./src/components/Footer";
import Content from "./src/components/Content";
import { dummyStudent } from "./src/data/student_dummy";

export default function App() {
  return (
    <View style={styles.container}>
      <Header />
      <Content student={dummyStudent} style={{ flex: 5 }} />
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
