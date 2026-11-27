import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,Button,TextInput,FlatList,Image,Alert,ScrollView } from 'react-native';
import { useState,useEffect } from 'react';
import {collection,addDoc,getDocs,deleteDoc,updateDoc,doc} from 'firebase/firestore';
import { db } from './firebase';
import * as imagePicker from 'expo-image-picker'

export default function App() {
  const [name,setname]=useState('');
  const [users,setusers]=useState([]);
  const [editar,seteditar]=useState(null);
  const [image64,setimage64]=useState(null);

  useEffect(()=>{
    fetchUsers();
  },[]);

  const fetchUsers=async ()=>{
    try{
      const querySnapshot=await getDocs(collection(db,'users2'));
      const userList=querySnapshot.docs.map(doc=>({...doc.data(),id:doc.id}));
      setusers(userList);
    }catch(e){
      console.log("Error cargando usuarios: ",e);
    }
  };

  const selectImage=async()=>{
    let result=await imagePicker.launchImageLibraryAsync({
      mediaTypes:imagePicker.MediaTypeOptions.Images,
      allowsEditing:true,
      aspect:[4,3],
      quality:0.2, //por el string bajo 1MB
      base64:true,
    });
    if(!result.canceled){
      const imageString=`data:image/jpeg;base64,${result.assets[0].base64}`;
      setimage64(imageString);
    }
  }

  const addUser=async()=>{
    if(name.trim()){
      try{
        await addDoc(collection(db,'users2'),{
          name:name,
          image64:image64
        });
        setname('');
        setimage64(null);
        fetchUsers();

      }catch(e){
        Alert.alert("Error","No se pudo guardar. Si ka imagen es High Definition se rechaza")
        console.error(e);
      }
    }else{
      Alert.alert("Atencion","Escribe un nombre");
    }
  };

  const updateUser=async()=>{
    if(editar && name.trim()){
      const userDoc=doc(db,'users2',editar);
      const updateData={name:name};
      if(image64){
        updateData.image64=image64;
      }
      await updateDoc(userDoc,updateData);
      setname('');
      setimage64(null);
      seteditar(null);
      fetchUsers();
    }
  }
  const deleteUser=async(id)=>{
    await deleteDoc(doc(db,'users2',id));
    fetchUsers();
  }
  const startEditing=async(user)=>{
   setname(user.name);
   seteditar(user.id)
  };

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Gestion de Alumnos</Text>

        <TextInput
        style={styles.input}
        placeholder='Nombre del alumno'
        value={name}
        onChangeText={setname}
        />
        <View style={styles.imageActions}>
          <Button title='1. Seleccionar foto' onPress={selectImage} color="blue"/>
          {image64 && (
            <Image source={{uri:image64}} style={styles.previewImage}/>
          )}
        </View>
        <Button
        title={editar ? "Acualizar" : " Guardar"}
        onPress={editar ? updateUser:addUser}
        color={editar?"Orange":"green"}/>
      </View>
      <FlatList
      data={users}
      keyExtractor={item=>item.id}
      style={styles.list}
      renderItem={({item})=>(
        <View style={styles.itemContainer}>
          <View style={styles.infoContainer}>
            <Text style={styles.itemText}>{item.name}</Text>
            {item.image64 ?(
              <Image source={{uri:item.image64}} style={styles.listImage}/>
            ):(
              <View style={[styles.listImage, {backgroundColor:'#ccc'}]}/>
            )}
          </View>
          <View style={styles.buttonsContainer}>
            <Button title="Editar" onPress={()=>startEditing(item)}/>
              <Button title='Borrar' onPress={()=>deleteUser(item.id)} color='red'/>
          </View>
          </View>
  )}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  formContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 3, // Sombra en Android
    shadowColor: '#000', // Sombra en iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
  },
  input: {
    height: 45,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 10,
    paddingLeft: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  imageActions: {
    alignItems: 'center',
    marginBottom: 15,
    gap: 10,
  },
  previewImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  list: {
    flex: 1,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 1,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemText: {
    fontSize: 16,
    fontWeight: '500',
    marginRight: 10,
    flex: 1, // Para que el texto no empuje la imagen fuera
  },
  listImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 5,
  },
  footer: {
    marginTop: 20,
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    marginBottom: 20,
  },
  footerText: {
    textAlign: 'center',
    marginBottom: 5,
    fontStyle: 'italic',
    color: '#666',
  },
});
