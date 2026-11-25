import React from 'react';
import {Stack} from 'expo-router';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {Provider} from '../src/state';

export default function Layout(){
  return <SafeAreaProvider><Provider><Stack screenOptions={{headerShown:false}}/></Provider></SafeAreaProvider>;
}
