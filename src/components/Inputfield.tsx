import { useState } from "react";
import { TextInput } from "react-native";

export default function InputField({
  value,
  onChangeText,
  style,
  onFocus,
  onBlur,
  ...rest
}) {
  const [focused, setFocused] = useState(false);

  return (
    <TextInput
      style={[
        {
          borderWidth: 0.5,
          borderColor: "transparent",
          backgroundColor: "#28282A",
          fontFamily: "Poppins_400Regular",
          paddingHorizontal: 15,
          height: 52,
          borderRadius: 17,
          color: "white",
        },
        style,
      ]}
      onFocus={(e) => {
        setFocused(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setFocused(false);
        onBlur?.(e);
      }}
      value={value}
      onChangeText={onChangeText}
      {...rest}
    />
  );
}
