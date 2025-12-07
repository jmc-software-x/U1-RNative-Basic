import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { HelloWorld, Counter } from './src/presentation/screens';
import { PaperProvider } from 'react-native-paper';
import Ionicons from '@react-native-vector-icons/ionicons';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';

const iconRender = (props: any) => {
  // Si el nombre empieza con "fa-", usa FontAwesome6
  if (props.name?.startsWith('fa-')) {
    const iconName = props.name.replace('fa-', '');
    return <FontAwesome6 {...props} name={iconName} iconStyle="solid" />;
  }
  // Si no, usa Ionicons por defecto
  return <Ionicons {...props} />;
};

export const App = () => {
  return (
    <PaperProvider
      settings={{icon: iconRender}}
    >
      <SafeAreaView style={{ flex: 1 }}>
        {/* <HelloWorld name="World iOS" /> */}
        <Counter />
      </SafeAreaView>
    </PaperProvider>
  )
}
