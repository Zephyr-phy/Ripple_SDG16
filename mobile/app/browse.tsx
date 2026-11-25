import React,{useEffect,useState} from 'react';
import {Image,Text,View} from 'react-native';
import {router,useLocalSearchParams} from 'expo-router';
import {artForTask,Button,Card,Screen,c,s} from '../src/ui';
import {tasks} from '../src/data';
import {useApp} from '../src/state';
export default function Browse(){
 const {cause='All',q='',scope=''}=useLocalSearchParams<{cause?:string;q?:string;scope?:string}>();const {state,update}=useApp();const [index,setIndex]=useState(0);
 const found=tasks.filter(t=>(scope==='community'?['community','organise','clean'].includes(t.id):cause==='All'||t.cause===cause)&&`${t.title} ${t.description} ${t.cause}`.toLowerCase().includes(q.toLowerCase()));
 useEffect(()=>setIndex(0),[cause,q,scope]);const task=found[Math.min(index,found.length-1)];const art=task&&artForTask(task.id);const saved=!!task&&state.saved.includes(task.id);
 return <Screen scroll={false} back title={scope==='community'?'Community ideas':cause==='All'?'All actions':`${cause} actions`} subtitle={`${found.length} sample actions · tap through each idea`}>
  {task?<><Text style={s.meta}>{index+1} of {found.length}</Text><Card>{art&&<Image source={art} resizeMode="cover" style={{height:130,width:'100%',borderRadius:14,marginBottom:12}}/>}<Text style={s.eyebrow}>{task.cause.toUpperCase()} · {task.minutes} MIN · {task.mode.toUpperCase()}</Text><Text style={[s.heading,{fontSize:22,lineHeight:27}]}>{task.title}</Text><Text style={s.body}>{task.description}</Text></Card>
  <View style={{flexDirection:'row',gap:8}}><View style={{flex:1}}><Button compact secondary label="← Previous" onPress={()=>setIndex(Math.max(0,index-1))}/></View><View style={{flex:1}}><Button compact secondary label="Next →" onPress={()=>setIndex(Math.min(found.length-1,index+1))}/></View></View><View style={{flex:1}}/>
  <View style={{flexDirection:'row',gap:8}}><View style={{flex:1}}><Button compact secondary label={saved?'♥ Saved':'♡ Save'} onPress={()=>update(current=>({...current,saved:saved?current.saved.filter(x=>x!==task.id):[...current.saved,task.id]}))}/></View><View style={{flex:2}}><Button compact label="View action  →" onPress={()=>router.push(`/tasks/${task.id}`)}/></View></View></>:<Text style={s.body}>No actions match this search.</Text>}
 </Screen>;
}
