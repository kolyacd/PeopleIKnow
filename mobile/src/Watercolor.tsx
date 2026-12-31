import React from 'react';
import Svg, { Circle, Defs, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

// Original shapes evoke overlapping washes of pigment on paper.
export default function Watercolor() {
  return (
    <Svg width="100%" height={168} viewBox="0 0 340 168" accessibilityElementsHidden>
      <Defs>
        <LinearGradient id="sage" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#9CBCAB" stopOpacity=".16" />
          <Stop offset="0.58" stopColor="#8DB598" stopOpacity=".57" />
          <Stop offset="1" stopColor="#C4D5A7" stopOpacity=".23" />
        </LinearGradient>
        <LinearGradient id="rose" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#E8B1A0" stopOpacity=".24" />
          <Stop offset="1" stopColor="#D7A76A" stopOpacity=".46" />
        </LinearGradient>
      </Defs>
      <Path d="M16 131 C17 94 75 70 109 85 C145 54 207 58 243 81 C279 74 326 98 324 137 C294 160 218 155 168 152 C110 164 51 154 16 131Z" fill="url(#sage)" />
      <Path d="M33 110 C52 50 102 34 151 65 C193 20 260 31 284 78 C326 81 331 120 300 139 C228 148 143 155 73 140 Z" fill="url(#rose)" opacity=".48" />
      <Path d="M44 138 Q90 98 171 112 T298 139" stroke="#7C9D82" strokeOpacity=".45" strokeWidth="1.4" fill="none" />
      <G stroke="#6D836D" strokeWidth="1.4" strokeLinecap="round">
        <Path d="M58 144 Q76 118 72 95 M67 125 Q48 121 47 111 M72 110 Q86 101 93 108 M282 144 Q267 122 275 97 M272 122 Q294 110 296 115 M274 108 Q261 100 255 106" fill="none" />
      </G>
      <G>
        <Circle cx="118" cy="63" r="25" fill="#D7B69A" opacity=".78" />
        <Path d="M92 61 Q96 30 122 36 Q146 40 145 63 Q135 42 107 51Z" fill="#736C51" opacity=".82" />
        <Path d="M88 139 Q91 90 119 90 Q149 90 156 138Z" fill="#789B82" opacity=".83" />
        <Circle cx="172" cy="48" r="25" fill="#D9B49C" opacity=".88" />
        <Path d="M146 48 Q147 15 177 20 Q201 24 198 51 Q182 30 159 39 Z" fill="#4A6855" opacity=".79" />
        <Path d="M134 141 Q139 74 173 75 Q208 75 215 141Z" fill="#A3B4C1" opacity=".83" />
        <Circle cx="225" cy="65" r="25" fill="#E0B8A0" opacity=".80" />
        <Path d="M201 65 Q202 35 227 38 Q252 40 250 67 Q236 48 210 55Z" fill="#9F694F" opacity=".9" />
        <Path d="M198 141 Q199 89 225 91 Q251 91 263 140Z" fill="#D5A36E" opacity=".82" />
      </G>
      <Circle cx="74" cy="64" r="3" fill="#C9B480" opacity=".7" /><Circle cx="263" cy="43" r="2.5" fill="#8EAE9D" opacity=".7"/>
    </Svg>
  );
}
