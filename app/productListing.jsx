import { StatusBar } from "expo-status-bar";
import ThemedView from "../component/ThemedView";
import { View } from "react-native";

const ProductListing = () => {
  return (
    <>
      <StatusBar style="auto" />
      <ThemedView>
        {/* Product listing content goes here */}
        <View>
          <Text>AfriTust</Text>
        </View>
      </ThemedView>
    </>
  );
};

export default ProductListing;

const styles = StyleSheet.create({});
