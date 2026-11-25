import React from 'react';
import {Alert,Text} from 'react-native';
import {Button,Card,Screen,s} from '../src/ui';
import {tasks} from '../src/data';
import {useApp} from '../src/state';

export default function Activity(){
  const {state,update}=useApp();
  const entries=tasks.filter(t=>state.activity[t.id]?.exploredAt||state.activity[t.id]?.reportedAt);
  const remove=(id:string)=>Alert.alert('Delete this local record?','This will update your demo totals.',[
    {text:'Cancel'},
    {text:'Delete',style:'destructive',onPress:()=>update(current=>{
      const activity={...current.activity};
      delete activity[id];
      return {...current,activity};
    })}
  ]);
  return <Screen title="My activity" back>
    {entries.length?entries.map(t=><Card key={t.id}>
      <Text style={s.heading}>{t.title}</Text>
      <Text style={s.meta}>{state.activity[t.id]?.reportedAt?'Self-reported · unverified':'Explored only'}</Text>
      <Button label="Delete local record" secondary onPress={()=>remove(t.id)}/>
    </Card>):<Text style={s.body}>No activity recorded on this device yet.</Text>}
  </Screen>;
}
