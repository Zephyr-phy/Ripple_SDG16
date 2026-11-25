import React from 'react';
import {Text} from 'react-native';
import {Tabs} from 'expo-router';
import {c} from '../../src/ui';
import {NavIcon} from '../../src/vector';

const icon=(name:'home'|'explore'|'impact'|'community'|'profile')=>(props:{color:unknown})=><NavIcon name={name} color={typeof props.color==='string'?props.color:c.forest}/>;
export default function TabsLayout(){return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:c.forest,tabBarInactiveTintColor:c.muted,tabBarStyle:{backgroundColor:c.paper,height:76,paddingTop:7,paddingBottom:12,borderTopColor:c.line},tabBarLabelStyle:{fontSize:11,fontWeight:'700'}}}>
 <Tabs.Screen name="index" options={{title:'Home',tabBarIcon:icon('home')}}/>
 <Tabs.Screen name="explore" options={{title:'Explore',tabBarIcon:icon('explore')}}/>
 <Tabs.Screen name="impact" options={{title:'Impact',tabBarIcon:icon('impact')}}/>
 <Tabs.Screen name="community" options={{title:'Community',tabBarIcon:icon('community')}}/>
 <Tabs.Screen name="you" options={{title:'Profile',tabBarIcon:icon('profile')}}/>
 </Tabs>}
