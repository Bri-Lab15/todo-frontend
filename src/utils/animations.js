import { Animated, Easing } from "react-native";

export const fadeIn = (value, duration = 300) => {
  return Animated.timing(value, {
    toValue: 1,
    duration,
    easing: Easing.out(Easing.ease),
    useNativeDriver: true,
  });
};

export const fadeOut = (value, duration = 200) => {
  return Animated.timing(value, {
    toValue: 0,
    duration,
    useNativeDriver: true,
  });
};

export const slideUp = (value, toValue = 0, duration = 400) => {
  return Animated.spring(value, {
    toValue,
    friction: 8,
    tension: 40,
    useNativeDriver: true,
  });
};

export const scaleIn = (value) => {
  return Animated.spring(value, {
    toValue: 1,
    friction: 5,
    tension: 40,
    useNativeDriver: true,
  });
};

export const scaleOut = (value) => {
  return Animated.timing(value, {
    toValue: 0,
    duration: 200,
    useNativeDriver: true,
  });
};

// Stagger animation for lists
export const staggerAnimation = (animations, delay = 50) => {
  return Animated.stagger(delay, animations);
};
