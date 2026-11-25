import React from 'react';
import {Alert,Text} from 'react-native';
import {useLocalSearchParams} from 'expo-router';
import {Button,Card,Screen,s} from './ui';
import {tasks} from './data';
import {useApp} from './state';

export default function TaskDetail(){
  const {id}=useLocalSearchParams<{id:string}>();
  const task=tasks.find(t=>t.id===id);
  const {state,update}=useApp();
  if(!task)return <Screen title="Action unavailable" back><Text style={s.body}>This sample action could not be found.</Text></Screen>;
  const activity=state.activity[task.id]||{steps:[]};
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
  return <Screen title={task.title} back>
    <Text style={s.meta}>{task.cause} · {task.minutes} min · Example · Not live</Text>
    <Card><Text style={s.heading}>Why it matters</Text><Text style={s.body}>{task.description} This is an illustrative way to explore a wider community goal, not a measured outcome.</Text></Card>
    <Card><Text style={s.heading}>What you'll do</Text>{task.steps.map((step,i)=><Button key={i} secondary label={`${activity.steps.includes(i)?'✓':'○'} ${step}`} onPress={()=>toggleStep(i)}/>)}</Card>
    <Card><Text style={s.heading}>Organiser & source</Text><Text style={s.body}>Illustrative example · no verified organiser or official link.</Text></Card>
    <Button label={saved?'Remove saved action':'Save for later'} secondary onPress={()=>update(current=>({...current,saved:saved?current.saved.filter(x=>x!==task.id):[...current.saved,task.id]}))}/>
    <Button label="Mark as explored" secondary onPress={explore}/>
    {activity.reportedAt?<Button label="Undo self-report" onPress={undo}/>:<Button label="I did this action" onPress={record}/>}
  </Screen>;
}
