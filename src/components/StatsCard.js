import { LinearGradient } from "expo-linear-gradient";
import { Animated, StyleSheet, Text, View } from "react-native";
import { borderRadius, colors, spacing } from "../theme/colors";

export default function StatsCard({ total, completed }) {
  const progress = total > 0 ? (completed / total) * 100 : 0;
  const pending = total - completed;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={colors.primary.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.stat}>
            <Text style={styles.number}>{total}</Text>
            <Text style={styles.label}>Total</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.stat}>
            <Text style={[styles.number, { color: colors.success }]}>
              {completed}
            </Text>
            <Text style={styles.label}>Done</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.stat}>
            <Text style={[styles.number, { color: colors.warning }]}>
              {pending}
            </Text>
            <Text style={styles.label}>Pending</Text>
          </View>
        </View>

        {/* Progress bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBackground}>
            <Animated.View
              style={[styles.progressFill, { width: `${progress}%` }]}
            />
          </View>
          <Text style={styles.progressText}>
            {Math.round(progress)}% Complete
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    elevation: 8,
    shadowColor: colors.primary.main,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  gradient: {
    padding: spacing.lg,
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  stat: {
    alignItems: "center",
  },
  number: {
    fontSize: 32,
    fontWeight: "bold",
    color: colors.text.inverse,
  },
  label: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  progressContainer: {
    marginTop: spacing.lg,
  },
  progressBackground: {
    height: 6,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: borderRadius.full,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.success,
    borderRadius: borderRadius.full,
  },
  progressText: {
    color: colors.text.inverse,
    fontSize: 12,
    marginTop: spacing.sm,
    textAlign: "center",
    opacity: 0.9,
  },
});
