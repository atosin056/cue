import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export type Notification = {
  id: string;
  category?: string;
  title: string;
  body: string;
  time: string;
  day: "today" | "yesterday";
  unread: boolean;
};

type ItemProps = Omit<Notification, "id" | "day"> & {
  featured?: boolean;
  number?: number;
  onPress?: () => void;
};

export function NotificationItem({
  category,
  title,
  body,
  time,
  unread,
  featured,
  number,
  onPress,
}: ItemProps) {
  const label = `${unread ? "Unread. " : ""}${title}. ${body}`;

  if (featured) {
    return (
      <Pressable style={s.card} onPress={onPress} accessibilityLabel={label}>
        <View style={s.meta}>
          <Text style={[s.category, s.dark]}>{category}</Text>
          <Text style={[s.time, s.dark]}>
            {time}
            {unread ? "  ●" : ""}
          </Text>
        </View>
        <Text style={s.cardTitle}>{title}</Text>
        <Text style={s.cardBody}>{body}</Text>
      </Pressable>
    );
  }

  return (
    <Pressable style={s.row} onPress={onPress} accessibilityLabel={label}>
      {unread && number !== undefined && (
        <View style={s.badge}>
          <Text style={s.badgeText}>{String(number).padStart(2, "0")}</Text>
        </View>
      )}
      <View style={s.flex}>
        {unread && category && (
          <View style={s.meta}>
            <Text style={s.category}>{category}</Text>
            <Text style={s.time}>{time}</Text>
          </View>
        )}
        <View style={s.meta}>
          <Text style={[s.title, s.flex]}>{title}</Text>
          {unread ? <View style={s.dot} /> : <Text style={s.time}>{time}</Text>}
        </View>
        <Text style={s.body}>{body}</Text>
      </View>
    </Pressable>
  );
}

type Props = {
  notifications: Notification[];
  onPressItem?: (id: string) => void;
};

export default function NotificationList({ notifications, onPressItem }: Props) {
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const unreadCount = notifications.filter((n) => n.unread).length;
  const visible =
    filter === "all" ? notifications : notifications.filter((n) => n.unread);
  // The first unread item from today gets the white card
  const featuredId = visible.find((n) => n.unread && n.day === "today")?.id;

  const tabs = [
    { key: "all", text: "All", count: notifications.length },
    { key: "unread", text: "Unread", count: unreadCount },
  ] as const;

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content}>
      <View style={s.tabs}>
        {tabs.map((t) => {
          const active = filter === t.key;
          return (
            <Pressable
              key={t.key}
              style={[s.tab, active && s.tabActive]}
              onPress={() => setFilter(t.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
            >
              <Text style={[s.tabText, active && s.dark]}>
                {t.text} {t.count}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {visible.length === 0 && <Text style={s.body}>You're all caught up.</Text>}

      {(["today", "yesterday"] as const).map((day) => {
        const items = visible.filter((n) => n.day === day);
        if (!items.length) return null;
        const newCount = items.filter((n) => n.unread).length;

        return (
          <View key={day} style={[s.section, day === "yesterday" && s.divider]}>
            <View style={s.meta}>
              <Text style={s.category}>{day.toUpperCase()}</Text>
              {newCount > 0 && <Text style={s.time}>{newCount} new</Text>}
            </View>
            {items.map((n, i) => {
              const { id, day: _day, ...item } = n;
              return (
                <NotificationItem
                  key={id}
                  {...item}
                  featured={id === featuredId}
                  number={i}
                  onPress={() => onPressItem?.(id)}
                />
              );
            })}
          </View>
        );
      })}
    </ScrollView>
  );
}

const regular = "Poppins_400Regular";
const semi = "Poppins_600SemiBold";

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0D0D0D" },
  content: { gap: 24 },
  flex: { flex: 1 },
  dark: { color: "#0D0D0D" },
  tabs: { flexDirection: "row", gap: 8 },
  tab: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#333",
  },
  tabActive: { backgroundColor: "#FFF", borderColor: "#FFF" },
  tabText: { color: "#AAA", fontFamily: semi, fontSize: 13 },
  section: { gap: 24 },
  divider: { borderTopWidth: 1, borderTopColor: "#262626", paddingTop: 20 },
  meta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  category: { color: "#777", fontFamily: semi, fontSize: 11, letterSpacing: 1.5 },
  time: { color: "#777", fontFamily: regular, fontSize: 11 },
  card: { backgroundColor: "#FFF", borderRadius: 18, padding: 18, gap: 12 },
  cardTitle: { color: "#0D0D0D", fontFamily: semi, fontSize: 21, lineHeight: 28 },
  cardBody: { color: "#333", fontFamily: regular, fontSize: 12 },
  row: { flexDirection: "row", gap: 12 },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#333",
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "#FFF", fontFamily: semi, fontSize: 12 },
  title: { color: "#FFF", fontFamily: semi, fontSize: 14 },
  body: {
    color: "#777",
    fontFamily: regular,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 4,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#FFF" },
});
