/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, FlatList, ListRenderItem, LogBox, ViewStyle } from 'react-native';

LogBox.ignoreLogs(['VirtualizedList: You have a large list that is slow to update']);

const { width } = Dimensions.get('window');

type CarouselProps<T> = {
  data: T[];
  renderItem: ListRenderItem<T>;
  keyExtractor: (item: T) => string;
  horizontal?: boolean;
  style?: ViewStyle;
  autoScrollInterval?: number; // intervalle en ms
};

export default function Carousel<T>({
  data,
  renderItem,
  keyExtractor,
  horizontal = true,
  style,
  autoScrollInterval = 6000,
}: CarouselProps<T>) {
  const flatListRef = useRef<FlatList<T>>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Pour simuler l'infini, on duplique les données
  const loopedData = [...data, ...data, ...data]; 
  const middleIndex = data.length; // début du "vrai" set au milieu

  useEffect(() => {
    // Position initiale au milieu
    flatListRef.current?.scrollToIndex({ index: middleIndex, animated: false });
    setCurrentIndex(middleIndex);
  }, []);

  useEffect(() => {
  if (data.length <= 1) return;

  const interval = setInterval(() => {
    // Vérifie la longueur réelle du tableau étendu
    const totalItems = loopedData.length;

    // Calcul du prochain index
    let nextIndex = currentIndex + 1;

    // Si on atteint la fin → on repart au milieu (boucle infinie)
    if (nextIndex >= totalItems) {
      nextIndex = data.length; // repositionne au "milieu"
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: false });
    } else {
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    }

    setCurrentIndex(nextIndex);
  }, autoScrollInterval);

  return () => clearInterval(interval);
});



  const handleMomentumScrollEnd = (event: any) => {
    const newIndex = Math.round(
      event.nativeEvent.contentOffset.x / event.nativeEvent.layoutMeasurement.width
    );
    const realIndex = newIndex % data.length + data.length; // toujours au "milieu"
    setCurrentIndex(realIndex);

    // Réinitialisation invisible pour la boucle infinie
    if (newIndex <= data.length - 1 || newIndex >= data.length * 2) {
      flatListRef.current?.scrollToIndex({ index: realIndex, animated: false });
    }
  };

  return (
    <FlatList
      ref={flatListRef}
      data={loopedData}
      removeClippedSubviews
      initialNumToRender={3}
      maxToRenderPerBatch={3}
      windowSize={2}
      renderItem={renderItem}
      keyExtractor={(item, index) => keyExtractor(item) + '_' + index}
      horizontal={horizontal}
      showsHorizontalScrollIndicator={false}
      pagingEnabled
      style={style}
      onMomentumScrollEnd={handleMomentumScrollEnd}
      getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
    />
  );
}
