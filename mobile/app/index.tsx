import React from 'react';import {Redirect} from 'expo-router';import {Text,View} from 'react-native';import {useApp} from '../src/state';
export default function Index(){const {state,ready}=useApp();if(!ready)return <View><Text>Loading Ripple…</Text></View>;return <Redirect href={state.onboarded?'/(tabs)':'/onboarding'}/>}
