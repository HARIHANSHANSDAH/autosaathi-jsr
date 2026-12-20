import { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AutoIcon,
  ChristmasBannerBackdrop,
  HollySprig,
  InputSnowflakeWatermark,
  OrnamentBauble,
  SantaHat,
  SearchButtonFestiveOverlay,
  SearchCardSnowOverlay,
  WinterWonderlandFooterScene,
} from '../components/christmas/ChristmasDecor';
import { useTheme } from '../components/ThemeContext';
import { findIndirectRoute, getFare, IndirectRoute, STOPS } from '../data/routes';

export default function HomeScreen() {
  const { theme, darkMode, christmasMode } = useTheme();
  const { width } = useWindowDimensions();

  const isMobile = width < 600;
  const isSmallPhone = width < 380;

  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [fromSuggestions, setFromSuggestions] = useState<string[]>([]);
  const [toSuggestions, setToSuggestions] = useState<string[]>([]);
  const [fareResult, setFareResult] = useState<number | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [indirectRoutes, setIndirectRoutes] = useState<IndirectRoute[]>([]);

  const getSuggestions = (input: string): string[] => {
    if (!input.trim()) return [];
    return STOPS.filter((stop) =>
      stop.toLowerCase().includes(input.toLowerCase())
    );
  };

  const handleFromChange = (val: string) => {
    setFrom(val);
    setFareResult(null);
    setNotFound(false);
    setFromSuggestions(getSuggestions(val));
  };

  const handleToChange = (val: string) => {
    setTo(val);
    setFareResult(null);
    setNotFound(false);
    setToSuggestions(getSuggestions(val));
  };

  const selectFrom = (stop: string) => {
    setFrom(stop);
    setFromSuggestions([]);
  };

  const selectTo = (stop: string) => {
    setTo(stop);
    setToSuggestions([]);
  };

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
    setFareResult(null);
    setNotFound(false);
  };

  const handleSearch = () => {
    setFareResult(null);
    setNotFound(false);
    setErrorMsg(null);
    setIndirectRoutes([]);

    if (!from.trim() || !to.trim()) {
      setErrorMsg('Please enter both From and To locations.');
      return;
    }

    if (from.trim().toLowerCase() === to.trim().toLowerCase()) {
      setErrorMsg('From and To cannot be the same stop!');
      return;
    }

    const fare = getFare(from.trim(), to.trim());
    if (fare !== null) {
      setFareResult(fare);
      return;
    }

    const indirect = findIndirectRoute(from.trim(), to.trim());
    if (indirect.length > 0) {
      setIndirectRoutes(indirect);
    } else {
      setNotFound(true);
    }
  };

  const headerBackground = christmasMode ? '#0E4B37' : theme.headerBg;
  const statusBarBg = christmasMode ? (darkMode ? '#082C21' : '#0E4B37') : theme.statusBar;
  const searchCardBg = christmasMode
    ? darkMode
      ? '#162230'
      : '#F5F9FD'
    : theme.cardBg;

  const horizontalPad = isSmallPhone ? 14 : 20;
  const heroFontSize = isSmallPhone ? 23 : isMobile ? 25 : 28;
  const heroLineHeight = isSmallPhone ? 30 : isMobile ? 33 : 36;

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.safe, { backgroundColor: statusBarBg }]}>
      <StatusBar backgroundColor={statusBarBg} barStyle="light-content" />
      <ScrollView
        style={[styles.scroll, { backgroundColor: theme.bg }]}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Top Banner: Header + Hero */}
        <View style={[styles.bannerWrapper, { backgroundColor: headerBackground }]}>
          {christmasMode && <ChristmasBannerBackdrop darkMode={darkMode} />}

          <View style={[styles.header, { paddingHorizontal: horizontalPad }]}>
            <View style={styles.logoRow}>
              <View style={styles.logoBoxWrapper}>
                <View style={styles.logoBox}>
                  {christmasMode ? (
                    <AutoIcon size={25} />
                  ) : (
                    <Text style={styles.logoEmoji}>🛺</Text>
                  )}
                </View>
                {christmasMode && (
                  <View style={styles.logoSantaHat} pointerEvents="none">
                    <SantaHat size={24} />
                  </View>
                )}
              </View>
              <View style={styles.logoTextWrap}>
                <View style={styles.logoTitleRow}>
                  <Text
                    style={[styles.logoName, isSmallPhone && { fontSize: 14 }]}
                    numberOfLines={1}
                  >
                    AutoSaathi JSR
                  </Text>
                  {christmasMode && (
                    <View style={styles.titleSantaHat} pointerEvents="none">
                      <SantaHat size={17} />
                    </View>
                  )}
                </View>
                <Text style={styles.logoSub} numberOfLines={1}>
                  Jamshedpur Auto Fare Guide
                </Text>
              </View>
            </View>

            <View style={styles.badge}>
              {christmasMode ? (
                <View style={styles.badgeOrnament}>
                  <OrnamentBauble size={22} showSnowCap={false} glow />
                </View>
              ) : (
                <Text style={styles.badgeDot}>🟡</Text>
              )}
              <Text style={styles.badgeText}>Live Fares</Text>
            </View>
          </View>

          <View style={[styles.hero, { paddingHorizontal: horizontalPad }]}>
            <Text
              style={[
                styles.heroTitle,
                { fontSize: heroFontSize, lineHeight: heroLineHeight },
                christmasMode && styles.heroSnowShadow,
              ]}
            >
              Know your <Text style={styles.heroYellow}>auto fare</Text>
            </Text>
            <Text
              style={[
                styles.heroTitle,
                { fontSize: heroFontSize, lineHeight: heroLineHeight },
                christmasMode && styles.heroSnowShadow,
              ]}
            >
              before you ride
            </Text>
            <Text style={[styles.heroSub, isSmallPhone && { fontSize: 12 }]}>
              Accurate fares for every route in Jamshedpur
            </Text>
          </View>
        </View>

        {/* Main Content + Search Box */}
        <View style={styles.mainContent}>
          <View
            style={[
              styles.searchBox,
              {
                backgroundColor: searchCardBg,
                marginHorizontal: isSmallPhone ? 12 : 16,
              },
              christmasMode && {
                borderWidth: 1,
                borderColor: darkMode ? '#2D4157' : '#D5E3F2',
              },
            ]}
          >
            {christmasMode && <SearchCardSnowOverlay darkMode={darkMode} />}

            <View style={[styles.searchRow, isMobile && styles.searchRowMobile]}>
              {/* FROM */}
              <View
                style={[
                  styles.searchField,
                  isMobile && styles.searchFieldMobile,
                  { zIndex: fromSuggestions.length > 0 ? 2000 : 20, elevation: fromSuggestions.length > 0 ? 2000 : 20 },
                ]}
              >
                <Text style={[styles.searchLabel, darkMode && { color: '#9AB0C6' }]}>
                  FROM
                </Text>
                <View
                  style={[
                    styles.inputWrap,
                    {
                      backgroundColor: theme.inputBg,
                      borderColor: christmasMode
                        ? darkMode
                          ? '#324860'
                          : '#CFDFF0'
                        : 'transparent',
                      borderWidth: christmasMode ? 1 : 0,
                    },
                  ]}
                >
                  {christmasMode && <InputSnowflakeWatermark />}
                  <TextInput
                    style={[styles.searchInput, { color: theme.inputColor }]}
                    placeholder="e.g. Tatanagar Station"
                    placeholderTextColor={theme.subText}
                    value={from}
                    onChangeText={handleFromChange}
                  />
                </View>
                {fromSuggestions.length > 0 && (
                  <ScrollView
                    nestedScrollEnabled
                    keyboardShouldPersistTaps="handled"
                    style={[
                      styles.suggestions,
                      { backgroundColor: theme.cardBg, borderColor: theme.border },
                    ]}
                  >
                    {fromSuggestions.map((stop) => (
                      <TouchableOpacity
                        key={stop}
                        style={[styles.suggestionItem, { borderBottomColor: theme.border }]}
                        onPress={() => selectFrom(stop)}
                      >
                        <Text style={styles.suggestionPin}>📍</Text>
                        <Text style={[styles.suggestionText, { color: theme.text }]}>
                          {stop}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                )}
              </View>

              {/* Swap button */}
              <View style={[styles.swapWrapper, isMobile && styles.swapWrapperMobile]}>
                <TouchableOpacity
                  style={[
                    styles.swapBtn,
                    christmasMode && {
                      backgroundColor: darkMode ? '#24384E' : '#E3EFF9',
                      borderWidth: 1.5,
                      borderColor: darkMode ? '#43607E' : '#FFFFFF',
                    },
                  ]}
                  onPress={handleSwap}
                  accessibilityLabel="Swap From and To"
                >
                  <Text
                    style={[
                      styles.swapArrow,
                      christmasMode && { color: darkMode ? '#E2F1FF' : '#2C4A6E' },
                    ]}
                  >
                    {isMobile ? '⇅' : '→'}
                  </Text>
                </TouchableOpacity>
                {christmasMode && (
                  <View style={styles.swapHolly} pointerEvents="none">
                    <HollySprig size={19} />
                  </View>
                )}
              </View>

              {/* TO */}
              <View
                style={[
                  styles.searchField,
                  isMobile && styles.searchFieldMobile,
                  { zIndex: toSuggestions.length > 0 ? 2000 : 10, elevation: toSuggestions.length > 0 ? 2000 : 10 },
                ]}
              >
                <Text style={[styles.searchLabel, darkMode && { color: '#9AB0C6' }]}>
                  TO
                </Text>
                <View
                  style={[
                    styles.inputWrap,
                    {
                      backgroundColor: theme.inputBg,
                      borderColor: christmasMode
                        ? darkMode
                          ? '#324860'
                          : '#CFDFF0'
                        : 'transparent',
                      borderWidth: christmasMode ? 1 : 0,
                    },
                  ]}
                >
                  {christmasMode && <InputSnowflakeWatermark />}
                  <TextInput
                    style={[styles.searchInput, { color: theme.inputColor }]}
                    placeholder="e.g. Sakchi"
                    placeholderTextColor={theme.subText}
                    value={to}
                    onChangeText={handleToChange}
                  />
                </View>
                {toSuggestions.length > 0 && (
                  <ScrollView
                    nestedScrollEnabled
                    keyboardShouldPersistTaps="handled"
                    style={[
                      styles.suggestions,
                      { backgroundColor: theme.cardBg, borderColor: theme.border },
                    ]}
                  >
                    {toSuggestions.map((stop) => (
                      <TouchableOpacity
                        key={stop}
                        style={[styles.suggestionItem, { borderBottomColor: theme.border }]}
                        onPress={() => selectTo(stop)}
                      >
                        <Text style={styles.suggestionPin}>📍</Text>
                        <Text style={[styles.suggestionText, { color: theme.text }]}>
                          {stop}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                )}
              </View>
            </View>

            {/* Search button */}
            <TouchableOpacity
              style={[
                styles.searchBtn,
                christmasMode && styles.searchBtnChristmas,
              ]}
              onPress={handleSearch}
              activeOpacity={0.85}
            >
              {christmasMode && <SearchButtonFestiveOverlay />}
              <View style={styles.searchBtnContent}>
                {christmasMode && <HollySprig size={22} />}
                <Text style={styles.searchBtnText}>Search Fare ↗</Text>
                {christmasMode && (
                  <View style={styles.btnSantaHat} pointerEvents="none">
                    <SantaHat size={20} />
                  </View>
                )}
              </View>
            </TouchableOpacity>

            {/* Error */}
            {errorMsg && (
              <View style={styles.fareNotFound}>
                <Text style={styles.fareNotFoundText}>{errorMsg}</Text>
              </View>
            )}

            {/* Direct Fare Result */}
            {fareResult !== null && (
              <View style={styles.fareResult}>
                <Text style={styles.fareAmount}>₹ {fareResult}</Text>
                <Text style={styles.fareLabel}>shared auto fare</Text>
              </View>
            )}

            {/* INDIRECT ROUTES */}
            {indirectRoutes.length > 0 && (
              <View style={styles.indirectContainer}>
                <View style={styles.indirectHeader}>
                  <Text style={styles.indirectIcon}>🔄</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.indirectTitle, { color: theme.text }]}>
                      No Direct Route
                    </Text>
                    <Text style={styles.indirectSub}>
                      Try these routes with {indirectRoutes[0]?.changes} change
                      {indirectRoutes[0]?.changes > 1 ? 's' : ''}
                    </Text>
                  </View>
                </View>

                {indirectRoutes.slice(0, 2).map((route, index) => (
                  <View
                    key={index}
                    style={[
                      styles.indirectCard,
                      { backgroundColor: theme.cardBg, borderColor: theme.border },
                    ]}
                  >
                    <View style={styles.indirectNum}>
                      <Text style={styles.indirectNumText}>{index + 1}</Text>
                    </View>

                    <View style={styles.indirectBody}>
                      <View style={styles.legRow}>
                        <View style={[styles.legDot, { backgroundColor: '#1B8C5E' }]} />
                        <View style={styles.legInfo}>
                          <Text style={[styles.legRoute, { color: theme.text }]}>
                            {route.leg1.from} → {route.leg1.to}
                          </Text>
                          <Text style={styles.legFare}>₹ {route.leg1.fare}</Text>
                        </View>
                      </View>

                      <View style={styles.changeRow}>
                        <View style={[styles.changeLine, { backgroundColor: theme.border }]} />
                        <View style={styles.changeBadge}>
                          <Text style={styles.changeText}>
                            🔄 Change at {route.via}
                          </Text>
                        </View>
                        <View style={[styles.changeLine, { backgroundColor: theme.border }]} />
                      </View>

                      <View style={styles.legRow}>
                        <View style={[styles.legDot, { backgroundColor: '#6B21A8' }]} />
                        <View style={styles.legInfo}>
                          <Text style={[styles.legRoute, { color: theme.text }]}>
                            {route.leg2.from} → {route.leg2.to}
                          </Text>
                          <Text style={styles.legFare}>₹ {route.leg2.fare}</Text>
                        </View>
                      </View>

                      {route.leg3 && route.via2 && (
                        <>
                          <View style={styles.changeRow}>
                            <View style={[styles.changeLine, { backgroundColor: theme.border }]} />
                            <View style={styles.changeBadge}>
                              <Text style={styles.changeText}>
                                🔄 Change at {route.via2}
                              </Text>
                            </View>
                            <View style={[styles.changeLine, { backgroundColor: theme.border }]} />
                          </View>

                          <View style={styles.legRow}>
                            <View style={[styles.legDot, { backgroundColor: '#B91C1C' }]} />
                            <View style={styles.legInfo}>
                              <Text style={[styles.legRoute, { color: theme.text }]}>
                                {route.leg3.from} → {route.leg3.to}
                              </Text>
                              <Text style={styles.legFare}>₹ {route.leg3.fare}</Text>
                            </View>
                          </View>
                        </>
                      )}

                      <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>
                          Total fare • {route.changes} change{route.changes > 1 ? 's' : ''}
                        </Text>
                        <Text style={styles.totalFare}>₹ {route.totalFare}</Text>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {/* Not found */}
            {notFound && (
              <View style={styles.fareNotFound}>
                <Text style={styles.fareNotFoundText}>
                  Sorry, no direct or indirect route found for this pair.
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Footer & Winter Wonderland Scene */}
        <View style={styles.bottomArea}>
          <View style={styles.footer}>
            <View style={styles.footerMadeRow}>
              <Text style={[styles.footerText, { color: theme.subText }]}>
                Made with ❤️
              </Text>
              {christmasMode && (
                <View style={styles.footerHolly}>
                  <HollySprig size={18} />
                </View>
              )}
            </View>
            <Text style={[styles.footerSub, darkMode && { color: '#7D92A8' }]}>
              Jamshedpur, Jharkhand
            </Text>
          </View>

          {christmasMode && <WinterWonderlandFooterScene darkMode={darkMode} />}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  bannerWrapper: {
    position: 'relative',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 18,
    paddingBottom: 12,
    gap: 8,
    zIndex: 2,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    minWidth: 0,
  },
  logoBoxWrapper: {
    position: 'relative',
    flexShrink: 0,
  },
  logoBox: {
    width: 38,
    height: 38,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoEmoji: {
    fontSize: 20,
  },
  logoSantaHat: {
    position: 'absolute',
    top: -12,
    right: -11,
    transform: [{ rotate: '14deg' }],
  },
  logoTextWrap: {
    flex: 1,
    minWidth: 0,
  },
  logoTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoName: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  titleSantaHat: {
    marginLeft: 2,
    marginTop: -10,
    transform: [{ rotate: '12deg' }],
  },
  logoSub: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 0.75,
    borderColor: 'rgba(255,255,255,0.28)',
    paddingLeft: 8,
    paddingRight: 11,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 5,
    flexShrink: 0,
  },
  badgeOrnament: {
    marginLeft: -12,
    marginVertical: -4,
  },
  badgeDot: {
    fontSize: 11,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  hero: {
    paddingTop: 4,
    paddingBottom: 28,
    zIndex: 2,
  },
  heroTitle: {
    color: '#fff',
    fontWeight: '700',
  },
  heroSnowShadow: {
    textShadowColor: 'rgba(255, 255, 255, 0.35)',
    textShadowOffset: { width: 0, height: -1 },
    textShadowRadius: 3,
  },
  heroYellow: {
    color: '#FFD166',
  },
  heroSub: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    marginTop: 8,
    lineHeight: 20,
  },
  mainContent: {
    zIndex: 10,
    width: '100%',
    alignItems: 'center',
  },
  searchBox: {
    marginTop: 18,
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
    borderRadius: 16,
    padding: 16,
    paddingTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 6,
    zIndex: 10,
    position: 'relative',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    marginBottom: 14,
    zIndex: 999,
    elevation: 999,
  },
  searchRowMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 8,
  },
  searchField: {
    flex: 1,
    position: 'relative',
  },
  searchFieldMobile: {
    flex: 0,
    width: '100%',
  },
  searchLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#7E8D9D',
    letterSpacing: 1,
    marginBottom: 5,
  },
  inputWrap: {
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  searchInput: {
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 14,
    fontWeight: '500',
    backgroundColor: 'transparent',
  },
  swapWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
    zIndex: 15,
  },
  swapWrapperMobile: {
    alignSelf: 'center',
    marginVertical: 2,
    marginBottom: 2,
  },
  swapBtn: {
    width: 38,
    height: 38,
    backgroundColor: '#E1F5EE',
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  swapArrow: {
    color: '#1B8C5E',
    fontSize: 16,
    fontWeight: '700',
  },
  swapHolly: {
    position: 'absolute',
    bottom: -9,
    zIndex: 4,
  },
  suggestions: {
    position: 'absolute',
    top: 68,
    left: 0,
    right: 0,
    maxHeight: 210,
    borderRadius: 10,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 9999,
    zIndex: 9999,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderBottomWidth: 0.5,
    gap: 8,
  },
  suggestionPin: {
    fontSize: 13,
  },
  suggestionText: {
    fontSize: 13,
    fontWeight: '500',
    flex: 1,
  },
  searchBtn: {
    backgroundColor: '#1B8C5E',
    borderRadius: 11,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    elevation: 2,
    position: 'relative',
  },
  searchBtnChristmas: {
    backgroundColor: '#9E131B',
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: '#7D0D13',
  },
  searchBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    zIndex: 2,
  },
  searchBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  btnSantaHat: {
    marginLeft: -2,
    marginTop: -12,
    transform: [{ rotate: '14deg' }],
  },
  fareResult: {
    marginTop: 12,
    backgroundColor: '#E1F5EE',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#b2deca',
  },
  fareAmount: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1B8C5E',
  },
  fareLabel: {
    fontSize: 12,
    color: '#4a9e7e',
    marginTop: 2,
  },
  fareNotFound: {
    marginTop: 12,
    backgroundColor: '#fff3f3',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#f5c0c0',
  },
  fareNotFoundText: {
    color: '#c0392b',
    fontSize: 13,
    textAlign: 'center',
  },
  indirectContainer: { marginTop: 12, gap: 10 },
  indirectHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4 },
  indirectIcon: { fontSize: 22 },
  indirectTitle: { fontSize: 14, fontWeight: '700' },
  indirectSub: { fontSize: 11, color: '#888', marginTop: 1 },
  indirectCard: {
    borderRadius: 12,
    borderWidth: 0.5,
    padding: 12,
    flexDirection: 'row',
    gap: 10,
    elevation: 2,
  },
  indirectNum: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1B8C5E',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  indirectNumText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  indirectBody: { flex: 1, gap: 6 },
  legRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legDot: { width: 10, height: 10, borderRadius: 5, flexShrink: 0 },
  legInfo: { flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  legRoute: { fontSize: 12, fontWeight: '500', flex: 1 },
  legFare: { fontSize: 12, fontWeight: '700', color: '#1B8C5E' },
  changeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginVertical: 2 },
  changeLine: { flex: 1, height: 0.5 },
  changeBadge: { backgroundColor: '#FEF3C7', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  changeText: { fontSize: 10, color: '#B45309', fontWeight: '600' },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#E1F5EE',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginTop: 4,
  },
  totalLabel: { fontSize: 12, color: '#085041', fontWeight: '500' },
  totalFare: { fontSize: 16, fontWeight: '700', color: '#1B8C5E' },
  bottomArea: {
    marginTop: 18,
    justifyContent: 'flex-end',
  },
  footer: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 4,
  },
  footerMadeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  footerText: {
    fontSize: 13,
    fontWeight: '500',
  },
  footerHolly: {
    marginTop: -2,
  },
  footerSub: {
    fontSize: 11,
    color: '#9BA8B6',
    marginTop: 3,
  },
});
