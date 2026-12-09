import { Check, ChevronDown } from "lucide-react-native";
import { useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Option = { label: string; value: string };
type OptionsInput = string[] | Option[] | Record<string, string>;

type Props = Omit<TextInputProps, "value" | "onChangeText"> & {
  value: string;
  onChangeText: (text: string) => void;
  options?: OptionsInput; // pass this and it becomes a select
};

// accepts ["100", "200"], [{label, value}], or { "100": "100 Level" }
function normalizeOptions(options: OptionsInput): Option[] {
  if (Array.isArray(options)) {
    return (options as (string | Option)[]).map((o) =>
      typeof o === "string" ? { label: o, value: o } : o,
    );
  }
  return Object.entries(options).map(([value, label]) => ({ label, value }));
}

export default function Inputfield({
  value,
  onChangeText,
  options,
  style,
  onFocus,
  onBlur,
  placeholder,
  placeholderTextColor = "grey",
  ...rest
}: Props) {
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  const insets = useSafeAreaInsets();

  // ---------- SELECT MODE ----------
  if (options) {
    const list = normalizeOptions(options);
    const selected = list.find((o) => o.value === value);

    return (
      <>
        <Pressable
          onPress={() => setOpen(true)}
          style={[styles.base, styles.select, open && styles.focused, style]}
        >
          <Text
            numberOfLines={1}
            style={[
              styles.selectText,
              !selected && { color: placeholderTextColor as string },
            ]}
          >
            {selected ? selected.label : placeholder}
          </Text>
          <ChevronDown color="grey" size={20} />
        </Pressable>

        <Modal
          transparent
          animationType="fade"
          visible={open}
          onRequestClose={() => setOpen(false)}
        >
          <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
            {/* inner Pressable stops taps on the sheet from closing it */}
            <Pressable
              style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}
              onPress={() => {}}
            >
              <FlatList
                data={list}
                keyExtractor={(item) => item.value}
                renderItem={({ item }) => {
                  const isSelected = item.value === value;
                  return (
                    <Pressable
                      style={({ pressed }) => [
                        styles.row,
                        pressed && { backgroundColor: "#2A2A2D" },
                      ]}
                      onPress={() => {
                        onChangeText(item.value);
                        setOpen(false);
                      }}
                    >
                      <Text
                        style={[styles.rowText, isSelected && styles.rowTextSelected]}
                      >
                        {item.label}
                      </Text>
                      {isSelected && <Check color="#fff" size={18} />}
                    </Pressable>
                  );
                }}
              />
            </Pressable>
          </Pressable>
        </Modal>
      </>
    );
  }

  // ---------- TEXT MODE ----------
  return (
    <TextInput
      style={[styles.base, focused && styles.focused, style]}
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
      placeholder={placeholder}
      placeholderTextColor={placeholderTextColor}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    borderColor: "transparent",
    backgroundColor: "#28282A",
    fontFamily: "Poppins_400Regular",
    paddingHorizontal: 15,
    height: 52,
    borderRadius: 17,
    color: "white",
  },
  focused: {
    borderColor: "#555",
  },
  select: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  selectText: {
    color: "white",
    fontFamily: "Poppins_400Regular",
    flex: 1,
    marginRight: 8,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#1C1C1E",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 12,
    paddingHorizontal: 8,
    maxHeight: "60%",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  rowText: {
    color: "#bbb",
    fontSize: 15,
    fontFamily: "Poppins_400Regular",
  },
  rowTextSelected: {
    color: "#fff",
    fontFamily: "Poppins_600SemiBold",
  },
});
