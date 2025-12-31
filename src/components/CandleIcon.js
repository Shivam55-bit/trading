import React from 'react';
import Svg, { Rect, Line } from 'react-native-svg';

const CandleIcon = ({ size = 64, color = '#000' }) => {
  const scale = size / 64;
  
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      {/* First Candle */}
      <Line x1="20" y1="8" x2="20" y2="18" stroke={color} strokeWidth={2 * scale} />
      <Rect x="16" y="18" width="8" height="28" fill={color} />
      <Line x1="20" y1="46" x2="20" y2="56" stroke={color} strokeWidth={2 * scale} />
      
      {/* Second Candle */}
      <Line x1="44" y1="12" x2="44" y2="22" stroke={color} strokeWidth={2 * scale} />
      <Rect x="40" y="22" width="8" height="28" fill={color} />
      <Line x1="44" y1="50" x2="44" y2="60" stroke={color} strokeWidth={2 * scale} />
    </Svg>
  );
};

export default CandleIcon;
