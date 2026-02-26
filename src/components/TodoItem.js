import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import {
    Animated,
    Dimensions,
    PanResponder,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useDeleteTodo, useUpdateTodo } from "../hooks/useTodos";
import { borderRadius, colors, spacing } from "../theme/colors";

const { width } = Dimensions.get("window");
const SWIPE_THRESHOLD = -80;

export default function TodoItem({ todo, index }) {
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.9)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const updateMutation = useUpdateTodo();
  const deleteMutation = useDeleteTodo();

  // Entrance animation
  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        delay: index * 100,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 8,
        tension: 40,
        delay: index * 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 5;
      },
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx < 0) {
          translateX.setValue(Math.max(gestureState.dx, SWIPE_THRESHOLD));
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < SWIPE_THRESHOLD / 2) {
          // Snap open
          Animated.spring(translateX, {
            toValue: SWIPE_THRESHOLD,
            useNativeDriver: true,
          }).start();
        } else {
          // Snap closed
          Animated.spring(translateX, {
            toValue: 0,
            friction: 8,
            useNativeDriver: true,
          }).start();
        }
      },
    }),
  ).current;

  const handleToggle = () => {
    updateMutation.mutate({
      id: todo.id,
      data: { completed: !todo.completed },
    });
  };

  const handleDelete = () => {
    // Animate out before deleting
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.8,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      deleteMutation.mutate(todo.id);
    });
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity,
          transform: [{ scale }],
        },
      ]}
    >
      {/* Delete background */}
      <View style={styles.deleteBackground}>
        <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
          <Ionicons
            name="trash-outline"
            size={24}
            color={colors.text.inverse}
          />
        </TouchableOpacity>
      </View>

      {/* Main card */}
      <Animated.View
        style={[styles.card, { transform: [{ translateX }] }]}
        {...panResponder.panHandlers}
      >
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={handleToggle}
          style={styles.cardContent}
        >
          {/* Checkbox */}
          <View
            style={[
              styles.checkbox,
              todo.completed && styles.checkboxCompleted,
            ]}
          >
            {todo.completed && (
              <Ionicons
                name="checkmark"
                size={18}
                color={colors.text.inverse}
              />
            )}
          </View>

          {/* Content */}
          <View style={styles.textContainer}>
            <Text
              style={[styles.title, todo.completed && styles.titleCompleted]}
            >
              {todo.title}
            </Text>
            {todo.description ? (
              <Text
                style={[
                  styles.description,
                  todo.completed && styles.descriptionCompleted,
                ]}
                numberOfLines={2}
              >
                {todo.description}
              </Text>
            ) : null}
          </View>

          {/* Priority indicator */}
          <View
            style={[
              styles.priority,
              {
                backgroundColor: todo.completed
                  ? colors.gray[300]
                  : colors.primary.light,
              },
            ]}
          />
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
    height: 80,
    justifyContent: "center",
  },
  deleteBackground: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    width: 80,
    backgroundColor: colors.error,
    borderRadius: borderRadius.lg,
    justifyContent: "center",
    alignItems: "flex-end",
    paddingRight: spacing.md,
  },
  deleteButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    height: "100%",
    shadowColor: colors.shadow.md,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: borderRadius.full,
    borderWidth: 2,
    borderColor: colors.gray[300],
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.md,
  },
  checkboxCompleted: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text.primary,
    marginBottom: 2,
  },
  titleCompleted: {
    textDecorationLine: "line-through",
    color: colors.text.muted,
  },
  description: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  descriptionCompleted: {
    color: colors.gray[300],
  },
  priority: {
    width: 4,
    height: 40,
    borderRadius: borderRadius.full,
    marginLeft: spacing.sm,
  },
});
