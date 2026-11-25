import React from 'react';
import {Text,View} from 'react-native';
import {router} from 'expo-router';
import {ActionRow,Button,Card,Screen,c,s} from '../../src/ui';
import {useApp} from '../../src/state';
export default function Today(){
 const {state,plan}=useApp();const reported=plan.filter(t=>state.activity[t.id]?.reportedAt).length;const total=plan.reduce((sum,t)=>sum+t.minutes,0);
 return <Screen scroll={false} title={`Hi, ${state.nickname} 👋`} subtitle="A few meaningful actions for your week.">
  <Card tint><Text style={s.eyebrow}>YOUR WEEKLY PLAN</Text><View style={{flexDirection:'row',alignItems:'baseline',justifyContent:'space-between'}}><Text style={[s.heading,{fontSize:22,marginBottom:3}]}>This week's actions</Text><Text style={{color:c.forest,fontWeight:'700'}}>{reported}/{plan.length}</Text></View><Text style={s.meta}>{total} of {state.budget} minutes planned · {reported} self-reported</Text><View style={{height:7,borderRadius:7,backgroundColor:'#D4E1CC',marginTop:10}}><View style={{height:7,borderRadius:7,backgroundColor:c.green,width:`${plan.length?reported/plan.length*100:0}%`}}/></View></Card>
  <Text style={[s.heading,{fontSize:21}]}>Start with one step</Text>{plan[0]?<ActionRow task={plan[0]}/>:<Text style={s.body}>Choose a cause to see suggestions.</Text>}
  <Button compact label="View weekly plan  →" onPress={()=>router.push('/weekly')}/><View style={{flex:1}}/>
  <View style={{flexDirection:'row',gap:9}}><View style={{flex:1}}><Button compact secondary label="Explore actions" onPress={()=>router.push('/(tabs)/explore')}/></View><View style={{flex:1}}><Button compact secondary label="My ripple" onPress={()=>router.push('/(tabs)/impact')}/></View></View>
 </Screen>;
}
