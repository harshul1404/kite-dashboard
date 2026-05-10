import React from "react";
import { Text, StyleSheet } from "react-native";

interface Props {
  value: number;
  suffix?: string;
  prefix?: string;
}

export function PnlBadge({ value, prefix = "", suffix = "" }: Props) {
  const isPositive = value > 0;
  const isNegative = value < 0;
  const color = isPositive ? "#16a34a" : isNegative ? "#dc2626" : "#6b7280";
  const sign = isPositive ? "+" : "";

  return (
    <Text style={[styles.text, { color }]}>
      {sign}
      {prefix}
      {value.toFixed(2)}
      {suffix}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 13,
    fontWeight: "600",
  },
});
