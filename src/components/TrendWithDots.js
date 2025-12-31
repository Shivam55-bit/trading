import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

const TradeIcon = ({ size = 24, color = '#9BA1A6', strokeWidth = 2 }) => {
  const circleRadius = strokeWidth * 1.2;
  
  return (
    <Svg 
      width={size} 
      height={size} 
      viewBox="0 0 22 22"
    >
      <Path
        d="M3 16 L8 8 L13 16 L18 10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Circle cx="3" cy="16" r={circleRadius} fill={color} />
     
      <Circle cx="18" cy="10" r={circleRadius} fill={color} />
      
    </Svg>
  );
};

export default TradeIcon;
