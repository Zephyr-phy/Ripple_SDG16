import React from 'react';
import {Text,View} from 'react-native';
import {router} from 'expo-router';
import {ActionRow,Button,Card,Screen,s} from '../../src/ui';
import {tasks} from '../../src/data';
import {useApp} from '../../src/state';
export default function Impact(){const {state}=useApp();const done=tasks.filter(t=>state.activity[t.id]?.reportedAt);const explored=tasks.filter(t=>state.activity[t.id]?.exploredAt&&!state.activity[t.id]?.reportedAt);const minutes=done.reduce((sum,t)=>sum+t.minutes,0);const recent=done.concat(explored)[0];return <Screen scroll={false} title="Your ripple" subtitle="A record of the steps you've chosen to take.">
 <View style={{flexDirection:'row',gap:9}}><View style={{flex:1}}><Card tint><Text style={[s.heading,{fontSize:28,marginBottom:1}]}>{done.length}</Text><Text style={s.meta}>actions recorded</Text></Card></View><View style={{flex:1}}><Card tint><Text style={[s.heading,{fontSize:28,marginBottom:1}]}>{minutes}</Text><Text style={s.meta}>estimated minutes</Text></Card></View></View>
 <Card><Text style={s.eyebrow}>YOUR PROGRESS</Text><Text style={[s.heading,{fontSize:21}]}>Little steps add up.</Text><Text style={s.body}>{new Set(done.map(t=>t.cause)).size} causes explored through self-reported actions.</Text><Text style={s.meta}>Stored locally · outcomes unverified</Text></Card>
 <Text style={[s.heading,{fontSize:21}]}>Recent activity</Text>{recent?<ActionRow task={recent}/>:<Text style={s.body}>Explore or record an action to see it here.</Text>}
 <View style={{flex:1}}/><Button compact label="View all activity  →" onPress={()=>router.push('/activity')}/><Button compact secondary label="Together · Demo" onPress={()=>router.push('/together')}/>
 </Screen>}
