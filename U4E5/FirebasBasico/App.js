import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,TextInput,Button,FlatList,TouchableOpacity } from 'react-native';
import { useState,useEffect } from 'react';
import {collection,addDoc, getDocs,deleteDoc,updateDoc,doc} from 'firebase/firestore';
import {db} from './firebase'

export default function App() {
  const [name,setname]=useState('');
  const [users,setusers]=useState([]);
  const [edicion,setedicion]=useState(null);


  useEffect(()=>{
    fetchUsers();
  },[]);

    const fetchUsers=async()=>{
      const querySnapshot =await getDocs(collection(db,'users'));
      const userList =querySnapshot.docs.map(doc=>({...doc.data(), id: doc.id}));
      setusers(userList);
    };

  const addUser=async ()=>{
    if(name.trim()){
      await addDoc(collection(db,'users'),{name});
      setname('');
      fetchUsers();
    }
  };
  const updateUser=async()=>{
    if(edicion && name.trim()){
      const userDoc=doc(db,'users',edicion);
      await updateDoc(userDoc,{name});
      setname('');
      setedicion(null);
      fetchUsers();
    }
  };
  const deleteUser=async(id)=>{
    await deleteDoc(doc(db,'users',id));
    fetchUsers();
  };
  const startedicion=(user)=>{
   setname(user.name);
   setedicion(user.id);
  }
  return (
    <View style={styles.container}>
      <TextInput
      style={styles.input}
      placeholder='Ingresa el nombre'
      value={name}
      onChangeText={setname}
      />
      <Button title={edicion? "actualizar":"Añadir"} onPress={edicion ? updateUser:addUser}/>
      <FlatList
        data={users}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text style={styles.item}>{item.name}</Text>
            <View style={styles.buttons}>
              <Button title="Edit" onPress={() => startedicion(item)} />
              <Button title="Delete" onPress={() => deleteUser(item.id)} />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 20,
    paddingTop: 55, // Evita que el contenido quede debajo de la barra superior en iOS
  },
  input: {
    height: 44,
    borderColor: '#D1D1D6',
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#000000',
    width: '100%',
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginVertical: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    fontSize: 17,
    color: '#1C1C1E',
    minHeight: 44, // Permite que crezca si el texto es largo sin recortarse
    overflow: 'hidden',
  },
});