import React from 'react';
import {Image,Text,View} from 'react-native';
import {router} from 'expo-router';
import {ActionRow,Button,Screen,s} from '../../src/ui';
import {tasks} from '../../src/data';
export default function Community(){const ideas=tasks.filter(t=>['community','organise','clean'].includes(t.id));return <Screen scroll={false} title="Community" subtitle="Small ways to connect with people nearby.">
 <Image source={require('../../assets/action-community.png')} resizeMode="cover" style={{height:135,width:'100%',borderRadius:18,marginBottom:12}}/>
 <Text style={s.eyebrow}>TOGETHER, ONE STEP AT A TIME</Text><Text style={[s.heading,{fontSize:22}]}>A more connected neighbourhood</Text>
 <Text style={s.body}>Explore sample ideas for meeting neighbours and helping a local group.</Text>
 {ideas.slice(0,2).map(t=><ActionRow key={t.id} task={t}/>)}<View style={{flex:1}}/>
 <Button compact label="View all community ideas  →" onPress={()=>router.push({pathname:'/browse',params:{scope:'community'}})}/>
 </Screen>}
