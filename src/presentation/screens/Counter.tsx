import React from 'react';
import {
  Button,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { PrimaryButton } from '../../components/shared/PrimaryButton';
import { Button as ButtonPaper } from 'react-native-paper';
import { globalStyles } from '../../theme/global.styles';
import { FAB } from 'react-native-paper';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import Ionicons from '@react-native-vector-icons/ionicons';

export const Counter = () => {
  const [count, setCount] = React.useState(0);

  const randomNumber = () => {
    return Math.floor(Math.random() * 100);
  };

  return (
    <View style={globalStyles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="heart" size={30} color="red" />
        <Ionicons name="home-outline" size={24} color="#333" />
        <Ionicons name="search-sharp" size={28} color="#007AFF" />
        <FontAwesome6 name="github" size={32} color="#000" iconStyle="brand" />
        <FontAwesome6 name="user" size={28} color="#4CAF50" iconStyle="solid" />
        <FontAwesome6 name="star" size={26} color="#FFC107" iconStyle="solid" />
      </View>
      <Text style={globalStyles.title}>
        Counter Screen {'\n'} {Platform.OS}
      </Text>
      <Text style={styles.textCount}>{count}</Text>
      <Button title="Increase" onPress={() => setCount(count + 1)} />
      <ButtonPaper mode="contained" onPress={() => setCount(count - 1)}>
        Decrease
      </ButtonPaper>
      <PrimaryButton label="Random" onPress={() => setCount(randomNumber())} />
      <FAB
        label="reset"
        icon="fa-arrow-rotate-right"
        style={styles.fab}
        onPress={() => {
          setCount(0);
          console.log('Pressed');
        }}
      />
      <FAB
        icon="refresh-circle"
        style={styles.fab_left}
        onPress={() => {
          setCount(0);
          console.log('Pressed');
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    color: '#000000',
  },
  textCount: {
    fontSize: 30,
    color: '#333333',
    marginVertical: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
  fab_left: {
    position: 'absolute',
    margin: 16,
    left: 0,
    bottom: 0,
  },
});
