import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { PnlBadge } from "./PnlBadge";
import type { Holding } from "../types";

interface Props {
  holding: Holding;
}

export function HoldingCard({ holding: h }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.symbol}>{h.symbol}</Text>
        <Text style={styles.exchange}>{h.exchange}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Qty: {h.quantity}</Text>
        <Text style={styles.label}>Avg: ₹{h.averagePrice.toFixed(2)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.ltp}>LTP: ₹{h.lastPrice.toFixed(2)}</Text>
        <PnlBadge value={h.dayChangePercent} suffix="%" />
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>P&L</Text>
        <PnlBadge value={h.pnl} prefix="₹" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  symbol: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  exchange: {
    fontSize: 12,
    color: "#6b7280",
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  label: {
    fontSize: 13,
    color: "#374151",
  },
  ltp: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111827",
  },
});
