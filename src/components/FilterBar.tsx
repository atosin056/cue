import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
    Pressable,
    ScrollView,
    StyleProp,
    StyleSheet,
    Text,
    View,
    ViewStyle,
} from "react-native";

export type FilterItem = {
  id: string;
  label: string;
  removable?: boolean; // overrides showRemove for this chip
};

type Props = {
  filters: FilterItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  onRemove?: (id: string) => void;
  showRemove?: boolean; // X buttons on all chips
  showSettings?: boolean; // round filter button
  accentColor?: string; // ring around the filter button
  chipColor?: string;
  selectedColor?: string;
  onPressSettings?: () => void;
  fontFamily?: string;
  style?: StyleProp<ViewStyle>;
};

export default function FilterBar({
  filters,
  selectedId,
  onSelect,
  onRemove,
  showRemove = true,
  showSettings = true,
  accentColor = COLORS.accent,
  chipColor = COLORS.surface,
  selectedColor = COLORS.selected,
  onPressSettings,
  fontFamily,
  style,
}: Props) {
  return (
    <View style={[styles.container, style]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {showSettings && (
          <Pressable
            onPress={onPressSettings}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel="Filter settings"
            style={({ pressed }) => [
              styles.settings,
              { borderColor: accentColor, backgroundColor: chipColor },
              pressed && styles.pressed,
            ]}
          >
            <MaterialCommunityIcons name="tune-vertical" size={20} color={COLORS.text} />
          </Pressable>
        )}

        {filters.map(({ id, label, removable = showRemove }) => {
          const selected = id === selectedId;
          return (
            <View key={id} style={styles.group}>
              <Pressable
                onPress={() => onSelect?.(id)}
                hitSlop={{ top: 6, bottom: 6 }}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={({ pressed }) => [
                  styles.chip,
                  { backgroundColor: selected ? selectedColor : chipColor },
                  pressed && styles.pressed,
                ]}
              >
                <Text style={[styles.label, { fontFamily }]}>{label}</Text>
              </Pressable>

              {removable && (
                <Pressable
                  onPress={() => onRemove?.(id)}
                  hitSlop={{ top: 6, bottom: 6, right: 6 }}
                  accessibilityRole="button"
                  accessibilityLabel={`Remove ${label} filter`}
                  style={({ pressed }) => [
                    styles.remove,
                    { backgroundColor: chipColor },
                    pressed && styles.pressed,
                  ]}
                >
                  <MaterialCommunityIcons name="close" size={20} color={COLORS.text} />
                </Pressable>
              )}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const COLORS = {
  background: "#0F0F0F",
  surface: "#3A3A3A",
  accent: "#1D8CF0",
  text: "#FFFFFF",
  selected: "#505050",
};

const SIZE = 34;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
  },
  content: {
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 14,
    gap: 14,
  },
  settings: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: COLORS.accent,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  group: {
    flexDirection: "row",
  },
  chip: {
    minHeight: SIZE,
    paddingHorizontal: 20,
    borderRadius: SIZE / 2,
    backgroundColor: COLORS.surface,
    justifyContent: "center",
  },
  label: {
    color: COLORS.text,
    fontSize: 13,
    fontFamily: "Poppins_400Regular",
  },
  remove: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.7,
  },
});
