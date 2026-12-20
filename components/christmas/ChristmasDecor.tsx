import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, LayoutChangeEvent, Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  Polygon,
  RadialGradient,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

/**
 * Reusable 6-point crisp vector snowflake.
 */
export function Snowflake({
  x,
  y,
  size = 14,
  opacity = 0.7,
  color = '#FFFFFF',
}: {
  x: number | string;
  y: number | string;
  size?: number;
  opacity?: number;
  color?: string;
}) {
  return (
    <G transform={`translate(${x}, ${y}) scale(${size / 24})`} opacity={opacity}>
      <Path
        d="M12 1V23M2.47 6.5L21.53 17.5M21.53 6.5L2.47 17.5M9.5 3.5L12 6L14.5 3.5M9.5 20.5L12 18L14.5 20.5M3.5 9.8L6.8 9L5.5 5.8M18.5 18.2L17.2 15L20.5 14.2M20.5 9.8L17.2 9L18.5 5.8M3.5 14.2L6.8 15L5.5 18.2"
        stroke={color}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </G>
  );
}

/**
 * 4-point twinkling star sparkle.
 */
function SparkleStar({
  cx,
  cy,
  r = 6,
  color = '#FFF7D6',
  opacity = 0.85,
}: {
  cx: number;
  cy: number;
  r?: number;
  color?: string;
  opacity?: number;
}) {
  const inner = r * 0.24;
  const d = `M ${cx} ${cy - r} Q ${cx + inner} ${cy - inner} ${cx + r} ${cy} Q ${cx + inner} ${cy + inner} ${cx} ${cy + r} Q ${cx - inner} ${cy + inner} ${cx - r} ${cy} Q ${cx - inner} ${cy - inner} ${cx} ${cy - r} Z`;
  return <Path d={d} fill={color} opacity={opacity} />;
}

/**
 * Crisp green & yellow Jamshedpur auto-rickshaw vector icon.
 */
export function AutoIcon({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Path
        d="M5.8 16.2L5.5 15.6C5.4 15 5.5 13.5 5.5 13.5H9.2C9.6 13.5 10.1 13.1 10.1 12.4L10.2 6.9L6.8 3.9L6.6 2.8C6.6 2.8 7.5 2 8.8 2.2C10.1 2.3 10.9 3.3 10.9 3.3L26.5 3.4C28 3.4 28.6 3.7 29.6 4.8C30.4 5.7 30.8 7.3 30.9 8.1C31 8.9 31.7 14.2 31.6 14.5C31.6 14.9 31.5 15.4 31.1 15.5L26 15.7L25.9 8.3C25.9 7.8 25.7 7.4 25.1 7.3L12.6 7.3L12.5 15.5L9.1 16.6L5.8 16.2Z"
        fill="#FFB803"
      />
      <Path
        d="M8.9 14.2L5.5 13.5C5.5 13.2 5.5 12.9 5.6 12.6C6 11 8.1 6.4 8.1 6.4L10.6 5.7L10.6 13.9L8.9 14.2Z"
        fill="#AFE3FB"
      />
      <Path
        d="M5.5 15.5H11.6L11.5 22.3H14.2C14.7 22.3 15.1 22 15.2 21.4V18.9C15.2 18.5 15.3 18.2 15.9 18.2H17.8V15.5H19.5V21.3C19.5 21.8 19.8 22.2 20.2 22.2H23.3L23.6 20.8C23.6 20.8 23.3 18.2 23.8 17.2C24.2 16.2 24.9 15.5 24.9 15.5L31.2 15.4V23L30.8 23.9H8.9L7.5 23L8.2 22.8C8.7 22.8 9 22.5 8.8 22.1C8.6 21.7 6.7 20.2 6 18.2C5.5 16.9 5.5 15.5 5.5 15.5Z"
        fill="#02AB46"
      />
      <Circle cx="5" cy="25.8" r="3.8" fill="#4E433D" />
      <Circle cx="5" cy="25.8" r="1.7" fill="#1C1D1E" />
      <Circle cx="26" cy="25.6" r="4.1" fill="#4E433D" />
      <Circle cx="26" cy="25.6" r="1.9" fill="#1C1D1E" />
      <Rect x="25.3" y="16.7" width="3.5" height="1.3" rx="0.4" fill="#FF8B00" />
    </Svg>
  );
}

/**
 * Cute tilted Santa Hat SVG.
 */
export function SantaHat({ size = 24, flip = false }: { size?: number; flip?: boolean }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 36 32"
      style={flip ? { transform: [{ scaleX: -1 }] } : undefined}
    >
      <Path
        d="M5 22C7 11 16 4 24 6C28 7 31 11 30 16C28 14 25 14 23 16L22 22Z"
        fill="#D61F26"
      />
      <Path
        d="M7 21C9 12 16 6 23 7C21 10 18 14 17 21Z"
        fill="#B0151B"
        opacity={0.35}
      />
      <Rect x="3" y="19.5" width="21" height="7" rx="3.5" fill="#FFFFFF" />
      <Ellipse cx="8" cy="23" rx="3.5" ry="3.2" fill="#FFFFFF" />
      <Ellipse cx="13.5" cy="22.5" rx="4" ry="3.5" fill="#FFFFFF" />
      <Ellipse cx="19" cy="23" rx="3.5" ry="3.2" fill="#FFFFFF" />
      <Path d="M4 24.5C9 26.2 18 26.2 23 24.5" stroke="#DDE8F3" strokeWidth={1.2} fill="none" />
      <Circle cx="30.5" cy="17.5" r="4.2" fill="#FFFFFF" />
      <Circle cx="30" cy="16.5" r="2.2" fill="#F5F9FD" />
    </Svg>
  );
}

/**
 * Holly leaves and glossy red berries sprig.
 */
export function HollySprig({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size * 0.78} viewBox="0 0 36 28">
      <Path
        d="M17 15C13 10 8 9 3 12C5 15 4 19 2 22C8 23 13 21 17 15Z"
        fill="#1E6B3A"
      />
      <Path d="M16 15L5 17" stroke="#5CB874" strokeWidth={1} strokeLinecap="round" />
      <Path
        d="M19 15C23 9 28 8 33 11C31 14 32 18 34 21C28 22 23 20 19 15Z"
        fill="#278246"
      />
      <Path d="M20 15L31 16" stroke="#6BD185" strokeWidth={1} strokeLinecap="round" />
      <Path
        d="M18 16C15 20 15 24 18 27C21 24 21 20 18 16Z"
        fill="#195930"
      />
      <Circle cx="15.5" cy="13.5" r="3.4" fill="#D91E2A" />
      <Circle cx="20.5" cy="13.5" r="3.4" fill="#C41722" />
      <Circle cx="18" cy="17.2" r="3.6" fill="#E62431" />
      <Circle cx="14.5" cy="12.3" r="1" fill="#FF9AA2" />
      <Circle cx="19.5" cy="12.3" r="1" fill="#FF9AA2" />
      <Circle cx="17" cy="15.9" r="1.1" fill="#FF9AA2" />
    </Svg>
  );
}

/**
 * Glossy Christmas Ornament Bauble (for Live Fares pill & SOS Tab Button).
 */
export function OrnamentBauble({
  size = 56,
  label,
  showSnowCap = true,
  glow = false,
}: {
  size?: number;
  label?: string;
  showSnowCap?: boolean;
  glow?: boolean;
}) {
  return (
    <Svg width={size} height={size * 1.15} viewBox="0 0 64 74">
      <Defs>
        <RadialGradient id="baubleGrad" cx="35%" cy="32%" r="68%">
          <Stop offset="0%" stopColor="#FF6B6B" />
          <Stop offset="35%" stopColor="#E01F2D" />
          <Stop offset="85%" stopColor="#990F19" />
          <Stop offset="100%" stopColor="#6D0810" />
        </RadialGradient>
        <RadialGradient id="baubleGlow" cx="50%" cy="55%" r="50%">
          <Stop offset="0%" stopColor="#FFD166" stopOpacity="0.8" />
          <Stop offset="100%" stopColor="#FFD166" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {glow && <Circle cx="32" cy="42" r="30" fill="url(#baubleGlow)" />}

      <Circle
        cx="32"
        cy="7.5"
        r="4.5"
        stroke="#F6C453"
        strokeWidth="2.4"
        fill="none"
      />
      <Rect x="25" y="10.5" width="14" height="7" rx="2.5" fill="#E6AD38" />
      <Rect x="26.5" y="11.5" width="4" height="5" rx="1" fill="#FFE082" opacity={0.7} />

      <Circle cx="32" cy="43" r="26" fill="url(#baubleGrad)" />

      <Ellipse
        cx="22.5"
        cy="33"
        rx="6.5"
        ry="10"
        transform="rotate(-24 22.5 33)"
        fill="#FFFFFF"
        opacity={0.28}
      />

      {showSnowCap && (
        <G>
          <Path
            d="M11 30C14 21 22 17 32 17C42 17 50 21 53 30C50 32.5 47 29.5 44 31.5C40.5 33.8 36.5 30 32 32C27.5 30 23.5 33.8 20 31.5C17 29.5 14 32.5 11 30Z"
            fill="#FFFFFF"
          />
          <Path
            d="M12.5 29.5C17 31.5 21 29.5 25 31C30 32.5 35 32.5 40 30.8C44 29.5 48 31.5 51.5 29.5"
            stroke="#D6E6F5"
            strokeWidth={1.3}
            fill="none"
          />
        </G>
      )}

      {label ? (
        <SvgText
          x="32"
          y="50"
          fill="#FFFFFF"
          fontSize="16"
          fontWeight="800"
          textAnchor="middle"
        >
          {label}
        </SvgText>
      ) : null}
    </Svg>
  );
}

/**
 * Seamless infinite-loop falling snow layer using two stacked tiles.
 */
function SnowTile({ vw, height, variant }: { vw: number; height: number; variant: 1 | 2 }) {
  if (variant === 1) {
    return (
      <Svg width="100%" height={height} viewBox={`0 0 ${vw} ${height}`}>
        <Circle cx={vw * 0.08} cy={height * 0.1} r="2.1" fill="#FFF" opacity={0.8} />
        <Circle cx={vw * 0.22} cy={height * 0.26} r="1.6" fill="#FFF" opacity={0.7} />
        <Circle cx={vw * 0.41} cy={height * 0.14} r="2.2" fill="#FFF" opacity={0.85} />
        <Circle cx={vw * 0.59} cy={height * 0.32} r="1.7" fill="#FFF" opacity={0.7} />
        <Circle cx={vw * 0.77} cy={height * 0.16} r="2.1" fill="#FFF" opacity={0.8} />
        <Circle cx={vw * 0.92} cy={height * 0.38} r="1.8" fill="#FFF" opacity={0.65} />
        <Circle cx={vw * 0.14} cy={height * 0.68} r="1.8" fill="#FFF" opacity={0.75} />
        <Circle cx={vw * 0.66} cy={height * 0.82} r="2" fill="#FFF" opacity={0.7} />
        <Snowflake x={vw * 0.17} y={height * 0.45} size={12} opacity={0.6} />
        <Snowflake x={vw * 0.52} y={height * 0.54} size={14} opacity={0.55} />
        <Snowflake x={vw * 0.85} y={height * 0.58} size={12} opacity={0.6} />
        <Snowflake x={vw * 0.33} y={height * 0.84} size={11} opacity={0.5} />
      </Svg>
    );
  }
  return (
    <Svg width="100%" height={height} viewBox={`0 0 ${vw} ${height}`}>
      <Circle cx={vw * 0.13} cy={height * 0.2} r="1.5" fill="#FFF" opacity={0.6} />
      <Circle cx={vw * 0.31} cy={height * 0.42} r="2" fill="#FFF" opacity={0.65} />
      <Circle cx={vw * 0.48} cy={height * 0.75} r="1.6" fill="#FFF" opacity={0.6} />
      <Circle cx={vw * 0.7} cy={height * 0.24} r="1.7" fill="#FFF" opacity={0.65} />
      <Circle cx={vw * 0.88} cy={height * 0.12} r="2.2" fill="#FFF" opacity={0.75} />
      <Circle cx={vw * 0.81} cy={height * 0.78} r="1.5" fill="#FFF" opacity={0.6} />
      <Snowflake x={vw * 0.37} y={height * 0.16} size={10} opacity={0.5} />
      <Snowflake x={vw * 0.72} y={height * 0.46} size={14} opacity={0.5} />
      <Snowflake x={vw * 0.1} y={height * 0.78} size={11} opacity={0.45} />
    </Svg>
  );
}

/**
 * Animated falling snow overlay that loops seamlessly and infinitely.
 */
export function FallingSnowLayer({ width, height = 240 }: { width: number; height?: number }) {
  const anim1 = useRef(new Animated.Value(0)).current;
  const anim2 = useRef(new Animated.Value(0)).current;
  const vw = Math.max(width, 320);
  const tileHeight = Math.max(height, 220);

  useEffect(() => {
    const nativeDriver = Platform.OS !== 'web';
    anim1.setValue(0);
    anim2.setValue(0);

    const loop1 = Animated.loop(
      Animated.timing(anim1, {
        toValue: 1,
        duration: 7000,
        easing: Easing.linear,
        useNativeDriver: nativeDriver,
        isInteraction: false,
      }),
      { iterations: -1, resetBeforeIteration: true }
    );
    const loop2 = Animated.loop(
      Animated.timing(anim2, {
        toValue: 1,
        duration: 10500,
        easing: Easing.linear,
        useNativeDriver: nativeDriver,
        isInteraction: false,
      }),
      { iterations: -1, resetBeforeIteration: true }
    );

    loop1.start();
    loop2.start();
    return () => {
      loop1.stop();
      loop2.stop();
    };
  }, [anim1, anim2]);

  const translateY1 = anim1.interpolate({ inputRange: [0, 1], outputRange: [0, tileHeight] });
  const translateY2 = anim2.interpolate({ inputRange: [0, 1], outputRange: [0, tileHeight] });

  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]} pointerEvents="none">
      {/* Fast foreground snow stream (2 seamless tiles) */}
      <Animated.View
        style={{
          position: 'absolute',
          top: -tileHeight,
          left: 0,
          right: 0,
          height: tileHeight * 2,
          transform: [{ translateY: translateY1 }],
        }}
      >
        <SnowTile vw={vw} height={tileHeight} variant={1} />
        <SnowTile vw={vw} height={tileHeight} variant={1} />
      </Animated.View>

      {/* Slower background snow stream (2 seamless tiles) */}
      <Animated.View
        style={{
          position: 'absolute',
          top: -tileHeight,
          left: 0,
          right: 0,
          height: tileHeight * 2,
          transform: [{ translateY: translateY2 }],
        }}
      >
        <SnowTile vw={vw} height={tileHeight} variant={2} />
        <SnowTile vw={vw} height={tileHeight} variant={2} />
      </Animated.View>
    </View>
  );
}

/**
 * Full-bleed Christmas Emerald-to-Crimson Backdrop with Snowflakes, Stars, and Top Icicle Garland.
 * Uses viewport-aware viewBox coordinates so stars, snowflakes, and icicles stay crisp and 1:1 on phones and desktops.
 */
export function ChristmasBannerBackdrop({ darkMode }: { darkMode: boolean }) {
  const { width } = useWindowDimensions();
  const vw = Math.max(width, 320);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Smooth gradient background */}
      <Svg
        style={StyleSheet.absoluteFill}
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <Defs>
          <LinearGradient id="xmasHeroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={darkMode ? '#082C21' : '#0E4B37'} />
            <Stop offset="45%" stopColor={darkMode ? '#0D3F2E' : '#155C40'} />
            <Stop offset="78%" stopColor={darkMode ? '#4A1015' : '#6A141A'} />
            <Stop offset="100%" stopColor={darkMode ? '#3A0B10' : '#7E131B'} />
          </LinearGradient>
          <LinearGradient id="xmasBottomCrimson" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#7A1219" stopOpacity="0" />
            <Stop offset="100%" stopColor="#660C12" stopOpacity="0.88" />
          </LinearGradient>
        </Defs>

        <Rect x="0" y="0" width="100" height="100" fill="url(#xmasHeroGrad)" />
        <Rect x="0" y="52" width="100" height="48" fill="url(#xmasBottomCrimson)" />
      </Svg>

      {/* Proportional 1:1 vector snowflakes, stars & top icicles */}
      <Svg
        style={StyleSheet.absoluteFill}
        width="100%"
        height="100%"
        viewBox={`0 0 ${vw} 230`}
        preserveAspectRatio="xMidYMin slice"
      >
        <Circle cx={vw * 0.15} cy="72" r="1.8" fill="#FFF" opacity={0.65} />
        <Circle cx={vw * 0.28} cy="38" r="2.1" fill="#FFF" opacity={0.7} />
        <Circle cx={vw * 0.43} cy="92" r="1.5" fill="#FFE082" opacity={0.7} />
        <Circle cx={vw * 0.56} cy="45" r="2" fill="#FFF" opacity={0.65} />
        <Circle cx={vw * 0.72} cy="78" r="2.2" fill="#FFE082" opacity={0.75} />
        <Circle cx={vw * 0.85} cy="48" r="1.8" fill="#FFF" opacity={0.7} />
        <Circle cx={vw * 0.94} cy="96" r="2.1" fill="#FFF" opacity={0.6} />

        <SparkleStar cx={vw * 0.2} cy={120} r={7} opacity={0.85} />
        <SparkleStar cx={vw * 0.38} cy={62} r={5.5} opacity={0.75} />
        <SparkleStar cx={vw * 0.55} cy={108} r={6.5} opacity={0.8} />
        <SparkleStar cx={vw * 0.7} cy={138} r={8} opacity={0.85} />
        <SparkleStar cx={vw * 0.82} cy={95} r={5.5} opacity={0.75} />
        <SparkleStar cx={vw * 0.91} cy={145} r={7} opacity={0.8} />

        <Snowflake x={vw * 0.34} y={96} size={18} opacity={0.45} />
        <Snowflake x={vw * 0.48} y={142} size={15} opacity={0.4} />
        <Snowflake x={vw * 0.62} y={76} size={17} opacity={0.45} />
        <Snowflake x={vw * 0.76} y={156} size={18} opacity={0.5} />
        <Snowflake x={vw * 0.9} y={175} size={22} opacity={0.45} />
        <Snowflake x={vw * 0.08} y={165} size={16} opacity={0.4} />
        <Snowflake x={vw * 0.23} y={180} size={14} opacity={0.4} />

        {/* Responsive top snow & icicle border */}
        <Path
          d={`M0 0 H${vw} V9 C${vw * 0.92} 20 ${vw * 0.84} 8 ${vw * 0.75} 15 C${vw * 0.66} 21 ${vw * 0.58} 8 ${vw * 0.5} 14 C${vw * 0.41} 20 ${vw * 0.32} 8 ${vw * 0.24} 15 C${vw * 0.16} 21 ${vw * 0.08} 9 0 12 Z`}
          fill="#EBF3FA"
          opacity={0.78}
        />
        <Polygon points={`${vw * 0.06},12 ${vw * 0.06 + 6},12 ${vw * 0.06 + 3},28`} fill="#DCE9F6" opacity={0.8} />
        <Polygon points={`${vw * 0.24},14 ${vw * 0.24 + 5},14 ${vw * 0.24 + 2.5},26`} fill="#DCE9F6" opacity={0.75} />
        <Polygon points={`${vw * 0.49},13 ${vw * 0.49 + 6},13 ${vw * 0.49 + 3},27`} fill="#DCE9F6" opacity={0.7} />
        <Polygon points={`${vw * 0.74},14 ${vw * 0.74 + 6},14 ${vw * 0.74 + 3},29`} fill="#DCE9F6" opacity={0.75} />
        <Polygon points={`${vw * 0.92},12 ${vw * 0.92 + 6},12 ${vw * 0.92 + 3},28`} fill="#DCE9F6" opacity={0.85} />
      </Svg>

      <FallingSnowLayer width={vw} />
    </View>
  );
}

/**
 * Top snow cap and hanging bottom icicles around the search card.
 */
export function SearchCardSnowOverlay({ darkMode }: { darkMode: boolean }) {
  const { width } = useWindowDimensions();
  const cw = Math.min(Math.max(width - 32, 280), 960);
  const snowColor = darkMode ? '#DCE8F5' : '#FFFFFF';
  const snowShadow = darkMode ? '#8DA7C4' : '#D5E5F5';

  return (
    <>
      <View style={decorStyles.topSnowCap} pointerEvents="none">
        <Svg width="100%" height="20" viewBox={`0 0 ${cw} 20`} preserveAspectRatio="none">
          <Path
            d={`M10 15 C${cw * 0.08} 3 ${cw * 0.16} 2 ${cw * 0.25} 8 C${cw * 0.34} 13 ${cw * 0.42} 3 ${cw * 0.51} 8 C${cw * 0.6} 12 ${cw * 0.69} 2 ${cw * 0.78} 8 C${cw * 0.87} 13 ${cw * 0.94} 5 ${cw - 10} 15 L${cw - 10} 20 L10 20 Z`}
            fill={snowColor}
          />
          <Path
            d={`M14 16 C${cw * 0.18} 12 ${cw * 0.34} 15 ${cw * 0.5} 13.5 C${cw * 0.66} 12 ${cw * 0.82} 15.5 ${cw - 14} 16`}
            stroke={snowShadow}
            strokeWidth={1.8}
            fill="none"
          />
        </Svg>
      </View>

      <View style={decorStyles.bottomIcicles} pointerEvents="none">
        <Svg width="100%" height="24" viewBox={`0 0 ${cw} 24`} preserveAspectRatio="none">
          <Polygon points="14,0 22,0 18,20" fill={snowColor} opacity={0.92} />
          <Polygon points="26,0 32,0 29,12" fill={snowShadow} opacity={0.85} />
          <Polygon points="48,0 56,0 52,22" fill={snowColor} opacity={0.95} />
          <Polygon points={`${cw * 0.25},0 ${cw * 0.25 + 6},0 ${cw * 0.25 + 3},10`} fill={snowShadow} opacity={0.7} />
          <Polygon points={`${cw * 0.74},0 ${cw * 0.74 + 6},0 ${cw * 0.74 + 3},11`} fill={snowShadow} opacity={0.7} />
          <Polygon points={`${cw - 56},0 ${cw - 48},0 ${cw - 52},22`} fill={snowColor} opacity={0.95} />
          <Polygon points={`${cw - 36},0 ${cw - 30},0 ${cw - 33},13`} fill={snowShadow} opacity={0.85} />
          <Polygon points={`${cw - 22},0 ${cw - 14},0 ${cw - 18},20`} fill={snowColor} opacity={0.92} />
        </Svg>
      </View>
    </>
  );
}

/**
 * Faint icy snowflake watermark inside FROM/TO text inputs.
 */
export function InputSnowflakeWatermark() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox="0 0 260 44" preserveAspectRatio="xMidYMid slice">
        <Snowflake x={18} y={8} size={14} opacity={0.32} color="#FFFFFF" />
        <Snowflake x={118} y={14} size={16} opacity={0.28} color="#FFFFFF" />
        <Snowflake x={212} y={6} size={13} opacity={0.35} color="#FFFFFF" />
        <Circle cx="72" cy="14" r="1.6" fill="#FFFFFF" opacity={0.4} />
        <Circle cx="168" cy="30" r="1.4" fill="#FFFFFF" opacity={0.38} />
      </Svg>
    </View>
  );
}

/**
 * Snow corners, icicles, and stardust trail inside the festive Crimson Search Button.
 * Adapts smoothly to mobile and desktop widths.
 */
export function SearchButtonFestiveOverlay() {
  const { width } = useWindowDimensions();
  const bw = Math.min(Math.max(width - 64, 240), 928);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox={`0 0 ${bw} 48`} preserveAspectRatio="none">
        {/* Left & right snow caps on button top */}
        <Path
          d={`M0 0 H${Math.min(bw * 0.24, 150)} C${Math.min(bw * 0.19, 120)} 11 ${Math.min(bw * 0.12, 80)} 7 ${Math.min(bw * 0.08, 55)} 12 C34 15 18 9 8 13 L0 9 Z`}
          fill="#FFFFFF"
          opacity={0.95}
        />
        <Polygon points="22,10 27,10 24.5,21" fill="#FFFFFF" opacity={0.85} />

        <Path
          d={`M${bw - Math.min(bw * 0.24, 150)} 0 H${bw} V10 C${bw - 12} 13 ${bw - 28} 8 ${bw - 46} 12 C${bw - 72} 15 ${bw - 98} 8 ${bw - Math.min(bw * 0.24, 150)} 0 Z`}
          fill="#FFFFFF"
          opacity={0.95}
        />
        <Polygon points={`${bw - 32},10 ${bw - 27},10 ${bw - 29.5},20`} fill="#FFFFFF" opacity={0.85} />

        {/* Sweeping white & gold stardust trail to the right */}
        <Circle cx={bw * 0.62} cy="24" r="1.5" fill="#FFF" opacity={0.8} />
        <Circle cx={bw * 0.67} cy="28" r="1.2" fill="#FFE082" opacity={0.8} />
        <Circle cx={bw * 0.72} cy="21" r="1.7" fill="#FFF" opacity={0.85} />
        <Circle cx={bw * 0.77} cy="29" r="1.3" fill="#FFF" opacity={0.7} />
        <Circle cx={bw * 0.82} cy="25" r="1.5" fill="#FFE082" opacity={0.85} />
        <Circle cx={bw * 0.87} cy="19" r="1.6" fill="#FFF" opacity={0.75} />
        <Circle cx={bw * 0.91} cy="27" r="1.2" fill="#FFF" opacity={0.65} />
        <SparkleStar cx={bw * 0.74} cy={17} r={4} color="#FFF" opacity={0.85} />
        <SparkleStar cx={bw * 0.85} cy={15} r={4.5} color="#FFE082" opacity={0.8} />
      </Svg>
    </View>
  );
}

/**
 * Decorated Christmas Tree helper for the winter village backdrop.
 */
function DecoratedTree({
  x,
  y,
  scale = 1,
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <G transform={`translate(${x}, ${y}) scale(${scale})`}>
      <Ellipse cx="0" cy="108" rx="34" ry="7" fill="#C4D4E4" opacity={0.65} />
      <Rect x="-6" y="92" width="12" height="16" rx="2" fill="#5D3A1A" />
      <Polygon points="0,34 -36,94 36,94" fill="#175232" />
      <Polygon points="0,20 -30,70 30,70" fill="#1D663E" />
      <Polygon points="0,8 -22,46 22,46" fill="#237A4B" />
      <Path
        d="M-16 42 Q-8 46 0 42 Q8 46 16 42"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        opacity={0.75}
      />
      <Path
        d="M-24 67 Q-12 72 0 67 Q12 72 24 67"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        opacity={0.7}
      />
      <Path d="M-14 38 Q0 46 15 37" stroke="#FFD166" strokeWidth="1.8" fill="none" opacity={0.85} />
      <Path d="M-22 60 Q0 70 23 58" stroke="#FFD166" strokeWidth="1.8" fill="none" opacity={0.85} />
      <Path d="M-28 82 Q0 92 29 80" stroke="#FFD166" strokeWidth="1.8" fill="none" opacity={0.85} />
      <Circle cx="-8" cy="34" r="3" fill="#E63946" />
      <Circle cx="9" cy="40" r="2.8" fill="#FFD166" />
      <Circle cx="-14" cy="56" r="3.2" fill="#4EA8DE" />
      <Circle cx="4" cy="59" r="3" fill="#E63946" />
      <Circle cx="16" cy="64" r="2.8" fill="#FFD166" />
      <Circle cx="-18" cy="80" r="3.4" fill="#FFD166" />
      <Circle cx="-2" cy="82" r="3.2" fill="#E63946" />
      <Circle cx="16" cy="79" r="3.2" fill="#4EA8DE" />
      <Polygon
        points="0,-4 2.5,3 10,3 4,7.5 6,14 0,10 -6,14 -4,7.5 -10,3 -2.5,3"
        fill="#FFD166"
      />
    </G>
  );
}

/**
 * Cozy snow-roofed village cottage with warm glowing windows.
 */
function SnowyCottage({
  x,
  y,
  scale = 1,
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <G transform={`translate(${x}, ${y}) scale(${scale})`}>
      <Rect x="4" y="18" width="36" height="24" rx="2" fill="#B2C4D6" />
      <Polygon points="0,20 22,2 44,20" fill="#6F869E" />
      <Path d="M-1 19 L22 1 L45 19" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Rect x="10" y="25" width="7" height="7" rx="1" fill="#FFD166" />
      <Rect x="26" y="25" width="7" height="7" rx="1" fill="#FFD166" />
      <Rect x="19" y="28" width="6" height="14" rx="1" fill="#7D5A44" />
    </G>
  );
}

/**
 * Winter Wonderland Scene anchored at the bottom of the Home screen.
 * Spans 100% of the container width edge-to-edge on phone, tablet, and desktop.
 */
export function WinterWonderlandFooterScene({ darkMode }: { darkMode: boolean }) {
  const { width } = useWindowDimensions();
  const [measuredWidth, setMeasuredWidth] = useState<number>(0);
  const vw = Math.max(measuredWidth || width, 320);
  const isCompact = vw < 600;
  const sceneHeight = isCompact ? 130 : 165;
  const treeScale = isCompact ? 0.75 : 1;

  const handleLayout = (e: LayoutChangeEvent) => {
    const nextW = e.nativeEvent.layout.width;
    if (nextW > 0 && Math.abs(nextW - measuredWidth) > 1) {
      setMeasuredWidth(nextW);
    }
  };

  const farHill = darkMode ? '#162436' : '#DCE7F3';
  const midHill = darkMode ? '#1C2D42' : '#E7F0F9';
  const nearHill = darkMode ? '#22364E' : '#F4F8FC';
  const distantTree = darkMode ? '#1C3046' : '#C8D8E8';

  const pineXs = isCompact
    ? [0.06, 0.14, 0.24, 0.34, 0.66, 0.76, 0.86, 0.94]
    : [0.07, 0.11, 0.15, 0.19, 0.25, 0.29, 0.57, 0.61, 0.65, 0.76, 0.8, 0.84, 0.95];

  const sh = sceneHeight;

  return (
    <View style={decorStyles.winterSceneWrapper} onLayout={handleLayout} pointerEvents="none">
      {/* Full-width 100% distant misty hills & snowdrifts */}
      <Svg
        width="100%"
        height={sh}
        viewBox={`0 0 ${vw} ${sh}`}
        preserveAspectRatio="none"
      >
        {/* Distant misty hills - 100% width */}
        <Path
          d={`M0 ${sh * 0.64} Q${vw * 0.16} ${sh * 0.4} ${vw * 0.33} ${sh * 0.61} T${vw * 0.66} ${sh * 0.58} T${vw} ${sh * 0.53} L${vw} ${sh} L0 ${sh} Z`}
          fill={farHill}
        />

        {/* Silhouetted pine forest */}
        {pineXs.map((ratio, idx) => {
          const tx = vw * ratio;
          const topY = sh * 0.4 + (idx % 3) * (sh * 0.045);
          const baseY = sh * 0.69;
          return (
            <Polygon
              key={ratio}
              points={`${tx},${topY} ${tx - 12},${baseY} ${tx + 12},${baseY}`}
              fill={distantTree}
              opacity={0.75}
            />
          );
        })}

        {/* Cozy village cottages */}
        <SnowyCottage x={vw * (isCompact ? 0.22 : 0.19)} y={sh * 0.49} scale={isCompact ? 0.66 : 0.9} />
        {!isCompact && <SnowyCottage x={vw * 0.23} y={sh * 0.53} scale={0.72} />}
        <SnowyCottage x={vw * (isCompact ? 0.68 : 0.8)} y={sh * 0.49} scale={isCompact ? 0.66 : 0.85} />
        {!isCompact && <SnowyCottage x={vw * 0.85} y={sh * 0.51} scale={0.72} />}

        {/* Mid snow ridge - 100% width */}
        <Path
          d={`M0 ${sh * 0.69} Q${vw * 0.2} ${sh * 0.53} ${vw * 0.42} ${sh * 0.72} T${vw * 0.82} ${sh * 0.66} T${vw} ${sh * 0.71} L${vw} ${sh} L0 ${sh} Z`}
          fill={midHill}
        />

        {/* Foreground snowy ground - 100% width */}
        <Path
          d={`M0 ${sh * 0.81} Q${vw * 0.25} ${sh * 0.7} ${vw * 0.5} ${sh * 0.82} T${vw} ${sh * 0.78} L${vw} ${sh} L0 ${sh} Z`}
          fill={nearHill}
        />

        {/* Decorated foreground Christmas Trees framed cleanly on both phones & desktops */}
        {!isCompact && <DecoratedTree x={36} y={sh - 86} scale={0.68} />}
        <DecoratedTree x={isCompact ? 34 : 112} y={sh - 114 * treeScale} scale={treeScale} />
        <DecoratedTree x={isCompact ? vw - 66 : vw - 118} y={sh - 100 * treeScale} scale={treeScale * 0.82} />
        <DecoratedTree x={isCompact ? vw - 28 : vw - 46} y={sh - 120 * treeScale} scale={treeScale * 1.05} />
      </Svg>
    </View>
  );
}

/**
 * Festive Tab Bar Icons (Snowy Home, Routes Map, Frosty Gear).
 */
export function FestiveTabIcon({ name, focused }: { name: 'index' | 'routes' | 'settings'; focused: boolean }) {
  if (name === 'index') {
    return (
      <Svg width={24} height={24} viewBox="0 0 28 28">
        <Rect x="6" y="12" width="16" height="12" rx="2" fill="#F2D7B6" />
        <Polygon points="3,13 14,3 25,13" fill="#B83B3B" />
        <Path d="M3 13 L14 3 L25 13" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <Rect x="12" y="17" width="4" height="7" rx="1" fill="#7D4E2D" />
        <Rect x="7.8" y="15" width="3" height="3" rx="0.5" fill={focused ? '#FFD166' : '#9EC5E8'} />
        <Rect x="17.2" y="15" width="3" height="3" rx="0.5" fill={focused ? '#FFD166' : '#9EC5E8'} />
      </Svg>
    );
  }
  if (name === 'routes') {
    return (
      <Svg width={24} height={24} viewBox="0 0 28 28">
        <Polygon points="3,6 10,4 10,22 3,24" fill="#7FB5E8" />
        <Polygon points="10,4 18,7 18,24 10,22" fill="#A6D0F5" />
        <Polygon points="18,7 25,5 25,22 18,24" fill="#6AA5DE" />
        <Path d="M6 16 Q12 10 16 14 T22 11" stroke="#1B8C5E" strokeWidth="2" strokeLinecap="round" fill="none" />
        <Circle cx="22" cy="11" r="2.2" fill="#E02424" />
      </Svg>
    );
  }
  return (
    <Svg width={24} height={24} viewBox="0 0 28 28">
      <Path
        d="M14 4 L16 7 L19.5 6 L20.5 9.5 L24 11 L22.5 14 L24 17 L20.5 18.5 L19.5 22 L16 21 L14 24 L12 21 L8.5 22 L7.5 18.5 L4 17 L5.5 14 L4 11 L7.5 9.5 L8.5 6 L12 7 Z"
        fill={focused ? '#8E99B8' : '#B8C0D6'}
      />
      <Circle cx="14" cy="14" r="4" fill="#FFFFFF" />
      <Circle cx="14" cy="14" r="2" fill={focused ? '#1B8C5E' : '#9AA4BE'} />
    </Svg>
  );
}

const decorStyles = StyleSheet.create({
  topSnowCap: {
    position: 'absolute',
    top: -11,
    left: 0,
    right: 0,
    height: 20,
    zIndex: 5,
  },
  bottomIcicles: {
    position: 'absolute',
    bottom: -20,
    left: 0,
    right: 0,
    height: 24,
    zIndex: 5,
  },
  winterSceneWrapper: {
    width: '100%',
    marginTop: 8,
    justifyContent: 'flex-end',
  },
});
