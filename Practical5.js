import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
  useWindowDimensions,
} from 'react-native';

function Counter({ isDark }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Значення лічильника:', count);
  }, [count]);

  const counterColor =
    count === 0 ? '#808080' : count <= 10 ? '#16803c' : '#d62828';

  return (
    <View style={[styles.section, isDark && styles.darkCard]}>
      <Text style={[styles.sectionTitle, isDark && styles.darkText]}>
        Лічильник
      </Text>

      <Text style={[styles.counter, { color: counterColor }]}>
        {count}
      </Text>

      <View style={styles.buttons}>
        <Pressable
          onPress={() => setCount((prev) => prev + 1)}
          style={({ pressed }) => [
            styles.button,
            styles.greenButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>

        <Pressable
          onPress={() => setCount((prev) => Math.max(0, prev - 1))}
          style={({ pressed }) => [
            styles.button,
            styles.grayButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>−</Text>
        </Pressable>

        <Pressable
          onPress={() => setCount(0)}
          style={({ pressed }) => [
            styles.button,
            styles.redButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Скинути</Text>
        </Pressable>
      </View>
    </View>
  );
}

function Timer({ isDark }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <View style={[styles.section, isDark && styles.darkCard]}>
      <Text style={[styles.sectionTitle, isDark && styles.darkText]}>
        Таймер
      </Text>

      <Text style={[styles.timerText, isDark && styles.darkText]}>
        {seconds} сек.
      </Text>

      <Pressable
        onPress={() => setSeconds(0)}
        style={({ pressed }) => [
          styles.button,
          styles.blueButton,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>Скинути таймер</Text>
      </Pressable>
    </View>
  );
}

function ProductCard({ title, price, image, isDark, cardWidth }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Pressable
      onLongPress={() =>
        Alert.alert(title, `Ціна товару: ${price} грн`)
      }
      style={[
        styles.productCard,
        isDark && styles.darkCard,
        { width: cardWidth },
      ]}
    >
      <Image source={{ uri: image }} style={styles.productImage} />

      <Text style={[styles.productTitle, isDark && styles.darkText]}>
        {title}
      </Text>

      <Text style={[styles.price, isDark && styles.darkText]}>
        {price.toLocaleString('uk-UA')} грн
      </Text>

      <Pressable
        onPress={() => setIsFavorite((prev) => !prev)}
        style={({ pressed }) => [
          styles.button,
          isFavorite ? styles.favoriteButton : styles.grayButton,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>
          {isFavorite ? '♥ В обраному' : '♡ До обраного'}
        </Text>
      </Pressable>
    </Pressable>
  );
}

export default function Practical5() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const { width } = useWindowDimensions();

  const isWideScreen = width >= 600;
  const cardWidth = isWideScreen ? '48%' : '100%';

  return (
    <View style={[styles.screen, isDark && styles.darkBackground]}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.title, isDark && styles.darkText]}>
          Мій застосунок
        </Text>

        <Counter isDark={isDark} />
        <Timer isDark={isDark} />

        <View style={styles.products}>
          <ProductCard
            title="Навушники"
            price={1500}
            image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
            isDark={isDark}
            cardWidth={cardWidth}
          />

          <ProductCard
            title="Смартгодинник"
            price={2300}
            image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
            isDark={isDark}
            cardWidth={cardWidth}
          />

          <ProductCard
            title="Колонка"
            price={950}
            image="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80"
            isDark={isDark}
            cardWidth={cardWidth}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f3eee5',
  },
  darkBackground: {
    backgroundColor: '#171717',
  },
  container: {
    padding: 16,
    gap: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222222',
    textAlign: 'center',
    marginBottom: 4,
  },
  section: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#dddddd',
    alignItems: 'center',
    gap: 12,
  },
  darkCard: {
    backgroundColor: '#292929',
    borderColor: '#444444',
  },
  darkText: {
    color: '#ffffff',
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#222222',
  },
  counter: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  timerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222222',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  button: {
    minWidth: 52,
    minHeight: 42,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  buttonPressed: {
    opacity: 0.55,
  },
  greenButton: {
    backgroundColor: '#16803c',
  },
  grayButton: {
    backgroundColor: '#777777',
  },
  redButton: {
    backgroundColor: '#d62828',
  },
  blueButton: {
    backgroundColor: '#2878c8',
  },
  favoriteButton: {
    backgroundColor: '#d63384',
  },
  products: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  productCard: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#dddddd',
    gap: 10,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  productImage: {
    width: '100%',
    height: 150,
    borderRadius: 10,
  },
  productTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
    textAlign: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
});