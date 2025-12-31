/**
 * Home Screen - TradingView Style
 * Dark theme with exact layout
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  StatusBar,
  TouchableOpacity,
  Modal,
  Animated,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  Image,
} from 'react-native';
import { WebView } from 'react-native-webview';
import Icon from 'react-native-vector-icons/Ionicons';
import { authAPI } from '../services/authApi';
import { useTheme } from '../context/ThemeContext';
import { wp, hp, ms, vs, spacing, fontSize, iconSize, WINDOW_WIDTH, getStatusBarHeight } from '../utils/responsive';

const TradingViewMarketOverview = ({ isDarkMode }) => {
  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Market Overview</title>
        <style>
            body {
                margin: 0;
                padding: 0;
                background-color: ${isDarkMode ? '#000000' : '#FFFFFF'};
                font-family: Arial, sans-serif;
                height: 100vh;
                overflow: hidden;
            }
            .tradingview-widget-container {
                width: 100%;
                height: 100vh;
                display: flex;
                flex-direction: column;
            }
            .tradingview-widget-container__widget {
                width: 100%;
                height: calc(100vh - 32px);
                flex: 1;
            }
            .tradingview-widget-copyright {
                font-size: 13px;
                line-height: 32px;
                text-align: center;
                vertical-align: middle;
                color: ${isDarkMode ? '#B2B5BE' : '#666666'};
                text-decoration: none;
                background-color: ${isDarkMode ? '#000000' : '#FFFFFF'};
            }
            .tradingview-widget-copyright a {
                text-decoration: none;
                color: #2196F3;
            }
            .blue-text {
                color: #2196F3;
            }
            .trademark {
                color: ${isDarkMode ? '#B2B5BE' : '#666666'};
            }
        </style>
    </head>
    <body>
        <div class="tradingview-widget-container">
          <div class="tradingview-widget-container__widget"></div>
          <div class="tradingview-widget-copyright">
            <a href="https://www.tradingview.com/markets/" rel="noopener nofollow" target="_blank">
              <span class="blue-text">World markets</span>
            </a>
            <span class="trademark"> by TradingView</span>
          </div>
          <script type="text/javascript" src="https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js" async>
          {
            "colorTheme": "${isDarkMode ? 'dark' : 'light'}",
            "dateRange": "12M",
            "locale": "en",
            "largeChartUrl": "",
            "isTransparent": false,
            "showFloatingTooltip": false,
            "plotLineColorGrowing": "rgba(41, 98, 255, 1)",
            "plotLineColorFalling": "rgba(41, 98, 255, 1)",
            "gridLineColor": "rgba(240, 243, 250, 0)",
            "scaleFontColor": "#DBDBDB",
            "belowLineFillColorGrowing": "rgba(41, 98, 255, 0.12)",
            "belowLineFillColorFalling": "rgba(41, 98, 255, 0.12)",
            "belowLineFillColorGrowingBottom": "rgba(41, 98, 255, 0)",
            "belowLineFillColorFallingBottom": "rgba(41, 98, 255, 0)",
            "symbolActiveColor": "rgba(41, 98, 255, 0.12)",
            "tabs": [
              {
                "title": "Indices",
                "symbols": [
                  {
                    "s": "FOREXCOM:SPXUSD",
                    "d": "S&P 500 Index"
                  },
                  {
                    "s": "FOREXCOM:NSXUSD",
                    "d": "US 100 Cash CFD"
                  },
                  {
                    "s": "FOREXCOM:DJI",
                    "d": "Dow Jones Industrial Average Index"
                  },
                  {
                    "s": "INDEX:NKY",
                    "d": "Japan 225"
                  },
                  {
                    "s": "INDEX:DEU40",
                    "d": "DAX Index"
                  },
                  {
                    "s": "FOREXCOM:UKXGBP",
                    "d": "FTSE 100 Index"
                  },
                  {
                    "s": "OANDA:XAUUSD",
                    "d": "xauusd",
                    "logoid": "metal/gold",
                    "currency-logoid": "country/US"
                  },
                  {
                    "s": "BINANCE:BTCUSDT",
                    "d": "BTCUSD",
                    "base-currency-logoid": "crypto/XTVCBTC",
                    "currency-logoid": "crypto/XTVCUSDT"
                  }
                ],
                "originalTitle": "Indices"
              },
              {
                "title": "Futures",
                "symbols": [
                  {
                    "s": "BMFBOVESPA:ISP1!",
                    "d": "S&P 500"
                  },
                  {
                    "s": "BMFBOVESPA:EUR1!",
                    "d": "Euro"
                  },
                  {
                    "s": "CMCMARKETS:GOLD",
                    "d": "Gold"
                  },
                  {
                    "s": "PYTH:WTI3!",
                    "d": "WTI Crude Oil"
                  },
                  {
                    "s": "BMFBOVESPA:CCM1!",
                    "d": "Corn"
                  }
                ],
                "originalTitle": "Futures"
              },
              {
                "title": "Bonds",
                "symbols": [
                  {
                    "s": "EUREX:FGBL1!",
                    "d": "Euro Bund"
                  },
                  {
                    "s": "EUREX:FBTP1!",
                    "d": "Euro BTP"
                  },
                  {
                    "s": "EUREX:FGBM1!",
                    "d": "Euro BOBL"
                  }
                ],
                "originalTitle": "Bonds"
              },
              {
                "title": "Forex",
                "symbols": [
                  {
                    "s": "FX:EURUSD",
                    "d": "EUR to USD"
                  },
                  {
                    "s": "FX:GBPUSD",
                    "d": "GBP to USD"
                  },
                  {
                    "s": "FX:USDJPY",
                    "d": "USD to JPY"
                  },
                  {
                    "s": "FX:USDCHF",
                    "d": "USD to CHF"
                  },
                  {
                    "s": "FX:AUDUSD",
                    "d": "AUD to USD"
                  },
                  {
                    "s": "FX:USDCAD",
                    "d": "USD to CAD"
                  }
                ],
                "originalTitle": "Forex"
              }
            ],
            "support_host": "https://www.tradingview.com",
            "width": "100%",
            "height": "100%",
            "showSymbolLogo": true,
            "showChart": false
          }
          </script>
        </div>
    </body>
    </html>`;
    
  return <WebView 
    style={{ flex: 1 }} 
    source={{ html }} 
    javaScriptEnabled={true}
    domStorageEnabled={true}
    startInLoadingState={true}
    bounces={false}
    scrollEnabled={true}
    allowsInlineMediaPlayback={true}
    mixedContentMode="compatibility"
    onLoad={() => console.log('TradingView Market Overview loaded')}
    onError={(error) => console.log('Widget error:', error)}
  />;
};

const HomeScreen = ({ navigation }) => {
  const { colors, isDarkMode } = useTheme();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [quotesData, setQuotesData] = useState([]);
  const [isLoadingQuotes, setIsLoadingQuotes] = useState(true);
  const [selectedServer, setSelectedServer] = useState('fizmoFXMarket-Server');
  const slideAnim = useRef(new Animated.Value(-WINDOW_WIDTH * 0.75)).current;
  const webViewRef = useRef(null);

  // Initialize quotes data
  const initializeQuotes = () => {
    const symbols = [
      { symbol: 'EURNOK', name: 'FX:EURNOK' },
      { symbol: 'EURPLN', name: 'FX:EURPLN' },
      { symbol: 'EURSEK', name: 'FX:EURSEK' },
      { symbol: 'USDCNH', name: 'FX:USDCNH' },
      { symbol: 'USDMXN', name: 'FX:USDMXN' },
      { symbol: 'USDNOK', name: 'FX:USDNOK' },
      { symbol: 'USDPLN', name: 'FX:USDPLN' },
      { symbol: 'USDRUB', name: 'FX:USDRUB' },
      { symbol: 'USDSEK', name: 'FX:USDSEK' },
    ];

    const initialData = symbols.map((item, index) => ({
      id: String(index + 1),
      symbol: item.symbol,
      tradingViewSymbol: item.name,
      change: '0',
      percent: '0.00%',
      time: new Date().toLocaleTimeString('en-GB', { hour12: false }),
      bars: '0',
      bid: '0.0000',
      ask: '0.0000',
      low: 'L: 0.0000',
      high: 'H: 0.0000',
      isNegative: false,
      askIsBlue: true,
    }));

    setQuotesData(initialData);
    setIsLoadingQuotes(false);
  };

  const updateQuotesData = () => {
    setQuotesData(prevData => 
      prevData.map(item => {
        // Simulate real-time price updates
        const randomChange = (Math.random() - 0.5) * 200;
        const randomPercent = (Math.random() - 0.5) * 0.5;
        const basePrice = 10 + Math.random() * 10;
        const spread = 0.001 + Math.random() * 0.01;
        
        const bid = basePrice.toFixed(4);
        const ask = (basePrice + spread).toFixed(4);
        const low = (basePrice - Math.random() * 0.5).toFixed(4);
        const high = (basePrice + Math.random() * 0.5).toFixed(4);
        
        const change = randomChange.toFixed(0);
        const percent = randomPercent.toFixed(2);
        const isNegative = randomChange < 0;
        
        // Add superscript randomly to some prices
        const addSuperscript = Math.random() > 0.5;
        const superscripts = ['\u2070', '\u00b9', '\u00b2', '\u00b3', '\u2074', '\u2075', '\u2076', '\u2077', '\u2078', '\u2079'];
        const randomSuperscript = superscripts[Math.floor(Math.random() * superscripts.length)];
        
        return {
          ...item,
          change: (isNegative ? '' : '+') + change,
          percent: (isNegative ? '' : '+') + percent + '%',
          time: new Date().toLocaleTimeString('en-GB', { hour12: false }),
          bars: String(Math.floor(Math.random() * 500)),
          bid: addSuperscript ? bid + randomSuperscript : bid,
          ask: addSuperscript ? ask + randomSuperscript : ask,
          low: `L: ${low}`,
          high: `H: ${high}`,
          isNegative,
          askIsBlue: Math.random() > 0.5,
        };
      })
    );
  };

  // Fetch user profile and quotes data on component mount
  useEffect(() => {
    fetchUserProfile();
    fetchSelectedServer();
    initializeQuotes();
    
    // Update quotes every 2 seconds
    const interval = setInterval(() => {
      updateQuotesData();
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);

  const fetchUserProfile = async () => {
    try {
      const profile = await authAPI.getProfile();
      setUserProfile(profile);
    } catch (error) {
      console.error('Error fetching profile:', error);
      // If token is invalid, redirect to login
      if (error.response?.status === 401) {
        await authAPI.logout();
        navigation.replace('Login');
      }
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const fetchSelectedServer = async () => {
    try {
      const server = await authAPI.getSelectedServer();
      setSelectedServer(server);
    } catch (error) {
      console.error('Error fetching server:', error);
    }
  };

  const toggleDrawer = () => {
    if (drawerVisible) {
      Animated.timing(slideAnim, {
        toValue: -WINDOW_WIDTH * 0.75,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setDrawerVisible(false));
    } else {
      setDrawerVisible(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  };

  const menuItems = [
    { id: '1', icon: 'trending-up-outline', label: 'Trade', screen: 'Trades' },
    { id: '2', icon: 'newspaper-outline', label: 'News', screen: null },
    { id: '3', icon: 'mail-outline', label: 'Mailbox', screen: null },
    { id: '4', icon: 'calendar-outline', label: 'Journal', screen: null },
    { id: '5', icon: 'settings-outline', label: 'Settings', screen: 'Profile' },
    { id: '6', icon: 'calendar-outline', label: 'Economic calendar', badge: 'Ads', screen: null },
    { id: '7', icon: 'people-outline', label: 'Traders Community', screen: null },
    { id: '8', icon: 'code-slash-outline', label: 'MQL5 Algo Trading', screen: null },
    { id: '9', icon: 'help-circle-outline', label: 'User guide', screen: null },
    { id: '10', icon: 'information-circle-outline', label: 'About', screen: null },
  ];

  const formatPrice = (price) => {
    // Remove any existing superscript numbers
    const cleanPrice = price.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, '');
    const hasSuperscript = price.match(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/);
    const superscript = hasSuperscript ? hasSuperscript[0] : null;
    
    if (cleanPrice.length >= 2) {
      const mainPart = cleanPrice.slice(0, -2);
      const lastTwo = cleanPrice.slice(-2);
      return { mainPart, lastTwo, superscript };
    }
    return { mainPart: cleanPrice, lastTwo: '', superscript };
  };

  const renderQuoteItem = ({ item }) => {
    const bidFormatted = formatPrice(item.bid);
    const askFormatted = formatPrice(item.ask);

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        style={[styles.quoteCard, { backgroundColor: colors.background, borderBottomColor: colors.border }]}
        onPress={() => Alert.alert(
          '📖 Read Only Mode',
          'This quote is only for viewing. Trading functionality is not available.',
          [
            { 
              text: 'Got it', 
              style: 'default',
              onPress: () => {}
            }
          ],
          { cancelable: true }
        )}
      >
        <View style={styles.cardLeft}>
          <Text style={[styles.change, item.isNegative ? styles.changeNegative : styles.changePositive]}>
            {item.change} {item.percent}
          </Text>
          <Text style={[styles.symbol, { color: colors.text }]}>{item.symbol}</Text>
          <Text style={[styles.time, { color: colors.textTertiary }]}>{item.time} ⚏ {item.bars}</Text>
        </View>

        <View style={styles.cardRight}>
          <View style={styles.priceBox}>
            <View style={styles.priceRow}>
              <Text style={[styles.bidSmall, { color: colors.primary }]}>{bidFormatted.mainPart}</Text>
              <View>
                {bidFormatted.superscript && (
                  <Text style={[styles.superscriptBid, { color: colors.primary }]}>{bidFormatted.superscript}</Text>
                )}
                <Text style={[styles.bidLarge, { color: colors.primary }]}>{bidFormatted.lastTwo}</Text>
              </View>
            </View>
            <Text style={[styles.low, { color: colors.textTertiary }]}>{item.low}</Text>
          </View>
          <View style={styles.priceBox}>
            <View style={styles.priceRow}>
              <Text style={[item.askIsBlue ? styles.bidSmall : styles.askSmall, { color: item.askIsBlue ? colors.primary : colors.error }]}>{askFormatted.mainPart}</Text>
              <View>
                {askFormatted.superscript && (
                  <Text style={[item.askIsBlue ? styles.superscriptBid : styles.superscriptAsk, { color: item.askIsBlue ? colors.primary : colors.error }]}>{askFormatted.superscript}</Text>
                )}
                <Text style={[item.askIsBlue ? styles.bidLarge : styles.askLarge, { color: item.askIsBlue ? colors.primary : colors.error }]}>{askFormatted.lastTwo}</Text>
              </View>
            </View>
            <Text style={[styles.high, { color: colors.textTertiary }]}>{item.high}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar backgroundColor={colors.background} barStyle={isDarkMode ? "light-content" : "dark-content"} />

      {/* HEADER */}
      <View style={[styles.header, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={toggleDrawer}>
            <Icon name="menu" size={iconSize.md} color={colors.primary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.primary }]}>Quotes</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => Alert.alert(
            '📖 Read Only Mode',
            'This feature is only for viewing. Editing functionality is not available.',
            [{ text: 'Got it', style: 'default' }],
            { cancelable: true }
          )}>
            <Icon name="add" size={iconSize.md} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Alert.alert(
            '📖 Read Only Mode',
            'This feature is only for viewing. Editing functionality is not available.',
            [{ text: 'Got it', style: 'default' }],
            { cancelable: true }
          )}>
            <Icon name="create-outline" size={iconSize.md} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* MARKET OVERVIEW WIDGET */}
      <View style={styles.widgetContainer}>
        <TradingViewMarketOverview isDarkMode={isDarkMode} />
      </View>

      {/* DRAWER MENU */}
      <Modal
        visible={drawerVisible}
        transparent
        animationType="none"
        onRequestClose={toggleDrawer}
      >
        <TouchableOpacity 
          style={styles.drawerOverlay} 
          activeOpacity={1} 
          onPress={toggleDrawer}
        >
          <Animated.View 
            style={[
              styles.drawerContainer,
              { transform: [{ translateX: slideAnim }], backgroundColor: colors.background, borderRightColor: colors.border }
            ]}
            onStartShouldSetResponder={() => true}
          >
            {/* Drawer Header */}
            <View style={[styles.drawerHeader, { borderBottomColor: colors.border }]}>
              <View style={styles.drawerProfile}>
                <View style={[styles.drawerAvatar, { backgroundColor: `${colors.primary}33`, borderColor: colors.primary }]}>
                  {userProfile?.image ? (
                    <Image 
                      source={{ uri: `https://s5.gyanpith.com/${userProfile.image}` }} 
                      style={styles.drawerAvatarImage}
                    />
                  ) : (
                    <Icon name="person" size={iconSize.lg} color={colors.primary} />
                  )}
                </View>
                <View style={styles.drawerInfo}>
                  {isLoadingProfile ? (
                    <ActivityIndicator size="small" color={colors.primary} />
                  ) : (
                    <>
                      <Text style={[styles.drawerName, { color: colors.text }]}>
                        {userProfile?.name || 'User'}
                      </Text>
                      <Text style={[styles.drawerServer, { color: colors.textTertiary }]}>
                        {userProfile?.userId || '1000077'} - {selectedServer}
                      </Text>
                      <TouchableOpacity 
                        onPress={() => {
                          toggleDrawer();
                          navigation.navigate('EditProfile');
                        }}
                        style={styles.manageAccountsContainer}
                      >
                        <Text style={[styles.manageAccountsText, { color: colors.primary }]}>
                          Manage accounts
                        </Text>
                      </TouchableOpacity>
                    </>
                  )}
                </View>
              </View>
            </View>

            {/* Menu Items */}
            <View style={styles.menuSection}>
              {menuItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.menuItem}
                  onPress={() => {
                    toggleDrawer();
                    if (item.screen) {
                      navigation.navigate(item.screen);
                    }
                  }}
                >
                  <Icon name={item.icon} size={iconSize.md} color={colors.text} />
                  <View style={styles.labelContainer}>
                    <Text style={[styles.menuLabel, { color: colors.text }]}>{item.label}</Text>
                    {item.badge === 'Ads' && (
                      <View style={styles.adsContainer}>
                        <Text style={styles.adsText}>{item.badge}</Text>
                      </View>
                    )}
                  </View>
                  {item.badge && item.badge !== 'Ads' && (
                    <View style={[styles.badge, { backgroundColor: colors.error }]}>
                      <Text style={styles.badgeText}>{item.badge}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>


          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

/** =================== STYLES =================== */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },

  /** HEADER */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.base,
    paddingTop: vs(24),
    paddingBottom: vs(12),
    backgroundColor: '#000000',
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  
  headerTitle: { 
    color: '#4A90E2', 
    fontSize: fontSize.lg, 
    fontWeight: '600' 
  },
  
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },

  /** QUOTE CARD */
  quoteCard: {
    backgroundColor: '#000000',
    paddingHorizontal: spacing.base,
    paddingVertical: vs(12),
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },

  cardLeft: { 
    flex: 1,
    justifyContent: 'center',
  },
  
  change: {
    fontSize: fontSize.xs,
    fontWeight: '400',
    marginBottom: vs(2),
  },
  
  changeNegative: {
    color: '#EF4444',
  },
  
  changePositive: {
    color: '#4A90E2',
  },
  
  symbol: { 
    color: '#9CA3AF', 
    fontSize: fontSize.md, 
    fontWeight: '500',
    marginBottom: vs(2),
  },
  
  time: { 
    color: '#6B7280', 
    fontSize: fontSize.xxs,
    fontWeight: '400',
  },

  cardRight: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: wp('5%'),
  },
  
  priceBox: { 
    alignItems: 'flex-end',
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: vs(2),
  },

  superscriptBid: {
    fontSize: fontSize.sm,
    color: '#4A90E2',
    position: 'absolute',
    top: vs(-4),
    right: 0,
  },

  superscriptAsk: {
    fontSize: fontSize.sm,
    color: '#EF4444',
    position: 'absolute',
    top: vs(-4),
    right: 0,
  },
  
  bidSmall: { 
    color: '#4A90E2', 
    fontSize: fontSize.md, 
    fontWeight: '400',
  },

  bidLarge: { 
    color: '#4A90E2', 
    fontSize: fontSize.xxl, 
    fontWeight: '600',
  },
  
  askSmall: { 
    color: '#EF4444', 
    fontSize: fontSize.md, 
    fontWeight: '400',
  },

  askLarge: { 
    color: '#EF4444', 
    fontSize: fontSize.xxl, 
    fontWeight: '600',
  },
  
  low: { 
    color: '#6B7280', 
    fontSize: fontSize.xs,
    fontWeight: '400',
  },
  
  high: { 
    color: '#6B7280', 
    fontSize: fontSize.xs,
    fontWeight: '400',
  },

  /** DRAWER STYLES */
  drawerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },

  drawerContainer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: wp('75%'),
    backgroundColor: '#000000',
    borderRightWidth: 1,
    borderRightColor: '#1F2937',
  },

  drawerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: spacing.lg,
    paddingTop: vs(50),
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },

  drawerProfile: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    flex: 1,
  },

  drawerAvatar: {
    width: ms(40),
    height: ms(40),
    borderRadius: ms(20),
    backgroundColor: 'rgba(74, 144, 226, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4A90E2',
    overflow: 'hidden',
  },

  drawerAvatarImage: {
    width: '100%',
    height: '100%',
  },

  drawerInfo: {
    flex: 1,
  },

  drawerName: {
    color: '#FFFFFF',
    fontSize: fontSize.base,
    fontWeight: '600',
    marginBottom: vs(4),
  },

  drawerServer: {
    color: '#9CA3AF',
    fontSize: fontSize.xs,
    marginBottom: vs(2),
  },

  drawerEmail: {
    color: '#6B7280',
    fontSize: fontSize.sm,
  },

  closeButton: {
    padding: spacing.xs,
  },

  manageAccountsContainer: {
    marginTop: vs(2),
    paddingTop: vs(2),
    // borderTopWidth: 1,
    // borderTopColor: '#1F2937',
  },

  manageAccountsText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
  },

  menuSection: {
    paddingTop: vs(8),
    flex: 1,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: vs(5),
    paddingHorizontal: spacing.lg,
    gap: spacing.base,
  },

  labelContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },

  menuLabel: {
    color: '#FFFFFF',
    fontSize: fontSize.base,
    fontWeight: '400',
  },

  badge: {
    backgroundColor: '#EF4444',
    borderRadius: ms(10),
    paddingHorizontal: spacing.xs,
    paddingVertical: vs(2),
    minWidth: ms(20),
    justifyContent: 'center',
    alignItems: 'center',
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: fontSize.xxs,
    fontWeight: '600',
  },

  adsContainer: {
    borderWidth: 1,
    borderColor: '#4A90E2',
    borderRadius: ms(12),
    paddingHorizontal: spacing.sm,
    paddingVertical: vs(2),
    backgroundColor: 'transparent',
  },

  adsText: {
    color: '#4A90E2',
    fontSize: fontSize.xs,
    fontWeight: '500',
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: vs(100),
  },

  loadingText: {
    marginTop: vs(12),
    fontSize: fontSize.base,
    color: '#6B7280',
  },

  widgetContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});

export default HomeScreen;
