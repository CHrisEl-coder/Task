import { TextInput } from "react-native";

const Input = ({ style, ...props }) => {
  return <TextInput style={style} {...props} />;
};

export default Input;
