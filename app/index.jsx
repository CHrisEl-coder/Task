import { Image, StyleSheet, Text } from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";

// Importing background image
import bg from "../assets/bg.png";

// Importing ThemedComponent for Light and Dark mode support
import ThemedText from "../component/ThemedText";
import ThemedBtn from "../component/ThemedBtn";
import ThemedView from "../component/ThemedView";

const Home = () => {
  const router = useRouter();
  return (
    <>
      <StatusBar style="auto" />
      <ThemedView
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <Image source={bg} style={styles.Img} />
        <ThemedText style={styles.text}>Welcome to AfriTrust </ThemedText>
        <ThemedView>
          <ThemedBtn
            style={styles.Btn}
            onPress={() => router.navigate("/sign-in")}
          >
            <Text style={styles.BtnText}>Get Started</Text>
          </ThemedBtn>
        </ThemedView>
      </ThemedView>
    </>
  );
};

export default Home;

const styles = StyleSheet.create({
  Img: {
    width: 400,
    height: 400,
    marginBottom: 20,
  },

  text: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },

  Btn: {
    padding: 10,
    borderRadius: 5,
  },
  BtnText: {
    color: "white",
    fontWeight: "medium",
    fontSize: 16,
  },
});
