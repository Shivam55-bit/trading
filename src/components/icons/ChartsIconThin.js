import React from 'react';
import Svg, { Rect, Line } from 'react-native-svg';

const ChartsIconThin = ({ size = 24, color = '#000' }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* First candlestick - smaller (left) */}
      <Line x1="7.5" y1="4" x2="7.5" y2="7" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Rect x="6" y="7" width="3" height="9" stroke={color} strokeWidth={2} fill="none" />
      <Line x1="7.5" y1="16" x2="7.5" y2="20" stroke={color} strokeWidth={2} strokeLinecap="round" />
      
      {/* Second candlestick - larger (right) */}
      <Line x1="16.5" y1="3" x2="16.5" y2="6" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Rect x="14" y="6" width="5" height="12" stroke={color} strokeWidth={2} fill="none" />
      <Line x1="16.5" y1="18" x2="16.5" y2="21" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
};

export default ChartsIconThin;
