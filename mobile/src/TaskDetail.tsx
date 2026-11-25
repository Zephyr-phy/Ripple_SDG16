import React,{useState} from 'react';
import {Alert,Image,Linking,Pressable,Text,TextInput,View} from 'react-native';
import {useLocalSearchParams} from 'expo-router';
import {artForTask,Button,Card,Screen,c,s} from './ui';
import {tasks} from './data';
import {useApp} from './state';

export default function TaskDetail(){
  const {id}=useLocalSearchParams<{id:string}>();
  const task=tasks.find(t=>t.id===id);
  const {state,update}=useApp();
  const [message,setMessage]=useState('I would like to share an idea for a greener local space. A small improvement could make our neighbourhood more welcoming. Thank you for considering it.');
  if(!task)return <Screen title="Action unavailable" back><Text style={s.body}>This sample action could not be found.</Text></Screen>;
  const activity=state.activity[task.id]||{steps:[]};
  const art=artForTask(task.id);
  const saved=state.saved.includes(task.id);
  const toggleStep=(i:number)=>update(current=>{
    const prior=current.activity[task.id]||{steps:[]};
    const steps=prior.steps.includes(i)?prior.steps.filter(x=>x!==i):[...prior.steps,i];
    return {...current,activity:{...current.activity,[task.id]:{...prior,steps}}};
  });
  const explore=()=>update(current=>{
    const prior=current.activity[task.id]||{steps:[]};
    return {...current,activity:{...current.activity,[task.id]:{...prior,exploredAt:prior.exploredAt||new Date().toISOString()}}};
  });
  const record=()=>Alert.alert('Did you personally complete this action outside this app?','Self-reported only · not independently verified. Nothing will be sent.',[
    {text:'Not yet'},
    {text:'Yes, record my action',onPress:()=>update(current=>{
      const prior=current.activity[task.id]||{steps:[]};
      return {...current,activity:{...current.activity,[task.id]:{...prior,reportedAt:prior.reportedAt||new Date().toISOString()}}};
    })}
  ]);
  const undo=()=>Alert.alert('Undo this record?','Your local activity record will be updated.',[
    {text:'Cancel'},
    {text:'Undo',onPress:()=>update(current=>{
      const prior=current.activity[task.id];
      return {...current,activity:{...current.activity,[task.id]:{...prior,reportedAt:undefined}}};
    })}
  ]);
  return <Screen title={task.title} subtitle={`${task.cause} · about ${task.minutes} minutes`} back>
    {art&&<Image source={art} resizeMode="cover" accessibilityLabel="Illustration of this sample action" style={{width:'100%',height:205,borderRadius:21,marginBottom:17}}/>}
    <Card tint><Text style={s.eyebrow}>SAMPLE ACTION GUIDE</Text><Text style={s.heading}>{task.steps.length} small steps</Text><Text style={s.body}>{task.description}</Text><View style={{flexDirection:'row',gap:5,marginTop:4}}>{task.steps.map((_,i)=><View key={i} style={{flex:1,height:9,borderRadius:6,backgroundColor:activity.steps.includes(i)?c.green:'#D1DEC9'}}/>)}</View><Text style={[s.meta,{marginTop:8}]}>{activity.steps.length} of {task.steps.length} steps checked locally</Text></Card>
    <Text style={s.heading}>How to take action</Text>{task.steps.map((step,i)=><Pressable key={i} accessibilityRole="checkbox" accessibilityState={{checked:activity.steps.includes(i)}} onPress={()=>toggleStep(i)} style={{flexDirection:'row',alignItems:'center',gap:12,backgroundColor:activity.steps.includes(i)?'#EDF2E5':c.paper,borderColor:c.line,borderWidth:1,borderRadius:18,padding:15,marginBottom:10}}><View style={{width:34,height:34,borderRadius:17,backgroundColor:activity.steps.includes(i)?c.green:'#E7EDDF',alignItems:'center',justifyContent:'center'}}><Text style={{color:activity.steps.includes(i)?c.paper:c.forest,fontWeight:'700'}}>{activity.steps.includes(i)?'✓':i+1}</Text></View><Text style={[s.body,{flex:1,marginBottom:0}]}>{step}</Text></Pressable>)}
    {task.id==='park'&&<Card><Text style={s.heading}>Your message draft</Text><Text style={s.body}>Edit this example in your own words. You choose the recipient and whether to send it.</Text><TextInput accessibilityLabel="Email draft" multiline value={message} onChangeText={setMessage} style={{minHeight:145,borderWidth:1,borderColor:c.line,borderRadius:14,padding:13,textAlignVertical:'top',fontSize:15,lineHeight:22,color:c.ink}}/><Button label="Open email draft  →" onPress={()=>Linking.openURL(`mailto:?subject=${encodeURIComponent('Idea for a greener local space')}&body=${encodeURIComponent(message)}`).catch(()=>Alert.alert('No email app found','You can copy your draft into an email app.'))}/></Card>}
    <Card tint><Text style={s.heading}>Why it matters</Text><Text style={s.body}>Small contributions can help start a conversation. Ripple has not verified an organiser, an event or a real-world outcome for this example.</Text></Card>
    <Button label={saved?'Remove saved action':'Save for later'} secondary onPress={()=>update(current=>({...current,saved:saved?current.saved.filter(x=>x!==task.id):[...current.saved,task.id]}))}/>
    <Button label="Mark as explored" secondary onPress={explore}/>
    {activity.reportedAt?<Button label="Undo self-report" onPress={undo}/>:<Button label="I did this action" onPress={record}/>}
  </Screen>;
}
