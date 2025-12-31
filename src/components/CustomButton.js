/**
 * CustomButton Component
 * Reusable button component with different variants
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { COLORS } from '../theme/colors';
import { FONTS } from '../theme/fonts';

const CustomButton = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
  icon,
}) => {
  const getButtonStyle = () => {
    const styles = [buttonStyles.base];

    // Variant styles
    switch (variant) {
      case 'primary':
        styles.push(buttonStyles.primary);
        break;
      case 'secondary':
        styles.push(buttonStyles.secondary);
        break;
      case 'outline':
        styles.push(buttonStyles.outline);
        break;
      case 'ghost':
        styles.push(buttonStyles.ghost);
        break;
      default:
        styles.push(buttonStyles.primary);
    }

    // Size styles
    switch (size) {
      case 'small':
        styles.push(buttonStyles.small);
        break;
      case 'medium':
        styles.push(buttonStyles.medium);
        break;
      case 'large':
        styles.push(buttonStyles.large);
        break;
      default:
        styles.push(buttonStyles.medium);
    }

    // Disabled state
    if (disabled) {
      styles.push(buttonStyles.disabled);
    }

    // Custom style
    if (style) {
      styles.push(style);
    }

    return styles;
  };

  const getTextStyle = () => {
    const styles = [buttonStyles.text];

    // Variant text styles
    switch (variant) {
      case 'primary':
        styles.push(buttonStyles.primaryText);
        break;
      case 'secondary':
        styles.push(buttonStyles.secondaryText);
        break;
      case 'outline':
        styles.push(buttonStyles.outlineText);
        break;
      case 'ghost':
        styles.push(buttonStyles.ghostText);
        break;
      default:
        styles.push(buttonStyles.primaryText);
    }

    // Size text styles
    switch (size) {
      case 'small':
        styles.push(buttonStyles.smallText);
        break;
      case 'medium':
        styles.push(buttonStyles.mediumText);
        break;
      case 'large':
        styles.push(buttonStyles.largeText);
        break;
      default:
        styles.push(buttonStyles.mediumText);
    }

    // Custom text style
    if (textStyle) {
      styles.push(textStyle);
    }

    return styles;
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}>
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? COLORS.white : COLORS.primary}
        />
      ) : (
        <>
          {icon}
          <Text style={getTextStyle()}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const buttonStyles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },

  // Variants
  primary: {
    backgroundColor: COLORS.primary,
  },
  secondary: {
    backgroundColor: COLORS.secondary,
  },
  outline: {
    backgroundColor: COLORS.transparent,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  ghost: {
    backgroundColor: COLORS.transparent,
  },

  // Sizes
  small: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  medium: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  large: {
    paddingVertical: 16,
    paddingHorizontal: 32,
  },

  // Disabled
  disabled: {
    opacity: 0.5,
  },

  // Text Styles
  text: {
    fontFamily: FONTS.medium,
    fontWeight: FONTS.weights.semibold,
    textAlign: 'center',
  },
  primaryText: {
    color: COLORS.white,
  },
  secondaryText: {
    color: COLORS.white,
  },
  outlineText: {
    color: COLORS.primary,
  },
  ghostText: {
    color: COLORS.primary,
  },

  // Text Sizes
  smallText: {
    fontSize: FONTS.sizes.sm,
  },
  mediumText: {
    fontSize: FONTS.sizes.md,
  },
  largeText: {
    fontSize: FONTS.sizes.lg,
  },
});

export default CustomButton;
