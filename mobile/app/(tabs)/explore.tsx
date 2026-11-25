import React,{useState} from 'react';
import {Pressable,ScrollView,Text,TextInput,View} from 'react-native';
import {Button,Screen,c,s,TaskCard} from '../../src/ui';
import {causes,Cause,tasks} from '../../src/data';

function Chip({label,selected,onPress}:{label:string;selected:boolean;onPress:()=>void}){return <Pressable accessibilityRole="button" accessibilityState={{selected}} onPress={onPress} style={{paddingHorizontal:16,paddingVertical:10,borderRadius:24,backgroundColor:selected?c.green:'#EAF0DF',marginRight:8,marginBottom:7}}><Text style={{color:selected?c.paper:c.forest,fontWeight:'700',fontSize:13}}>{label}</Text></Pressable>}
export default function Explore(){
 const [q,setQ]=useState('');const [cause,setCause]=useState<Cause|'All'>('All');const [minutes,setMinutes]=useState(99);const [mode,setMode]=useState('Any');
 const filtered=tasks.filter(task=>(cause==='All'||task.cause===cause)&&task.minutes<=minutes&&(mode==='Any'||task.mode===mode)&&`${task.title} ${task.description} ${task.cause}`.toLowerCase().includes(q.toLowerCase()));
 return <Screen title="Explore actions" subtitle="Find a small step that fits your time and interests.">
  <TextInput accessibilityLabel="Search actions" placeholder="Search actions or causes" placeholderTextColor={c.muted} value={q} onChangeText={setQ} style={{backgroundColor:c.paper,borderColor:c.line,borderWidth:1,borderRadius:19,padding:16,marginBottom:16,fontSize:16,color:c.ink}}/>
  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginBottom:2}}><View style={{flexDirection:'row'}}>{(['All',...causes] as const).map(item=><Chip key={item} label={item} selected={cause===item} onPress={()=>setCause(item)}/>)}</View></ScrollView>
  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginBottom:2}}><View style={{flexDirection:'row'}}>{[5,10,99].map(item=><Chip key={item} label={item===99?'Any time':`≤ ${item} min`} selected={minutes===item} onPress={()=>setMinutes(item)}/>)}</View></ScrollView>
  <View style={{flexDirection:'row',marginBottom:17}}>{['Any','Online','Offline'].map(item=><Chip key={item} label={item==='Offline'?'Local':item} selected={mode===item} onPress={()=>setMode(item)}/>)}</View>
  <Text style={s.heading}>{filtered.length} sample actions</Text>
  {filtered.map(task=><TaskCard key={task.id} task={task} featured/>)}
  {!filtered.length&&<><Text style={s.body}>No actions match these filters.</Text><Button label="Clear filters" onPress={()=>{setQ('');setCause('All');setMinutes(99);setMode('Any')}}/></>}
 </Screen>
}
