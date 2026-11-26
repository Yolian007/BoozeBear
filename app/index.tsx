import React, { useRef, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Image,
  Animated,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import CategoryButtons from '@/components/game/CategoryButtons';

export default function HomeScreen() {
  const router = useRouter();

  const imgSources: number[] = [
    require('../assets/images/bear/BoozeBearLogo.png'),
    require('../assets/images/bear/ImageQuienEsMas.png'),
    require('../assets/images/bear/ImageVerdadoReto.png'),
    require('../assets/images/bear/ImageYoNunca.png'),
    require('../assets/images/bear/React.png'),
  ];

  const scrollX = useRef(new Animated.Value(0)).current;
  const ITEM_WIDTH = 200;

  const renderImg = ({ item, index }: { item: number; index: number }) => {
    const inputRange = [
      (index - 1) * ITEM_WIDTH,
      index * ITEM_WIDTH,
      (index + 1) * ITEM_WIDTH,
    ];

    const translateY = scrollX.interpolate({
      inputRange,
      outputRange: [0, -60, 0],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View style={{ transform: [{ translateY }] }}>
        <Image source={item} style={styles.carouselImage} />
      </Animated.View>
    );
  };

  // Animación de fondo con colores cambiantes
  const colorAnimation = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(colorAnimation, {
          toValue: 1,
          duration: 6000,
          useNativeDriver: false,
        }),
        Animated.timing(colorAnimation, {
          toValue: 0,
          duration: 6000,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [colorAnimation]);

  const backgroundColor = colorAnimation.interpolate({
    inputRange: [0, 0.33, 0.66, 1],
    outputRange: ['#6a11cb', '#2575fc', '#ff512f', '#f09819'],
  });

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Animated.View
        style={[StyleSheet.absoluteFillObject, { backgroundColor }]}
      />

      {/* Botón de agregar jugadores */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.push('/personas')}>
          <Image
            source={require('../assets/images/bear/AddUser.png')}
            style={styles.addUserIcon}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.contentContainer}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/images/bear/BoozeBearLogo.png')}
            style={styles.logo}
          />
        </View>

        {/* Carrusel de imágenes */}
        <View style={styles.carouselContainer}>
          <Animated.FlatList
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } } }],
              { useNativeDriver: true }
            )}
            data={imgSources}
            renderItem={renderImg}
            keyExtractor={(_, index) => index.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={ITEM_WIDTH}
            snapToAlignment="center"
            scrollEventThrottle={16}
          />
        </View>

        {/* Botones de categorías */}
        <CategoryButtons />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topBar: {
    marginTop: 10,
    marginHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    overflow: 'visible',
  },
  addUserIcon: {
    width: 75,
    height: 75,
    resizeMode: 'contain',
  },
  contentContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    overflow: 'visible',
  },
  logoContainer: {
    height: 250,
    width: '80%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  logo: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  },
  carouselContainer: {
    height: 280,
    paddingTop: 0,
    overflow: 'visible',
  },
  carouselImage: {
    resizeMode: 'contain',
    width: 200,
    height: '100%',
  },
});
