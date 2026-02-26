import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useCreateTodo } from "../hooks/useTodos";
import { borderRadius, colors, spacing } from "../theme/colors";

export default function TodoForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const createMutation = useCreateTodo();

  const slideAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: isExpanded ? 1 : 0,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();

    Animated.spring(rotateAnim, {
      toValue: isExpanded ? 1 : 0,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, [isExpanded]);

  const handleSubmit = () => {
    if (!title.trim()) return;

    createMutation.mutate(
      {
        title: title.trim(),
        description: description.trim(),
        completed: false,
      },
      {
        onSuccess: () => {
          setTitle("");
          setDescription("");
          setIsExpanded(false);
        },
      },
    );
  };

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "45deg"],
  });

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-20, 0],
  });

  const opacity = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.expandedContent,
          { opacity, transform: [{ translateY }] },
        ]}
      >
        {isExpanded && (
          <>
            <TextInput
              style={styles.input}
              placeholder="What needs to be done?"
              placeholderTextColor={colors.text.muted}
              value={title}
              onChangeText={setTitle}
              autoFocus
            />
            <TextInput
              style={[styles.input, styles.descriptionInput]}
              placeholder="Add details (optional)"
              placeholderTextColor={colors.text.muted}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
            />
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
              disabled={!title.trim() || createMutation.isPending}
            >
              <LinearGradient
                colors={colors.primary.gradient}
                style={styles.gradientButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.submitText}>
                  {createMutation.isPending ? "Adding..." : "Add Task"}
                </Text>
                <Ionicons
                  name="arrow-forward"
                  size={20}
                  color={colors.text.inverse}
                />
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}
      </Animated.View>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => {
          if (isExpanded) {
            setTitle("");
            setDescription("");
            setIsExpanded(false);
          } else {
            setIsExpanded(true);
          }
        }}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={colors.primary.gradient}
          style={styles.fabGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Animated.View style={{ transform: [{ rotate }] }}>
            <Ionicons
              name={isExpanded ? "close" : "add"}
              size={28}
              color={colors.text.inverse}
            />
          </Animated.View>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  expandedContent: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    shadowColor: colors.shadow.md,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 8,
  },
  input: {
    backgroundColor: colors.gray[50],
    padding: spacing.md,
    borderRadius: borderRadius.md,
    fontSize: 16,
    color: colors.text.primary,
    borderWidth: 1,
    borderColor: colors.gray[200],
    marginBottom: spacing.sm,
  },
  descriptionInput: {
    height: 80,
    textAlignVertical: "top",
  },
  submitButton: {
    borderRadius: borderRadius.md,
    overflow: "hidden",
    marginTop: spacing.sm,
  },
  gradientButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.md,
  },
  submitText: {
    color: colors.text.inverse,
    fontSize: 16,
    fontWeight: "600",
    marginRight: spacing.sm,
  },
  fab: {
    alignSelf: "flex-end",
    width: 56,
    height: 56,
    borderRadius: borderRadius.full,
    shadowColor: colors.primary.main,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  fabGradient: {
    flex: 1,
    borderRadius: borderRadius.full,
    justifyContent: "center",
    alignItems: "center",
  },
});
