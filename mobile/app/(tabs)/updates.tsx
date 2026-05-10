import React, { useMemo } from "react";
import {
  View,
  Text,
  SectionList,
  RefreshControl,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { UpdateFeedItem } from "../../components/UpdateFeedItem";
import { useUpdates } from "../../hooks/useUpdates";
import type { Announcement, BulkDeal, BlockDeal, InsiderTrade, CorporateAction, SymbolUpdate } from "../../types";

type AnyUpdate = Announcement | BulkDeal | BlockDeal | InsiderTrade | CorporateAction;

interface Section {
  title: string;
  data: AnyUpdate[];
}

function buildSections(updates: SymbolUpdate[]): Section[] {
  const announcements: Announcement[] = updates.flatMap((u) => u.announcements);
  const bulkDeals: BulkDeal[] = updates.flatMap((u) => u.bulkDeals);
  const blockDeals: BlockDeal[] = updates.flatMap((u) => u.blockDeals);
  const insiderTrades: InsiderTrade[] = updates.flatMap((u) => u.insiderTrades);
  const corporateActions: CorporateAction[] = updates.flatMap((u) => u.corporateActions);

  const sections: Section[] = [];
  if (announcements.length) sections.push({ title: "Announcements", data: announcements });
  if (bulkDeals.length) sections.push({ title: "Bulk Deals", data: bulkDeals });
  if (blockDeals.length) sections.push({ title: "Block Deals", data: blockDeals });
  if (insiderTrades.length) sections.push({ title: "Insider Activity", data: insiderTrades });
  if (corporateActions.length) sections.push({ title: "Corporate Actions", data: corporateActions });
  return sections;
}

function SectionHeader({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

export default function UpdatesScreen() {
  const { data, loading, error, refresh } = useUpdates();

  const sections = useMemo(() => buildSections(data?.updates ?? []), [data]);

  if (loading && !data) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Fetching 24h updates...</Text>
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
      {sections.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyEmoji}>📭</Text>
          <Text style={styles.emptyText}>No updates in the last 24 hours.</Text>
          <Text style={styles.emptyHint}>Pull down to refresh.</Text>
        </View>
      ) : (
        <SectionList<AnyUpdate, Section>
          sections={sections}
          keyExtractor={(item, index) => `${(item as { symbol: string }).symbol}-${index}`}
          renderItem={({ item, section }) => (
            <UpdateFeedItem item={item} type={section.title} />
          )}
          renderSectionHeader={({ section }) => <SectionHeader title={section.title} />}
          stickySectionHeadersEnabled
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={refresh} tintColor="#2563eb" />
          }
        />
      )}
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
    padding: 24,
    backgroundColor: "#f9fafb",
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
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    color: "#374151",
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
  },
  emptyHint: {
    color: "#9ca3af",
    fontSize: 13,
    marginTop: 6,
  },
  sectionHeader: {
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#374151",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
});
