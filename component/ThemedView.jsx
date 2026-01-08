import { useColorScheme, View } from "react-native";
import { Color } from "../constants/Color";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ThemedView = ({ style, ...props }) => {
  const theme = useColorScheme();
  const schemeStyles =
    theme === "dark" ? Color.dark : Color.light ?? Color.light;
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        {
          backgroundColor: schemeStyles.background,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
        style,
      ]}
      {...props}
    />
  );
};

export default ThemedView;
