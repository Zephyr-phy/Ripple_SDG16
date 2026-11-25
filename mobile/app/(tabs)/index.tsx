import React from 'react';
import {Image,Text,View} from 'react-native';
import {router} from 'expo-router';
import {Button,Card,Screen,c,s,TaskCard} from '../../src/ui';
import {useApp} from '../../src/state';

export default function Today(){
 const {state,plan,update}=useApp();
 const reported=Object.values(state.activity).filter(a=>a.reportedAt).length;
 const total=plan.reduce((sum,task)=>sum+task.minutes,0);
 return <Screen title={`Hi, ${state.nickname} 👋`} subtitle="A few simple, meaningful actions for your week.">
  <Card tint><Text style={s.eyebrow}>YOUR WEEKLY PLAN</Text><Text style={s.heading}>This week's actions</Text><Text style={s.body}>{total} of {state.budget} minutes planned · {plan.length} sample actions</Text><View style={{height:9,borderRadius:9,backgroundColor:'#D4E1CC',overflow:'hidden'}}><View style={{width:`${Math.min(100,plan.length?reported/plan.length*100:0)}%`,height:9,backgroundColor:c.green}}/></View><Text style={[s.meta,{marginTop:9}]}>{reported} self-reported actions recorded on this device</Text></Card>
  {plan.length?plan.map(task=><TaskCard key={task.id} task={task}/>):<Card><Text style={s.body}>No actions match your current choices. Try another cause or explore all sample actions.</Text><Button label="Adjust interests" onPress={()=>router.push('/(tabs)/you')}/></Card>}
  <Button label="Explore more actions  →" onPress={()=>router.push('/(tabs)/explore')}/>
  <Button label="Refresh suggestions" secondary onPress={()=>update(current=>({...current,refresh:current.refresh+1}))}/>
  <View style={{height:16}}/><Card tint><Text style={s.eyebrow}>YOUR WHY</Text><Text style={s.heading}>Small actions, shared hopes.</Text><Text style={s.body}>Start with something manageable. Ripple records what you choose to do, while real-world outcomes still need independent verification.</Text><Image source={require('../../assets/action-community.png')} resizeMode="cover" style={{width:'100%',height:130,borderRadius:16,marginTop:2}}/><Button label="View my activity  →" secondary onPress={()=>router.push('/(tabs)/impact')}/></Card>
 </Screen>
}
