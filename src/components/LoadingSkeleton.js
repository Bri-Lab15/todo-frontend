import { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { borderRadius, colors, spacing } from "../theme/colors";

const SkeletonItem = ({ delay }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 800,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <Animated.View style={[styles.item, { opacity }]}>
      <View style={styles.checkbox} />
      <View style={styles.content}>
        <View style={styles.title} />
        <View style={styles.description} />
      </View>
    </Animated.View>
  );
};

export default function LoadingSkeleton() {
  return (
    <View style={styles.container}>
      {[0, 150, 300].map((delay, index) => (
        <SkeletonItem key={index} delay={delay} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.gray[200],
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    height: 80,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: borderRadius.full,
    backgroundColor: colors.gray[300],
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    height: 16,
    backgroundColor: colors.gray[300],
    borderRadius: borderRadius.sm,
    width: "60%",
    marginBottom: 8,
  },
  description: {
    height: 12,
    backgroundColor: colors.gray[300],
    borderRadius: borderRadius.sm,
    width: "40%",
  },
});
