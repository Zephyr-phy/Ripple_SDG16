import React,{useState} from 'react';
import {Pressable,Text,TextInput,View} from 'react-native';
import {router} from 'expo-router';
import {ActionRow,Button,Screen,c,s} from '../../src/ui';
import {causes,Cause,tasks} from '../../src/data';
export default function Explore(){
 const [q,setQ]=useState('');const [cause,setCause]=useState<Cause|'All'>('All');
 const filtered=tasks.filter(t=>(cause==='All'||t.cause===cause)&&`${t.title} ${t.description} ${t.cause}`.toLowerCase().includes(q.toLowerCase()));
 const browse=()=>router.push({pathname:'/browse',params:{cause,q}});
 return <Screen scroll={false} title="Explore actions" subtitle="Choose a cause or find a small step.">
  <TextInput accessibilityLabel="Search actions" returnKeyType="search" onSubmitEditing={browse} placeholder="Search actions or causes" placeholderTextColor={c.muted} value={q} onChangeText={setQ} style={{backgroundColor:c.paper,borderColor:c.line,borderWidth:1,borderRadius:18,padding:13,marginBottom:12,fontSize:15,color:c.ink}}/>
  <View style={{flexDirection:'row',flexWrap:'wrap',gap:7,marginBottom:13}}>{(['All',...causes] as const).map(item=><Pressable key={item} accessibilityRole="button" accessibilityState={{selected:cause===item}} onPress={()=>setCause(item)} style={{backgroundColor:cause===item?c.green:'#EAF0DF',borderRadius:20,paddingHorizontal:12,paddingVertical:8}}><Text style={{color:cause===item?c.paper:c.forest,fontWeight:'700',fontSize:12}}>{item}</Text></Pressable>)}</View>
  <Text style={[s.heading,{fontSize:21}]}>{filtered.length} sample actions</Text>{filtered.slice(0,2).map(t=><ActionRow key={t.id} task={t}/>)}
  {!filtered.length&&<Text style={s.body}>No actions match. Try another cause or search.</Text>}<View style={{flex:1}}/>
  <Button label={`Browse ${filtered.length} actions  →`} compact onPress={browse}/>
 </Screen>;
}
