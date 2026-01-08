import { useColorScheme, Text } from "react-native";
import { Color } from "../constants/Color";

const ThemedText = ({ style, ...props }) => {
  const theme = useColorScheme();
  const schemeStyles =
    theme === "dark" ? Color.dark : Color.light ?? Color.light;

  return (
    <Text
      style={[
        {
          color: schemeStyles.text,
        },
        style,
      ]}
      {...props}
    />
  );
};

export default ThemedText;
