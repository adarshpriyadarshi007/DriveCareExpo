import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Theme from '../../constants/Theme.js';

export default function RatingStars({
  rating,
  maxRating = 5,
  size = 24,
  onRatingChange,
  readonly = false,
  allowHalf = false,
  style,
}) {
  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= maxRating; i++) {
      let iconName;
      if (allowHalf && rating >= i - 0.5 && rating < i) {
        iconName = 'star-half';
      } else if (i <= rating) {
        iconName = 'star';
      } else {
        iconName = 'star-outline';
      }

      stars.push(
        <TouchableOpacity
          key={i}
          disabled={readonly}
          onPress={() => onRatingChange && onRatingChange(i)}
          style={styles.star}
          accessibilityLabel={`Rate ${i} out of ${maxRating}`}
          accessibilityRole="button"
        >
          <Ionicons
            name={iconName}
            size={size}
            color={iconName !== 'star-outline' ? Theme.primaryColor : Theme.mutedTextColor}
          />
        </TouchableOpacity>
      );
    }
    return stars;
  };

  return (
    <View style={[styles.container, style]}>
      {renderStars()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    marginHorizontal: Theme.spacingXs,
  },
});