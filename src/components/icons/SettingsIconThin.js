import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

const SettingsIconThin = ({ size = 24, color = '#000' }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Gear teeth - 6 rectangular notches */}
      <Path
        d="M10.5 2 L13.5 2 L13.5 4.5 L10.5 4.5 Z"
        stroke={color}
        strokeWidth={2}
        fill="none"
      />
      <Path
        d="M16.5 4.5 L18.5 6.5 L17 8 L15 6 Z"
        stroke={color}
        strokeWidth={2}
        fill="none"
      />
      <Path
        d="M19.5 10.5 L22 10.5 L22 13.5 L19.5 13.5 Z"
        stroke={color}
        strokeWidth={2}
        fill="none"
      />
      <Path
        d="M16.5 19.5 L18.5 17.5 L17 16 L15 18 Z"
        stroke={color}
        strokeWidth={2}
        fill="none"
      />
      <Path
        d="M10.5 22 L13.5 22 L13.5 19.5 L10.5 19.5 Z"
        stroke={color}
        strokeWidth={2}
        fill="none"
      />
      <Path
        d="M4.5 19.5 L6.5 17.5 L8 19 L6 21 Z"
        stroke={color}
        strokeWidth={2}
        fill="none"
      />
      <Path
        d="M2 10.5 L4.5 10.5 L4.5 13.5 L2 13.5 Z"
        stroke={color}
        strokeWidth={2}
        fill="none"
      />
      <Path
        d="M4.5 4.5 L6.5 6.5 L8 5 L6 3 Z"
        stroke={color}
        strokeWidth={2}
        fill="none"
      />
      
      {/* Outer gear circle */}
      <Circle cx="12" cy="12" r="7" stroke={color} strokeWidth={2} fill="none" />
      
      {/* Center circle */}
      <Circle cx="12" cy="12" r="3" stroke={color} strokeWidth={2} fill="none" />
    </Svg>
  );
};

export default SettingsIconThin;
