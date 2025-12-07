import { View, Text, StyleSheet } from 'react-native';

interface HelloWorldProps {
  name?: string;
}

export const HelloWorld = ({ name = 'World' }: HelloWorldProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text} numberOfLines={1} ellipsizeMode='tail'>Lorem Ipsum Axis Alem Hello, {name}!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
  },
  text: {
    fontSize: 24,
    color: '#000000',
  },
});
