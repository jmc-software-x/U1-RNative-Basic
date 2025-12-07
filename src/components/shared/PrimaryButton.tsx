import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

interface PrimaryButtonProps {
  label: string;
  onPress?: () => void;
  onLongPress?: () => void;
}

export const PrimaryButton = ({
  label,
  onPress,
  onLongPress,
}: PrimaryButtonProps) => {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.primaryBtn,
        pressed && styles.primaryBtnPressed,
      ]}
      onPress={() => onPress && onPress()}
      onLongPress={() => onLongPress && onLongPress()}
    >
      <Text style={styles.btnText}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  btnText: {
    fontSize: 20,
    color: '#ffffff',
    marginVertical: 8,
  },
  primaryBtn: {
    marginVertical: 8,
    padding: 6,
    backgroundColor: Platform.OS === 'ios' ? '#007aff' : '#2196f3',
    borderRadius: 4,
    width: '40%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryBtnPressed: {
    backgroundColor: Platform.OS === 'ios' ? '#0051a8' : '#1769aa',
  },
});
