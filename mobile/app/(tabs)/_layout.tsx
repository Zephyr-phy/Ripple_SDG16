import React from 'react';
import {Text} from 'react-native';
import {Tabs} from 'expo-router';
import {c} from '../../src/ui';

const icon=(symbol:string)=>(props:{color:unknown})=><Text style={{fontSize:23,color:typeof props.color==='string'?props.color:c.forest,lineHeight:27}}>{symbol}</Text>;
export default function TabsLayout(){return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:c.forest,tabBarInactiveTintColor:c.muted,tabBarStyle:{backgroundColor:c.paper,height:76,paddingTop:7,paddingBottom:12,borderTopColor:c.line},tabBarLabelStyle:{fontSize:11,fontWeight:'700'}}}>
 <Tabs.Screen name="index" options={{title:'Home',tabBarIcon:icon('⌂')}}/>
 <Tabs.Screen name="explore" options={{title:'Explore',tabBarIcon:icon('◇')}}/>
 <Tabs.Screen name="impact" options={{title:'Impact',tabBarIcon:icon('▥')}}/>
 <Tabs.Screen name="community" options={{title:'Community',tabBarIcon:icon('♧')}}/>
 <Tabs.Screen name="you" options={{title:'Profile',tabBarIcon:icon('♙')}}/>
 </Tabs>}
