import { Image, StyleSheet, Text, View } from "react-native";
import bg from "../../assets/bg.png";
import { StatusBar } from "expo-status-bar";
import ThemedView from "../../component/ThemedView";
import Input from "../../component/Input";
import ThemedBtn from "../../component/ThemedBtn";
import { Link } from "expo-router";
import Spacer from "../../component/Spacer";

const Signin = () => {
  return (
    <>
      <StatusBar style="auto" />
      <ThemedView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerText}>AfriTrust</Text>
          <Text style={styles.headerSub}>Need help ?</Text>
        </View>
        <Spacer />

        <View style={{ alignItems: "center", justifyContent: "center" }}>
          <Image style={styles.img} source={bg} />
          <View style={styles.form}>
            <View style={styles.h4}>
              <Text style={styles.h4Text}>Hi, Welcome Back!</Text>
              <Text style={styles.h4Sub}>Login to continue shopping</Text>
            </View>

            <Input placeholder="Email" style={styles.input} />
            <Input
              placeholder="Password"
              secureTextEntry={true}
              style={styles.input}
            />

            <View style={styles.forgotPasswordContainer}>
              <Text>Remeber Me</Text>
              <Text style={styles.forgotPassword}>Forgot Password ?</Text>
            </View>
            <ThemedBtn style={styles.btn}>
              <Text
                style={{ color: "white", fontWeight: "bold", fontSize: 16 }}
              >
                Login
              </Text>
            </ThemedBtn>

            <View style={styles.orContainer}>
              <Text style={styles.or}> OR </Text>
            </View>
            <View style={styles.socialContainer}>
              <ThemedBtn style={styles.googleBtn}>
                <Text
                  style={{ color: "black", fontWeight: "bold", fontSize: 16 }}
                >
                  Login with Google{" "}
                </Text>
              </ThemedBtn>
              <ThemedBtn style={styles.facebookBtn}>
                <Text
                  style={{ color: "white", fontWeight: "bold", fontSize: 16 }}
                >
                  Login with Facebook
                </Text>
              </ThemedBtn>
            </View>

            <View style={{ alignItems: "center", marginVertical: 10 }}>
              <Text>
                New here ?{" "}
                <Link href={"/sign-up"} style={{ textDecoration: "none" }}>
                  {" "}
                  <Text style={{ color: "blue", marginLeft: 4 }}>
                    Create Account
                  </Text>
                </Link>
              </Text>
            </View>
          </View>
        </View>
      </ThemedView>
    </>
  );
};

export default Signin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  img: {
    width: 400,
    height: 300,
    marginVertical: 10,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
  },

  headerText: {
    fontWeight: "bold",
    fontSize: 20,
  },

  headerSub: {
    color: "blue",
    fontSize: 14,
    fontWeight: "500",
  },

  form: {
    width: "90%",
    backgroundColor: "white",
    padding: 20,
    gap: 15,
    borderRadius: 15,
    elevation: 10,
    shadowColor: "#626060ff",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    marginBottom: 10,
  },
  h4: {
    alignItems: "center",
    gap: 10,
  },
  h4Text: {
    fontSize: 22,
    fontWeight: "900",
  },

  bh4Sub: {
    fontSize: 14,
    color: "gray",
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#eae9e9ff",
    padding: 10,
    borderRadius: 5,
    fontSize: 16,
  },

  btn: {
    color: "#cccccc",
    fontWeight: "bold",
    fontSize: 16,
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
  },

  forgotPasswordContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },

  forgotPassword: {
    color: "blue",
    fontWeight: "500",
  },

  orContainer: {
    alignItems: "center",
    marginVertical: 10,
  },

  or: {
    color: "gray",
    fontSize: 20,
  },

  socialContainer: {
    gap: 10,
    alignItems: "center",
  },

  googleBtn: {
    backgroundColor: "white",
    marginBottom: 10,
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#272626ff",
  },

  facebookBtn: {
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: "center",
    backgroundColor: "#060606ff",
    borderWidth: 1,
    borderColor: "#272626ff",
    fontWeight: "bold",
  },
});
