import React,{useState} from 'react';
import {Image,Pressable,Text,View} from 'react-native';
import {Card,Screen,c,s} from '../../src/ui';
import {tasks} from '../../src/data';
import {useApp} from '../../src/state';

export default function Impact(){
 const {state}=useApp();const [together,setTogether]=useState(false);
 const done=tasks.filter(task=>state.activity[task.id]?.reportedAt);
 const explored=tasks.filter(task=>state.activity[task.id]?.exploredAt&&!state.activity[task.id]?.reportedAt);
 const minutes=done.reduce((sum,task)=>sum+task.minutes,0);
 return <Screen title="Your ripple" subtitle="A record of the steps you've chosen to take.">
  <View style={{flexDirection:'row',padding:4,borderRadius:26,borderWidth:1,borderColor:c.line,backgroundColor:c.paper,marginBottom:19}}>
   {([false,true] as const).map(value=><Pressable key={String(value)} accessibilityRole="button" accessibilityState={{selected:together===value}} onPress={()=>setTogether(value)} style={{flex:1,padding:11,borderRadius:23,backgroundColor:together===value?c.green:'transparent',alignItems:'center'}}><Text style={{color:together===value?c.paper:c.forest,fontWeight:'700'}}>{value?'Together · Demo':'My Ripple'}</Text></Pressable>)}
  </View>
  {together?<Card tint><Image source={require('../../assets/action-community.png')} resizeMode="cover" style={{width:'100%',height:160,borderRadius:16,marginBottom:14}}/><Text style={s.eyebrow}>FUTURE VISION</Text><Text style={s.heading}>Change grows together.</Text><Text style={s.body}>Collective impact needs trusted partners and verified reporting. This demo does not have participant totals or measured community outcomes.</Text><Text style={s.meta}>No collective statistics are shown until the data can be verified.</Text></Card>
  :<><View style={{flexDirection:'row',gap:10,marginBottom:4}}><View style={{flex:1}}><Card tint><Text style={[s.heading,{fontSize:30}]}>{done.length}</Text><Text style={s.meta}>actions recorded</Text></Card></View><View style={{flex:1}}><Card tint><Text style={[s.heading,{fontSize:30}]}>{minutes}</Text><Text style={s.meta}>estimated minutes</Text></Card></View></View>
   <Card><Text style={s.eyebrow}>YOUR PROGRESS</Text><Text style={s.heading}>Little steps add up.</Text><Text style={s.body}>{new Set(done.map(task=>task.cause)).size} causes explored through self-reported actions.</Text><Text style={s.meta}>Activity is stored locally and outcomes are not independently verified.</Text></Card>
   <Text style={s.heading}>Recent activity</Text>{done.concat(explored).map(task=><Card key={task.id}><Text style={[s.heading,{fontSize:20}]}>{task.title}</Text><Text style={s.meta}>{state.activity[task.id].reportedAt?'Self-reported':'Explored'} · no verified outcome</Text></Card>)}{!done.length&&!explored.length&&<Card><Text style={s.body}>Your activity will appear here after you explore or record an action.</Text></Card>}
  </>}
 </Screen>
}
