import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Image, SafeAreaView, ScrollView } from 'react-native';

const Stack = createNativeStackNavigator();

// ========== ЭКРАН УВЕДОМЛЕНИЙ ==========
function NotificationsScreen({ navigation }) {
  const [subscribed, setSubscribed] = useState(true);
  const [showToast, setShowToast] = useState(false);

  const unsubscribe = () => {
    setSubscribed(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <SafeAreaView style={notificationsStyles.safeArea}>
      <View style={notificationsStyles.container}>
        
        <View style={notificationsStyles.statusBarContainer}>
          <Image source={require('./assets/Light Status Bar.svg')} style={notificationsStyles.statusBarImage} resizeMode="contain" />
        </View>

        <View style={notificationsStyles.headerRow}>
          <TouchableOpacity style={notificationsStyles.backButton} onPress={() => navigation.goBack()}>
            <Text style={notificationsStyles.backText}>&lt; назад</Text>
          </TouchableOpacity>
        </View>

        <View style={notificationsStyles.content}>
          <Text style={notificationsStyles.title}>УВЕДОМЛЕНИЯ</Text>
          
          <Text style={notificationsStyles.description}>
            Здесь будут храниться все пуши. Пока новых уведомлений нет,{'\n'}как только появятся - мы сохраним их тут.
          </Text>
          
          <Image 
            source={require('./assets/yyy.png')} 
            style={notificationsStyles.iconImage}
            resizeMode="contain"
          />
          
          <Text style={notificationsStyles.subscribedText}>
            {subscribed ? 'Вы подписаны на пуш-уведомления' : 'Вы отписались от пуш-уведомлений'}
          </Text>
          
          {subscribed && (
            <TouchableOpacity onPress={unsubscribe}>
              <Text style={notificationsStyles.unsubscribeText}>отписаться</Text>
            </TouchableOpacity>
          )}
        </View>

        {showToast && (
          <View style={notificationsStyles.toast}>
            <Text style={notificationsStyles.toastText}>Вы отписались от пуш-уведомлений</Text>
          </View>
        )}

        <View style={notificationsStyles.barContainer}>
          <Image source={require('./assets/Bar.svg')} style={notificationsStyles.barImage} resizeMode="contain" />
        </View>
        
      </View>
    </SafeAreaView>
  );
}

// ========== ЭКРАН СКИДКИ ==========
function DiscountScreen({ navigation }) {
  return (
    <SafeAreaView style={discountStyles.safeArea}>
      <View style={discountStyles.container}>
        
        <View style={discountStyles.statusBarContainer}>
          <Image source={require('./assets/Light Status Bar.svg')} style={discountStyles.statusBarImage} resizeMode="contain" />
        </View>

        <View style={discountStyles.content}>
          <Text style={discountStyles.balanceTitle}>баланс</Text>
          
          <Text style={discountStyles.counter}>3241</Text>
          
          <Image 
            source={require('./assets/stt.svg')} 
            style={discountStyles.sttImage}
            resizeMode="contain"
          />
          
          <Text style={discountStyles.cardNumber}>9900 2143 5785</Text>
          
          <TouchableOpacity style={discountStyles.backButton} onPress={() => navigation.goBack()}>
            <Text style={discountStyles.backText}>вернуться назад</Text>
          </TouchableOpacity>
        </View>

        <View style={discountStyles.barContainer}>
          <Image source={require('./assets/Bar.svg')} style={discountStyles.barImage} resizeMode="contain" />
        </View>
        
      </View>
    </SafeAreaView>
  );
}

// ========== ЭКРАН КОРЗИНЫ ==========
function CartScreen({ navigation, route }) {
  const { cartItems, setCartItems } = route.params || { cartItems: [], setCartItems: () => {} };
  
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };
  
  const clearCart = () => {
    setCartItems([]);
  };
  
  const removeItem = (index) => {
    const newCart = [...cartItems];
    newCart.splice(index, 1);
    setCartItems(newCart);
  };

  return (
    <SafeAreaView style={cartStyles.safeArea}>
      <View style={cartStyles.container}>
        
        <View style={cartStyles.statusBarContainer}>
          <Image source={require('./assets/Light Status Bar.svg')} style={cartStyles.statusBarImage} resizeMode="contain" />
        </View>

        <View style={cartStyles.headerRow}>
          <TouchableOpacity style={cartStyles.backButton} onPress={() => navigation.goBack()}>
            <Text style={cartStyles.backText}>&lt; назад</Text>
          </TouchableOpacity>
          <Text style={cartStyles.header}>Корзина</Text>
          <View style={{ width: 50 }} />
        </View>
        
        <ScrollView style={cartStyles.content}>
          {cartItems.length === 0 ? (
            <Text style={cartStyles.emptyText}>Корзина пуста</Text>
          ) : (
            <>
              {cartItems.map((item, index) => (
                <View key={index} style={cartStyles.cartItem}>
                  <View style={cartStyles.itemInfo}>
                    <Text style={cartStyles.itemName}>{item.name}</Text>
                    <Text style={cartStyles.itemDetails}>Количество: {item.quantity}</Text>
                    <Text style={cartStyles.itemPrice}>{item.price} ₽</Text>
                  </View>
                  <TouchableOpacity style={cartStyles.removeButton} onPress={() => removeItem(index)}>
                    <Text style={cartStyles.removeText}>Удалить</Text>
                  </TouchableOpacity>
                </View>
              ))}
              <View style={cartStyles.totalContainer}>
                <Text style={cartStyles.totalText}>Итого: {getTotalPrice()} ₽</Text>
                <TouchableOpacity style={cartStyles.clearButton} onPress={clearCart}>
                  <Text style={cartStyles.clearButtonText}>Очистить корзину</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </ScrollView>

        <View style={cartStyles.barContainer}>
          <Image source={require('./assets/Bar.svg')} style={cartStyles.barImage} resizeMode="contain" />
        </View>
        
      </View>
    </SafeAreaView>
  );
}

// ========== ЭКРАН COL (БЛАНКИ) ==========
function ColScreen({ navigation, route }) {
  const { cartItems, setCartItems } = route.params || { cartItems: [], setCartItems: () => {} };
  const [likes, setLikes] = useState({ hood1: false, hood2: false, hood3: false });
  const [showToast, setShowToast] = useState(false);

  const addToCart = (itemName, price) => {
    const existingItem = cartItems.find(item => item.name === itemName);
    if (existingItem) {
      setCartItems(cartItems.map(item => 
        item.name === itemName ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCartItems([...cartItems, { name: itemName, price: price, quantity: 1 }]);
    }
    setShowToast(true);
    setTimeout(() => setShowToast(false), 1500);
  };

  const toggleLike = (item) => {
    setLikes({ ...likes, [item]: !likes[item] });
  };

  return (
    <SafeAreaView style={colStyles.safeArea}>
      <View style={colStyles.container}>
        
        <View style={colStyles.statusBarContainer}>
          <Image source={require('./assets/Light Status Bar.svg')} style={colStyles.statusBarImage} resizeMode="contain" />
        </View>

        <View style={colStyles.headerRow}>
          <TouchableOpacity style={colStyles.backButton} onPress={() => navigation.goBack()}>
            <Text style={colStyles.backText}>&lt; назад</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={colStyles.cartButton} onPress={() => navigation.navigate('Cart', { cartItems, setCartItems })}>
            <Text style={colStyles.cartButtonText}>
              Корзина {cartItems.length > 0 && `(${cartItems.reduce((sum, i) => sum + i.quantity, 0)})`}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={colStyles.subHeaderText}>Бланковые вещи под пошив</Text>
        <View style={colStyles.smallSpacing} />

        <ScrollView style={colStyles.content}>
          <View style={colStyles.row}>
            
            <View style={colStyles.card}>
              <TouchableOpacity onPress={() => toggleLike('hood1')} style={colStyles.likeButton}>
                <View style={[colStyles.likeIndicator, likes.hood1 && colStyles.likeActive]}>
                  <Text style={colStyles.likeText}>{likes.hood1 ? '♥' : '♡'}</Text>
                </View>
              </TouchableOpacity>
              <Text style={colStyles.cardTitle}>ХУДИ КРОП</Text>
              <Text style={colStyles.cardSubtitle}>Плотность: 400г</Text>
              <Text style={colStyles.cardPrice}>1990₽</Text>
              <Image source={require('./assets/hood1.png')} style={colStyles.cardImage} resizeMode="contain" />
              <TouchableOpacity onPress={() => addToCart('ХУДИ КРОП', 1990)} style={colStyles.addToCartButton}>
                <Text style={colStyles.addToCartText}>В корзину</Text>
              </TouchableOpacity>
            </View>
            
            <View style={colStyles.card}>
              <TouchableOpacity onPress={() => toggleLike('hood2')} style={colStyles.likeButton}>
                <View style={[colStyles.likeIndicator, likes.hood2 && colStyles.likeActive]}>
                  <Text style={colStyles.likeText}>{likes.hood2 ? '♥' : '♡'}</Text>
                </View>
              </TouchableOpacity>
              <Text style={colStyles.cardTitle}>ХУДИ ЗИП</Text>
              <Text style={colStyles.cardSubtitle}>Плотность: 400г</Text>
              <Text style={colStyles.cardPrice}>2590₽</Text>
              <Image source={require('./assets/hood2.png')} style={colStyles.cardImage} resizeMode="contain" />
              <TouchableOpacity onPress={() => addToCart('ХУДИ ЗИП', 2590)} style={colStyles.addToCartButton}>
                <Text style={colStyles.addToCartText}>В корзину</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={colStyles.cardFull}>
            <TouchableOpacity onPress={() => toggleLike('hood3')} style={colStyles.likeButton}>
              <View style={[colStyles.likeIndicator, likes.hood3 && colStyles.likeActive]}>
                <Text style={colStyles.likeText}>{likes.hood3 ? '♥' : '♡'}</Text>
              </View>
            </TouchableOpacity>
            <Text style={colStyles.cardTitle}>ХУДИ ОВЕРСАЙЗ КРОЙ</Text>
            <Text style={colStyles.cardSubtitle}>Плотность: 400г</Text>
            <Text style={colStyles.cardPrice}>2590₽</Text>
            <Image source={require('./assets/hood3.png')} style={colStyles.cardImageFull} resizeMode="contain" />
            <TouchableOpacity onPress={() => addToCart('ХУДИ ОВЕРСАЙЗ КРОЙ', 2590)} style={colStyles.addToCartButton}>
              <Text style={colStyles.addToCartText}>В корзину</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <Text style={colStyles.waitingText}>Ожидается поступление...</Text>

        {showToast && (
          <View style={colStyles.toast}>
            <Text style={colStyles.toastText}>Товар добавлен в корзину</Text>
          </View>
        )}

        <View style={colStyles.barContainer}>
          <Image source={require('./assets/Bar.svg')} style={colStyles.barImage} resizeMode="contain" />
        </View>
        
      </View>
    </SafeAreaView>
  );
}

// ========== ЭКРАН ПОШИВ ВЕЩЕЙ ==========
function SewingScreen({ navigation }) {
  return (
    <SafeAreaView style={sewingStyles.safeArea}>
      <View style={sewingStyles.container}>
        
        <View style={sewingStyles.statusBarContainer}>
          <Image source={require('./assets/Light Status Bar.svg')} style={sewingStyles.statusBarImage} resizeMode="contain" />
        </View>

        <TouchableOpacity style={sewingStyles.backButton} onPress={() => navigation.goBack()}>
          <Text style={sewingStyles.backText}>&lt; назад</Text>
        </TouchableOpacity>

        <Text style={sewingStyles.subHeaderText}>Пошив вещей</Text>
        <View style={sewingStyles.smallSpacing} />

        <ScrollView style={sewingStyles.content}>
          <View style={sewingStyles.card}>
            <Text style={sewingStyles.cardTitle}>ПРОДВИЖЕНИЕ БРЕНДА</Text>
            <Text style={sewingStyles.cardDescription}>
              Работаем над узнаваемостью и имиджем: разрабатываем позиционирование, формируем комьюнити, организуем съемки, PR-кампании и мероприятия для привлечения целевой аудитории.
            </Text>
            <Image source={require('./assets/rem1.svg')} style={sewingStyles.cardImage} resizeMode="contain" />
          </View>
          
          <View style={sewingStyles.spacing} />
          
          <View style={sewingStyles.card}>
            <Text style={sewingStyles.cardTitle}>ПОДШИТЬ ВАШЕ ИЗДЕЛИЕ</Text>
            <Text style={sewingStyles.cardDescription}>
              Подогнать предмет гардероба под заданные вами параметры или проведем замеры под ваши характеристики и сделаем все в лучшем виде.
            </Text>
            <Image source={require('./assets/rem2.svg')} style={sewingStyles.cardImage} resizeMode="contain" />
          </View>
        </ScrollView>

        <View style={sewingStyles.barContainer}>
          <Image source={require('./assets/Bar.svg')} style={sewingStyles.barImage} resizeMode="contain" />
        </View>
        
      </View>
    </SafeAreaView>
  );
}

// ========== ГЛАВНЫЙ ЭКРАН ==========
function HomeScreen({ navigation }) {
  const [darkTheme, setDarkTheme] = useState(false);

  const toggleTheme = () => {
    setDarkTheme(!darkTheme);
  };

  const themeStyles = {
    container: { backgroundColor: darkTheme ? '#1a1a1a' : '#FFFFFF' },
    welcomeTitle: { color: darkTheme ? '#DEFF00' : '#333333' },
    footerText: { color: darkTheme ? '#888888' : '#969696' },
    themeButtonText: { color: darkTheme ? '#DEFF00' : '#000000' },
    themeButton: { backgroundColor: darkTheme ? '#333333' : '#F0F0F0' },
  };

  return (
    <SafeAreaView style={[homeStyles.safeArea, themeStyles.container]}>
      <View style={homeStyles.container}>
        
        <View style={homeStyles.statusBarContainer}>
          <Image source={require('./assets/Light Status Bar.svg')} style={homeStyles.statusBarImage} resizeMode="contain" />
        </View>
        
        <View style={homeStyles.content}>
          <Image source={require('./assets/sun1.png')} style={homeStyles.sunImage} resizeMode="contain" />
          <Text style={[homeStyles.welcomeTitle, themeStyles.welcomeTitle]}>Добро пожаловать!</Text>
          
          <TouchableOpacity style={homeStyles.continueButton} onPress={() => navigation.navigate('Services')}>
            <Text style={homeStyles.continueButtonText}>Продолжить</Text>
          </TouchableOpacity>
          
          <Text style={[homeStyles.footerText, themeStyles.footerText]}>Мы успели соскучиться</Text>
          
          <TouchableOpacity onPress={toggleTheme} style={[homeStyles.themeButton, themeStyles.themeButton]}>
            <Text style={[homeStyles.themeButtonText, themeStyles.themeButtonText]}>{darkTheme ? '/' : '*'}</Text>
          </TouchableOpacity>
        </View>
        
        <View style={homeStyles.barContainer}>
          <Image source={require('./assets/Bar.svg')} style={homeStyles.barImage} resizeMode="contain" />
        </View>
        
      </View>
    </SafeAreaView>
  );
}

// ========== ЭКРАН УСЛУГ ==========
function ServicesScreen({ navigation, route }) {
  const { cartItems, setCartItems } = route.params || { cartItems: [], setCartItems: () => {} };

  return (
    <SafeAreaView style={servicesStyles.safeArea}>
      <View style={servicesStyles.container}>
        
        <View style={servicesStyles.statusBarContainer}>
          <Image source={require('./assets/Light Status Bar.svg')} style={servicesStyles.statusBarImage} resizeMode="contain" />
        </View>

        <TouchableOpacity style={servicesStyles.backButton} onPress={() => navigation.goBack()}>
          <Text style={servicesStyles.backArrow}>←</Text>
        </TouchableOpacity>

        <View style={servicesStyles.content}>
          
          <Text style={servicesStyles.addressTitle}>АДРЕС АТЕЛЬЕ: Г.БАРНАУЛ, ПР.КОМСОМОЛЬСКИЙ 82</Text>
          <View style={servicesStyles.fullLine} />
          <View style={servicesStyles.spacing} />

          <Text style={servicesStyles.discountTitle}>ПЕРСОНАЛЬНАЯ СКИДКА</Text>
          <Text style={servicesStyles.discountText}>
            Прокачайте свою скидку{'\n'}для дальнейших заказов
          </Text>
          
          <TouchableOpacity style={servicesStyles.greenButton} onPress={() => navigation.navigate('Discount')}>
            <Text style={servicesStyles.greenButtonText}>За скидкой</Text>
          </TouchableOpacity>
          
          <View style={servicesStyles.spacing} />
          <View style={servicesStyles.fullLine} />
          <View style={servicesStyles.spacing} />

          <View style={servicesStyles.rowButtons}>
            <TouchableOpacity style={servicesStyles.blackButton} onPress={() => navigation.navigate('Sewing')}>
              <Text style={servicesStyles.blackButtonText}>Пошив вещей</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={servicesStyles.blackButton} onPress={() => navigation.navigate('Col', { cartItems, setCartItems })}>
              <Text style={servicesStyles.blackButtonText}>Бланки</Text>
            </TouchableOpacity>
          </View>

          <View style={{ flex: 1 }} />
          <View style={servicesStyles.greenLine} />
          <View style={servicesStyles.spacingSmall} />
          
          <View style={servicesStyles.iconRow}>
            <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
              <Image source={require('./assets/col.svg')} style={servicesStyles.iconSmall} resizeMode="contain" />
            </TouchableOpacity>
            <Image source={require('./assets/sun2.png')} style={servicesStyles.iconCenter} resizeMode="contain" />
            <Image source={require('./assets/hum.svg')} style={servicesStyles.iconSmall} resizeMode="contain" />
          </View>
          
          <View style={servicesStyles.spacingToBar} />
        </View>

        <View style={servicesStyles.barContainer}>
          <Image source={require('./assets/Bar.svg')} style={servicesStyles.barImage} resizeMode="contain" />
        </View>
        
      </View>
    </SafeAreaView>
  );
}

// ========== ГЛАВНОЕ ПРИЛОЖЕНИЕ ==========
export default function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Services" component={(props) => <ServicesScreen {...props} cartItems={cartItems} setCartItems={setCartItems} />} options={{ headerShown: false }} />
        <Stack.Screen name="Col" component={(props) => <ColScreen {...props} cartItems={cartItems} setCartItems={setCartItems} />} options={{ headerShown: false }} />
        <Stack.Screen name="Sewing" component={SewingScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Cart" component={(props) => <CartScreen {...props} cartItems={cartItems} setCartItems={setCartItems} />} options={{ headerShown: false }} />
        <Stack.Screen name="Discount" component={DiscountScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ========== СТИЛИ ==========
const homeStyles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1, justifyContent: 'space-between' },
  statusBarContainer: { alignItems: 'center', marginTop: 10 },
  statusBarImage: { width: 300, height: 100 },
  content: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30 },
  sunImage: { width: 240, height: 240, marginBottom: 20 },
  welcomeTitle: { fontSize: 26, fontWeight: 'bold', fontFamily: 'Unbounded, system-ui, sans-serif', marginBottom: 40 },
  continueButton: { backgroundColor: '#000', paddingVertical: 14, paddingHorizontal: 40, borderRadius: 12 },
  continueButtonText: { color: '#DEFF00', fontSize: 18, fontWeight: '300', fontFamily: 'Roboto, system-ui, sans-serif' },
  footerText: { fontSize: 18, fontWeight: '300', fontFamily: 'Roboto, system-ui, sans-serif', marginTop: 24, marginBottom: 16 },
  themeButton: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 30, marginTop: 8 },
  themeButtonText: { fontSize: 20, fontWeight: '300' },
  barContainer: { alignItems: 'center', marginBottom: 20 },
  barImage: { width: 100, height: 20 },
});

const servicesStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flex: 1, justifyContent: 'space-between' },
  statusBarContainer: { alignItems: 'center', marginTop: 10 },
  statusBarImage: { width: 300, height: 100 },
  backButton: { position: 'absolute', top: 50, left: 16, zIndex: 10, padding: 8 },
  backArrow: { fontSize: 28, color: '#000', fontWeight: '300' },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 20 },
  addressTitle: { fontSize: 14, fontWeight: '300', fontFamily: 'Roboto Mono, monospace', color: '#000', marginBottom: 10 },
  fullLine: { height: 1, backgroundColor: '#000', width: '100%' },
  spacing: { height: 48 },
  spacingSmall: { height: 12 },
  spacingToBar: { height: 20 },
  discountTitle: { fontSize: 20, fontWeight: 'bold', fontFamily: 'Unbounded, system-ui, sans-serif', color: '#000', marginBottom: 10 },
  discountText: { fontSize: 14, fontWeight: '300', fontFamily: 'Roboto Mono, monospace', color: '#666', marginBottom: 20, lineHeight: 20 },
  greenButton: { backgroundColor: '#DEFF00', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 0, alignSelf: 'flex-start' },
  greenButtonText: { fontSize: 14, fontFamily: 'Roboto Mono, monospace', color: '#000' },
  rowButtons: { flexDirection: 'row', gap: 16 },
  blackButton: { backgroundColor: '#000', paddingVertical: 28, flex: 1, alignItems: 'center' },
  blackButtonText: { fontSize: 14, fontWeight: '300', fontFamily: 'Roboto Mono, monospace', color: '#FFF' },
  greenLine: { height: 7, backgroundColor: '#DEFF00', width: '100%' },
  iconRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 24, paddingHorizontal: 20 },
  iconSmall: { width: 40, height: 40 },
  iconCenter: { width: 40, height: 40 },
  barContainer: { alignItems: 'center', marginBottom: 20 },
  barImage: { width: 100, height: 20 },
});

const colStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flex: 1, justifyContent: 'space-between' },
  statusBarContainer: { alignItems: 'center', marginTop: 10 },
  statusBarImage: { width: 300, height: 100 },
  headerRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 4,
    marginBottom: 8
  },
  backButton: { padding: 4 },
  backText: { fontSize: 16, fontFamily: 'Roboto Mono, monospace', color: '#000', fontWeight: '300' },
  cartButton: { backgroundColor: '#000', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  cartButtonText: { color: '#DEFF00', fontSize: 12, fontWeight: '500' },
  subHeaderText: { fontSize: 12, fontWeight: '300', fontFamily: 'Roboto Mono, monospace', color: '#999', paddingHorizontal: 16, marginBottom: 8 },
  smallSpacing: { height: 8 },
  content: { flex: 1, paddingHorizontal: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, marginBottom: 16 },
  card: { flex: 1, backgroundColor: '#E0E0E0', borderRadius: 0, padding: 10, paddingVertical: 16, alignItems: 'flex-start' },
  likeButton: { alignSelf: 'flex-end', marginBottom: 4 },
  likeIndicator: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center' },
  likeActive: { backgroundColor: '#DEFF00' },
  likeText: { fontSize: 14, fontWeight: 'bold' },
  cardTitle: { fontSize: 13, fontWeight: '400', fontFamily: 'Roboto Mono, monospace', color: '#000', marginBottom: 3, textAlign: 'left' },
  cardSubtitle: { fontSize: 10, fontWeight: '300', fontFamily: 'Roboto Mono, monospace', color: '#555', marginBottom: 3, textAlign: 'left' },
  cardPrice: { fontSize: 12, fontWeight: '400', fontFamily: 'Roboto Mono, monospace', color: '#000', marginBottom: 8, textAlign: 'left' },
  cardImage: { width: 200, height: 200, marginTop: 6, alignSelf: 'center' },
  addToCartButton: { marginTop: 8, backgroundColor: '#000', paddingHorizontal: 12, paddingVertical: 6, alignSelf: 'center', borderRadius: 4 },
  addToCartText: { color: '#DEFF00', fontSize: 10 },
  cardFull: { backgroundColor: '#E0E0E0', borderRadius: 0, padding: 10, paddingVertical: 16, alignItems: 'flex-start', marginBottom: 16, width: '48%' },
  cardImageFull: { width: 200, height: 200, marginTop: 6, alignSelf: 'center' },
  waitingText: { fontSize: 12, fontWeight: '300', fontFamily: 'Roboto Mono, monospace', color: '#999', textAlign: 'center', marginBottom: 16, marginTop: 8 },
  toast: { position: 'absolute', bottom: 100, alignSelf: 'center', backgroundColor: '#000', padding: 10, borderRadius: 8 },
  toastText: { color: '#DEFF00', fontSize: 12 },
  barContainer: { alignItems: 'center', marginBottom: 20 },
  barImage: { width: 100, height: 20 },
});

const sewingStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flex: 1, justifyContent: 'space-between' },
  statusBarContainer: { alignItems: 'center', marginTop: 10 },
  statusBarImage: { width: 300, height: 100 },
  backButton: { paddingHorizontal: 16, marginTop: 0, marginBottom: 4 },
  backText: { fontSize: 16, fontFamily: 'Roboto Mono, monospace', color: '#000', fontWeight: '300' },
  subHeaderText: { fontSize: 12, fontWeight: '300', fontFamily: 'Roboto Mono, monospace', color: '#999', paddingHorizontal: 16, marginBottom: 8 },
  smallSpacing: { height: 8 },
  content: { flex: 1, paddingHorizontal: 16 },
  spacing: { height: 16 },
  card: { backgroundColor: '#E0E0E0', borderRadius: 0, padding: 14, marginBottom: 16, alignItems: 'flex-start' },
  cardTitle: { fontSize: 14, fontWeight: '300', fontFamily: 'Roboto Mono, monospace', color: '#000', marginBottom: 8, textAlign: 'left' },
  cardDescription: { fontSize: 11, fontWeight: '300', fontFamily: 'Roboto Mono, monospace', color: '#444', marginBottom: 12, textAlign: 'left', lineHeight: 16 },
  cardImage: { width: '100%', height: 140, marginTop: 8, alignSelf: 'center' },
  barContainer: { alignItems: 'center', marginBottom: 20 },
  barImage: { width: 100, height: 20 },
});

const cartStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flex: 1, justifyContent: 'space-between' },
  statusBarContainer: { alignItems: 'center', marginTop: 10 },
  statusBarImage: { width: 300, height: 100 },
  headerRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 4,
    marginBottom: 16
  },
  backButton: { padding: 4 },
  backText: { fontSize: 16, fontFamily: 'Roboto Mono, monospace', color: '#000', fontWeight: '300' },
  header: { fontSize: 24, fontWeight: 'bold', fontFamily: 'Unbounded', color: '#000', textAlign: 'center', flex: 1 },
  content: { flex: 1, paddingHorizontal: 16 },
  emptyText: { fontSize: 16, fontFamily: 'Roboto Mono, monospace', color: '#999', textAlign: 'center', marginTop: 40 },
  cartItem: { backgroundColor: '#F5F5F5', padding: 16, marginBottom: 12, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: '500', fontFamily: 'Roboto', color: '#000', marginBottom: 4 },
  itemDetails: { fontSize: 12, fontFamily: 'Roboto', color: '#666', marginBottom: 4 },
  itemPrice: { fontSize: 14, fontWeight: 'bold', fontFamily: 'Roboto', color: '#DEFF00' },
  removeButton: { backgroundColor: '#000', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 4 },
  removeText: { color: '#DEFF00', fontSize: 11 },
  totalContainer: { marginTop: 16, marginBottom: 16, alignItems: 'center' },
  totalText: { fontSize: 18, fontWeight: 'bold', fontFamily: 'Roboto', color: '#000', marginBottom: 12 },
  clearButton: { backgroundColor: '#000', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  clearButtonText: { color: '#DEFF00', fontSize: 14 },
  barContainer: { alignItems: 'center', marginBottom: 20 },
  barImage: { width: 100, height: 20 },
});

const discountStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#000000' },
  container: { flex: 1, justifyContent: 'space-between' },
  statusBarContainer: { alignItems: 'center', marginTop: 10 },
  statusBarImage: { width: 300, height: 100 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  balanceTitle: { fontSize: 24, fontFamily: 'Unbounded, system-ui, sans-serif', color: '#FFFFFF', marginBottom: 20 },
  counter: { fontSize: 48, fontFamily: 'Unbounded, system-ui, sans-serif', color: '#DEFF00', marginBottom: 30 },
  sttImage: { width: 100, height: 100, marginBottom: 30 },
  cardNumber: { fontSize: 16, fontFamily: 'Roboto Mono, monospace', color: '#FFFFFF', marginBottom: 40 },
  backButton: { backgroundColor: '#DEFF00', paddingVertical: 12, paddingHorizontal: 30, borderRadius: 8 },
  backText: { fontSize: 14, fontFamily: 'Roboto Mono, monospace', color: '#000000' },
  barContainer: { alignItems: 'center', marginBottom: 20 },
  barImage: { width: 100, height: 20 },
});

const notificationsStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flex: 1, justifyContent: 'space-between' },
  statusBarContainer: { alignItems: 'center', marginTop: 10 },
  statusBarImage: { width: 300, height: 100 },
  headerRow: { 
    flexDirection: 'row', 
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 4,
    marginBottom: 8
  },
  backButton: { padding: 4 },
  backText: { fontSize: 16, fontFamily: 'Roboto Mono, monospace', color: '#000', fontWeight: '300' },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 20 },
  title: { fontSize: 24, fontWeight: 'bold', fontFamily: 'Unbounded, system-ui, sans-serif', color: '#000', marginBottom: 16, textAlign: 'left' },
  description: { fontSize: 14, fontWeight: '300', fontFamily: 'Roboto Mono, monospace', color: '#666', marginBottom: 30, lineHeight: 20, textAlign: 'left' },
  iconImage: { width: 120, height: 120, alignSelf: 'center', marginBottom: 30 },
  subscribedText: { fontSize: 14, fontWeight: '400', fontFamily: 'Roboto Mono, monospace', color: '#000', textAlign: 'center', marginBottom: 12 },
  unsubscribeText: { fontSize: 14, fontWeight: '300', fontFamily: 'Roboto Mono, monospace', color: '#999', textAlign: 'center' },
  toast: { position: 'absolute', bottom: 100, alignSelf: 'center', backgroundColor: '#000', padding: 10, borderRadius: 8 },
  toastText: { color: '#DEFF00', fontSize: 12 },
  barContainer: { alignItems: 'center', marginBottom: 20 },
  barImage: { width: 100, height: 20 },
});