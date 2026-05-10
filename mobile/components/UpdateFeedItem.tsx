import React from "react";
import { View, Text, StyleSheet } from "react-native";
import type { Announcement, BulkDeal, BlockDeal, InsiderTrade, CorporateAction } from "../types";

type UpdateItem = Announcement | BulkDeal | BlockDeal | InsiderTrade | CorporateAction;

interface Props {
  item: UpdateItem;
  type: string;
}

function relativeTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3_600_000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function getLabel(item: UpdateItem, type: string): { title: string; sub: string; date: string } {
  switch (type) {
    case "Announcements": {
      const a = item as Announcement;
      return { title: a.company, sub: a.description, date: a.broadcastDateTime };
    }
    case "Bulk Deals":
    case "Block Deals": {
      const d = item as BulkDeal | BlockDeal;
      return {
        title: `${d.clientName}`,
        sub: `${d.dealType} ${d.quantity.toLocaleString()} @ ₹${d.price.toFixed(2)}`,
        date: d.date,
      };
    }
    case "Insider Activity": {
      const t = item as InsiderTrade;
      return {
        title: t.acquirerName,
        sub: `${t.modeOfAcquisition} — ${t.sharesAcquired.toLocaleString()} shares`,
        date: t.intimationDate,
      };
    }
    case "Corporate Actions": {
      const c = item as CorporateAction;
      return { title: c.purpose, sub: `Ex-date: ${c.exDate}`, date: c.exDate };
    }
    default:
      return { title: "", sub: "", date: "" };
  }
}

const BADGE_COLORS: Record<string, string> = {
  Announcements: "#2563eb",
  "Bulk Deals": "#7c3aed",
  "Block Deals": "#0891b2",
  "Insider Activity": "#ea580c",
  "Corporate Actions": "#16a34a",
};

export function UpdateFeedItem({ item, type }: Props) {
  const { title, sub, date } = getLabel(item, type);
  const symbol = (item as { symbol: string }).symbol;

  return (
    <View style={styles.item}>
      <View style={styles.left}>
        <View style={[styles.symbolBadge, { backgroundColor: BADGE_COLORS[type] ?? "#6b7280" }]}>
          <Text style={styles.symbolText}>{symbol}</Text>
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.sub} numberOfLines={2}>
          {sub}
        </Text>
      </View>
      <Text style={styles.time}>{relativeTime(date)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
    backgroundColor: "#fff",
  },
  left: {
    marginRight: 10,
    paddingTop: 2,
  },
  symbolBadge: {
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  symbolText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111827",
  },
  sub: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 2,
  },
  time: {
    fontSize: 11,
    color: "#9ca3af",
    marginLeft: 8,
    paddingTop: 2,
  },
});
