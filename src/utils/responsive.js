/**
 * Responsive Utilities
 * Centralized scaling functions for consistent UI across devices
 */

import { Dimensions, Platform, StatusBar } from 'react-native';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base dimensions (iPhone 11 Pro)
const baseWidth = 375;
const baseHeight = 812;

// Scaling functions
export const scaleWidth = (size) => (SCREEN_WIDTH / baseWidth) * size;
export const scaleHeight = (size) => (SCREEN_HEIGHT / baseHeight) * size;

// Export size-matters functions
export const ms = moderateScale;  // Moderate scale (best for most cases)
export const s = scale;            // Scale based on width
export const vs = verticalScale;   // Scale based on height

// Export percentage functions
export { wp, hp };

// Screen dimensions
export const WINDOW_WIDTH = SCREEN_WIDTH;
export const WINDOW_HEIGHT = SCREEN_HEIGHT;

// Safe area calculations
export const isIphoneX = () => {
  const dimen = Dimensions.get('window');
  return (
    Platform.OS === 'ios' &&
    !Platform.isPad &&
    !Platform.isTVOS &&
    (dimen.height === 780 ||
      dimen.width === 780 ||
      dimen.height === 812 ||
      dimen.width === 812 ||
      dimen.height === 844 ||
      dimen.width === 844 ||
      dimen.height === 896 ||
      dimen.width === 896 ||
      dimen.height === 926 ||
      dimen.width === 926)
  );
};

export const getStatusBarHeight = () => {
  if (Platform.OS === 'ios') {
    return isIphoneX() ? 44 : 20;
  } else if (Platform.OS === 'android') {
    return StatusBar.currentHeight || 0;
  }
  return 0;
};

// Responsive font sizes
export const fontSize = {
  xxs: ms(10),
  xs: ms(11),
  sm: ms(12),
  base: ms(14),
  md: ms(16),
  lg: ms(18),
  xl: ms(20),
  xxl: ms(24),
  xxxl: ms(28),
  huge: ms(32),
};

// Responsive spacing
export const spacing = {
  xxs: ms(2),
  xs: ms(4),
  sm: ms(8),
  md: ms(12),
  base: ms(16),
  lg: ms(20),
  xl: ms(24),
  xxl: ms(32),
  xxxl: ms(40),
  huge: ms(48),
};

// Responsive border radius
export const borderRadius = {
  xs: ms(4),
  sm: ms(8),
  md: ms(12),
  lg: ms(16),
  xl: ms(20),
  full: ms(9999),
};

// Icon sizes
export const iconSize = {
  xs: ms(16),
  sm: ms(20),
  md: ms(24),
  lg: ms(28),
  xl: ms(32),
  xxl: ms(40),
};

// Button heights
export const buttonHeight = {
  sm: vs(40),
  md: vs(48),
  lg: vs(56),
};

// Device type detection
export const isSmallDevice = SCREEN_WIDTH < 375;
export const isMediumDevice = SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414;
export const isLargeDevice = SCREEN_WIDTH >= 414;
export const isTablet = SCREEN_WIDTH >= 768;

// Responsive helper for conditional sizes
export const responsiveSize = (small, medium, large, tablet) => {
  if (isTablet && tablet) return tablet;
  if (isLargeDevice) return large;
  if (isMediumDevice) return medium;
  return small;
};

export default {
  scaleWidth,
  scaleHeight,
  ms,
  s,
  vs,
  wp,
  hp,
  WINDOW_WIDTH,
  WINDOW_HEIGHT,
  getStatusBarHeight,
  fontSize,
  spacing,
  borderRadius,
  iconSize,
  buttonHeight,
  isSmallDevice,
  isMediumDevice,
  isLargeDevice,
  isTablet,
  responsiveSize,
};
