import React from 'react';
import {Image,Text} from 'react-native';
import {router} from 'expo-router';
import {Button,Card,Screen,s,TaskCard} from '../../src/ui';
import {tasks} from '../../src/data';

export default function Community(){
 const ideas=tasks.filter(task=>['community','organise','clean'].includes(task.id));
 return <Screen title="Community" subtitle="Find a small way to connect with people around you.">
  <Card tint><Image source={require('../../assets/action-community.png')} resizeMode="cover" accessibilityLabel="Illustration of neighbours at a community gathering" style={{width:'100%',height:185,borderRadius:16,marginBottom:16}}/><Text style={s.eyebrow}>TOGETHER, ONE STEP AT A TIME</Text><Text style={s.heading}>A more connected neighbourhood</Text><Text style={s.body}>Explore ideas for meeting neighbours or supporting a local group. The examples below are not live events or verified opportunities.</Text></Card>
  <Text style={s.heading}>Ideas to explore</Text>{ideas.map(task=><TaskCard key={task.id} task={task}/>)}
  <Button label="Explore all actions  →" onPress={()=>router.push('/(tabs)/explore')}/>
 </Screen>
}
