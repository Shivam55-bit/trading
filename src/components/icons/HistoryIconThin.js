import React from 'react';
import Svg, { Circle, Path, Line } from 'react-native-svg';

const HistoryIconThin = ({ size = 24, color = '#000' }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Clock circle - thicker stroke */}
      <Circle cx="13.5" cy="13" r="8" stroke={color} strokeWidth={2.5} fill="none" />
      
      {/* Clock hands - hour and minute */}
      <Line x1="13.5" y1="13" x2="13.5" y2="8" stroke={color} strokeWidth={2.5} strokeLinecap="round" />
      <Line x1="13.5" y1="13" x2="17" y2="13" stroke={color} strokeWidth={2.5} strokeLinecap="round" />
      
      {/* Counter-clockwise curved arrow at top left */}
      <Path
        d="M7 7.5 C7 7.5 7.5 5.5 10 5"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        fill="none"
      />
      {/* Arrow head pointing left and down */}
      <Path
        d="M7 7.5 L4.5 7 M7 7.5 L7 5"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default HistoryIconThin;
