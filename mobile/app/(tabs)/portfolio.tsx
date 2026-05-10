import React from "react";
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { HoldingCard } from "../../components/HoldingCard";
import { PnlBadge } from "../../components/PnlBadge";
import { useHoldings } from "../../hooks/useHoldings";
import type { Holding } from "../../types";

function SummaryHeader({
  totalInvested,
  totalCurrent,
  totalPnl,
}: {
  totalInvested: number;
  totalCurrent: number;
  totalPnl: number;
}) {
  return (
    <View style={styles.summaryCard}>
      <Text style={styles.summaryTitle}>Portfolio Value</Text>
      <Text style={styles.summaryValue}>₹{totalCurrent.toFixed(2)}</Text>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Invested: ₹{totalInvested.toFixed(2)}</Text>
        <PnlBadge value={totalPnl} prefix="₹" />
      </View>
    </View>
  );
}

export default function PortfolioScreen() {
  const { data, loading, error, refresh } = useHoldings();

  if (loading && !data) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Loading holdings...</Text>
      </SafeAreaView>
    );
  }

  if (error && !data) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <Text style={styles.errorHint}>Make sure the backend is running on port 3001.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <FlatList<Holding>
        data={data?.holdings ?? []}
        keyExtractor={(item) => item.symbol}
        renderItem={({ item }) => <HoldingCard holding={item} />}
        ListHeaderComponent={
          data ? (
            <SummaryHeader
              totalInvested={data.totalInvested}
              totalCurrent={data.totalCurrent}
              totalPnl={data.totalPnl}
            />
          ) : null
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No holdings found.</Text>
        }
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refresh} tintColor="#2563eb" />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    padding: 24,
  },
  loadingText: {
    marginTop: 12,
    color: "#6b7280",
    fontSize: 14,
  },
  errorText: {
    color: "#dc2626",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  errorHint: {
    color: "#6b7280",
    fontSize: 13,
    marginTop: 8,
    textAlign: "center",
  },
  emptyText: {
    textAlign: "center",
    color: "#6b7280",
    marginTop: 40,
    fontSize: 14,
  },
  list: {
    paddingBottom: 24,
  },
  summaryCard: {
    backgroundColor: "#2563eb",
    margin: 16,
    borderRadius: 16,
    padding: 20,
  },
  summaryTitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    marginBottom: 4,
  },
  summaryValue: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 8,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 13,
  },
});
