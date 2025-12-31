import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

const TradeIconThin = ({ size = 24, color = '#000' }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Trend line */}
      <Path
        d="M4 17 L9 11 L14 14 L20 7"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Dots at key points */}
      <Circle cx="4" cy="17" r="2.5" fill={color} />
      <Circle cx="9" cy="11" r="2.5" fill={color} />
      <Circle cx="14" cy="14" r="2.5" fill={color} />
      <Circle cx="20" cy="7" r="2.5" fill={color} />
    </Svg>
  );
};

export default TradeIconThin;
