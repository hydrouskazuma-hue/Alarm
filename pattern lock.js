import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { GestureHandler } from 'react-native-gesture-handler';

const PatternLock = ({ onSuccess }) => {
  const [path, setPath] = useState([]);
  const correctPattern = [0, 1, 2, 3]; // Simple 4-dot pattern (customize)

  const handleDotPress = (dotIndex) => {
    const newPath = [...path, dotIndex];
    setPath(newPath);

    if (newPath.length === correctPattern.length) {
      if (JSON.stringify(newPath) === JSON.stringify(correctPattern)) {
        onSuccess();
      } else {
        setPath([]); // Reset on wrong pattern
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Draw your pattern to stop alarm</Text>
      <View style={styles.grid}>
        {[...Array(9)].map((_, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.dot,
              path.includes(index) && styles.dotActive,
            ]}
            onPress={() => handleDotPress(index)}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  grid: {
    width: 300,
    height: 300,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dot: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ddd',
    margin: 10,
  },
  dotActive: {
    backgroundColor: '#6200ee',
  },
});
