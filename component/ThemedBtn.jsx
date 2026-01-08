import { Pressable, useColorScheme } from "react-native";
import { Color } from "../constants/Color";

const ThemedBtn = ({ style, ...props }) => {
  const theme = useColorScheme();
  const schemeStyles =
    theme === "dark" ? Color.dark : Color.light ?? Color.light;

  return (
    <Pressable
      style={[
        { backgroundColor: schemeStyles.btnColor, color: schemeStyles.text },
        style,
      ]}
      {...props}
    />
  );
};

export default ThemedBtn;
