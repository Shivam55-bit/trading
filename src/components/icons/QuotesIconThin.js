import React from 'react';
import Svg, { Path } from 'react-native-svg';

const QuotesIconThin = ({ size = 24, color = '#000' }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Up arrow */}
      <Path
        d="M8 16 L8 8 M5 11 L8 8 L11 11"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Down arrow */}
      <Path
        d="M16 8 L16 16 M13 13 L16 16 L19 13"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default QuotesIconThin;
