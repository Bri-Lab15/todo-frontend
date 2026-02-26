import { FlatList, RefreshControl, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTodos } from "../../src/hooks/useTodos";
import { colors, spacing } from "../../src/theme/colors";

import EmptyState from "../../src/components/EmptyState";
import LoadingSkeleton from "../../src/components/LoadingSkeleton";
import StatsCard from "../../src/components/StatsCard";
import TodoForm from "../../src/components/TodoForm";
import TodoItem from "../../src/components/TodoItem";

export default function HomeScreen() {
  const {
    data: todos,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useTodos();

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>My Tasks</Text>
        <LoadingSkeleton />
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>Error: {error.message}</Text>
      </SafeAreaView>
    );
  }

  const completedCount = todos?.filter((t: any) => t.completed).length || 0;

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Text style={styles.header}>My Tasks</Text>

      <StatsCard total={todos?.length || 0} completed={completedCount} />

      <FlatList
        data={todos}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item, index }: { item: any; index: number }) => (
          <TodoItem todo={item} index={index} />
        )}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
        ListEmptyComponent={<EmptyState />}
      />

      <TodoForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    fontSize: 32,
    fontWeight: "bold",
    color: colors.text.primary,
    padding: spacing.md,
  },
  list: {
    paddingBottom: 100,
  },
  error: {
    color: colors.error,
    textAlign: "center",
    marginTop: spacing.xl,
  },
});
