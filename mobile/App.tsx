import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Watercolor from './src/Watercolor';
import { palette as c } from './src/theme';

type ViewName = 'Inicio' | 'Personas' | 'Notas';
type Person = { name: string; context: string; initial: string; color: string };
const examples: Person[] = [
  { name: 'Carmen Ejemplo', context: 'Amistad · Le gusta el senderismo', initial: 'C', color: c.sage },
  { name: 'Juan Ejemplo', context: 'Conocido a través de Carmen', initial: 'J', color: c.ochre },
  { name: 'Laura Ejemplo', context: 'Amistad · Aficionada a la fotografía', initial: 'L', color: c.blush },
];

function PeopleCard({ person }: { person: Person }) {
  return <View style={s.person}>
    <View style={[s.avatar, { backgroundColor: person.color }]}><Text style={s.avatarText}>{person.initial}</Text></View>
    <View style={s.personDetails}><Text style={s.personName}>{person.name}</Text><Text style={s.small}>{person.context}</Text></View>
  </View>;
}

function Screen() {
  const [page, setPage] = useState<ViewName>('Inicio');
  const [draft, setDraft] = useState('');
  const [notes, setNotes] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const filtered = examples.filter(p => (p.name + ' ' + p.context).toLocaleLowerCase().includes(search.toLocaleLowerCase().trim()));
  const save = () => { if (!draft.trim()) return; setNotes(old => [draft.trim(), ...old]); setDraft(''); setPage('Notas'); };
  return (
    <SafeAreaView style={s.safe}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView style={s.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
          <View style={s.brandRow}><Text style={s.brand}>PeopleIKnow</Text><Text style={s.pill}>PROTOTIPO</Text></View>
          {page === 'Inicio' && <>
            <Text style={s.title}>Las personas que importan.</Text>
            <Text style={s.body}>Un pequeño lugar para recordar a quiénes conocemos y cuidar lo que nos une.</Text>
            <Watercolor />
            <View style={s.card}>
              <Text style={s.eyebrow}>CAPTURA RÁPIDA</Text>
              <Text style={s.heading}>¿A quién conociste hoy?</Text>
              <Text style={s.body}>Escribe lo que quieras recordar. La captura por voz y el reconocimiento de relaciones llegarán más adelante.</Text>
              <TextInput multiline value={draft} onChangeText={setDraft} placeholder="Hoy conocí a…" placeholderTextColor={c.muted} style={s.input} accessibilityLabel="Nota sobre una persona" />
              <Pressable accessibilityRole="button" onPress={save} disabled={!draft.trim()} style={[s.action, !draft.trim() && s.disabled]}><Text style={s.actionText}>Guardar nota de prueba</Text></Pressable>
              <Text style={s.small}>Las notas de este prototipo solo viven durante la sesión.</Text>
            </View>
            <Text style={s.heading}>Tu pequeño círculo</Text>
            {examples.slice(0, 2).map(p => <PeopleCard key={p.name} person={p} />)}
            <Text style={s.small}>Personas de ejemplo, completamente ficticias.</Text>
          </>}
          {page === 'Personas' && <>
            <Text style={s.title}>Tu círculo</Text><Text style={s.body}>Busca a las personas y el contexto que las une.</Text>
            <TextInput value={search} onChangeText={setSearch} placeholder="Buscar nombre o interés" placeholderTextColor={c.muted} style={s.search} accessibilityLabel="Buscar personas de ejemplo" />
            {filtered.length ? filtered.map(p => <PeopleCard key={p.name} person={p} />) : <Text style={s.body}>No encontramos coincidencias.</Text>}
            <Text style={s.small}>Datos de ejemplo; no se han importado contactos.</Text>
          </>}
          {page === 'Notas' && <>
            <Text style={s.title}>Momentos compartidos</Text><Text style={s.body}>Aquí aparecerán tus pequeños recuerdos e interacciones.</Text>
            {notes.length ? notes.map((note, i) => <View key={i} style={s.card}><Text style={s.eyebrow}>NOTA DE PRUEBA</Text><Text style={s.body}>{note}</Text></View>) : <View style={s.card}><Text style={s.heading}>Todavía no hay notas.</Text><Text style={s.body}>Registra una desde Inicio.</Text></View>}
            <Pressable accessibilityRole="button" onPress={() => setPage('Inicio')} style={s.action}><Text style={s.actionText}>Añadir una nota</Text></Pressable>
            <Text style={s.small}>Al cerrar la app se borran las notas de prueba.</Text>
          </>}
        </ScrollView>
        <View style={s.nav}>{(['Inicio','Personas','Notas'] as ViewName[]).map(tab => <Pressable accessibilityRole="tab" accessibilityState={{ selected: page === tab }} key={tab} onPress={() => setPage(tab)} style={[s.tab,page === tab && s.activeTab]}><Text style={[s.tabText,page === tab && s.activeText]}>{tab}</Text></Pressable>)}</View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
export default function App() { return <SafeAreaProvider><Screen /></SafeAreaProvider>; }

const s = StyleSheet.create({
  safe: {flex:1,backgroundColor:c.paper}, flex:{flex:1},
  content:{paddingHorizontal:24,paddingTop:12,paddingBottom:30,gap:14,maxWidth:580,width:'100%',alignSelf:'center'},
  brandRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:12},
  brand:{fontSize:21,fontWeight:'600',color:c.olive,letterSpacing:-.5},
  pill:{color:c.muted,fontSize:10,fontWeight:'600',letterSpacing:1.2},
  title:{fontFamily:Platform.OS==='ios'?'Georgia':undefined,fontSize:36,lineHeight:43,color:c.ink,fontWeight:'400'},
  heading:{fontSize:20,lineHeight:27,color:c.ink,fontWeight:'600'},
  body:{fontSize:16,lineHeight:23,color:c.text},
  small:{fontSize:13,lineHeight:18,color:c.muted},
  card:{padding:19,backgroundColor:c.surface,borderColor:c.border,borderWidth:1,borderRadius:22,gap:12},
  eyebrow:{fontSize:11,fontWeight:'700',letterSpacing:1.3,color:c.clay},
  input:{fontSize:16,lineHeight:22,minHeight:98,padding:14,backgroundColor:c.paper,borderWidth:1,borderColor:c.border,color:c.ink,borderRadius:12,textAlignVertical:'top'},
  search:{fontSize:16,padding:14,borderWidth:1,borderColor:c.border,borderRadius:14,backgroundColor:c.surface,color:c.ink},
  action:{backgroundColor:c.olive,borderRadius:15,paddingVertical:14,paddingHorizontal:18,minHeight:48,alignItems:'center'},
  disabled:{opacity:.55}, actionText:{fontSize:15,fontWeight:'600',color:'#FFFFFF'},
  person:{flexDirection:'row',alignItems:'center',gap:13,backgroundColor:c.surface,padding:14,borderRadius:16,borderWidth:1,borderColor:c.border},
  avatar:{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center'},avatarText:{fontFamily:Platform.OS==='ios'?'Georgia':undefined,fontSize:22,color:c.ink},
  personDetails:{flex:1,gap:3},personName:{fontSize:16,fontWeight:'600',color:c.ink},
  nav:{flexDirection:'row',padding:8,marginHorizontal:16,backgroundColor:c.surface,borderColor:c.border,borderWidth:1,borderRadius:20,marginBottom:5,gap:4},
  tab:{flex:1,minHeight:44,alignItems:'center',justifyContent:'center',borderRadius:14},activeTab:{backgroundColor:c.sage},tabText:{fontSize:14,color:c.muted},activeText:{fontWeight:'700',color:c.ink},
});
