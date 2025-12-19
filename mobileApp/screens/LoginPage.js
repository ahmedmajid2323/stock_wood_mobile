/* eslint-disable jsx-quotes */
/* eslint-disable comma-dangle */
/* eslint-disable no-trailing-spaces */
/* eslint-disable prettier/prettier */
/* eslint-disable react-native/no-inline-styles */
import {Alert, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import React, {useContext, useState} from 'react';
import CheckBox from '@react-native-community/checkbox';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GlobalStateContext } from '../globaleState';
import axiosMobile from '../axios';

const LoginPage = ({navigation}) => {

  const { setCurrentUser , setCurrentToken } = useContext(GlobalStateContext)

  const [toggle_checkbox, setToggle_checkbox] = useState(false);
  const [login_info , setLogin_info] = useState({
    email:'',
    password:''
  })

  const setData_storage = async (key , item)=>{
    try {
      await AsyncStorage.setItem(key , item)
    }catch (error) {
      console.log('error while storing in AsyncStorage ',error);
    }
  }

  const handleLogin = ()=>{

    axiosMobile.post('/users/login_user' , login_info)
    .then((response)=>{
      setCurrentUser(response.data.user)
      setData_storage('token' , response.data.token)
      setCurrentToken(response.data.token)
      navigation.navigate('bienvenueTabs')
    })
    .catch((err)=>{
      if (err.response) {
        // Server responded with a status other than 200 range
        console.log('Error message:', err.response.data.message);
        console.log('Status code:', err.response.status);
        Alert.alert('warning' , `${err.response.data.message}` ,
          [
            {text: 'OK' }
          ],
          { cancelable: true }
        ) 
      } else if (err.request) {
        console.log('Request was made but no response received:', err.request);
      } else {
        console.log('Something happened in setting up the request', err.message);
    }
    })
  }

  return (
    <View style={styles.screen}>
      <Image
        style={styles.stretch}
        source={require('../assets/images/login.png')}
      />
      <View style={styles.form}>

        <Text style={styles.text}>LOGIN</Text>

        <View style={{marginBottom: 20}}>
          <Text style={{color: 'white', fontSize: 18, marginBottom: 10}}>
            Email
          </Text>
          <TextInput keyboardType='email-address'
           onChangeText={
            (text)=>{setLogin_info
              (prevstate=>({...prevstate,email: text}))
            }
          }
          value={login_info.email} style={styles.input} />
        </View>

        <View>
          <Text style={{color: 'white', fontSize: 18, marginBottom: 10}}>
            Mot de passe
          </Text>
          <TextInput onChangeText={
            (text)=>{setLogin_info
              (prevstate=>({...prevstate,password: text}))
            }
          }
          value={login_info.password} style={styles.input} />
        </View>

        <View style={styles.remeberme}>
          <CheckBox
            value={toggle_checkbox}
            onValueChange={value => setToggle_checkbox(value)}
            tintColors={{ true: '#BA68C8', false: '#BA68C8' }}
          />
          <Text style={styles.label}>Se souvenir de moi</Text>
        </View>

        <Pressable onPress={handleLogin}
        style={styles.login}
        android_ripple={{color: ''}} >
          <Text style={{color:'white', fontSize:17}}>Login</Text>
        </Pressable>

        <View style={{marginTop:50, alignItems: 'center'}}>
          <Text style={{color:'white',fontSize:16}}>
            Powered by {'\n'}</Text>
          <Image style={{width: 100, marginTop: 10 }}
          source={require('../assets/images/logo.png')} />
        </View>
        

      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    padding: 15,
    width: 300,
    backgroundColor: 'white',
    borderRadius: 5,
  },
  screen: {
    backgroundColor: '#101540',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stretch: {
    width: 410,
    height: 528,
    zIndex: 0,
  },
  form: {
    zIndex: 1,
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
  },
  text: {
    fontSize: 37,
    fontFamily: 'Poppins-Black',
    color: '#BA68C8',
  },
  remeberme: {
    marginTop: 20,
    flexDirection: 'row',
    marginRight: 110
  },
  label: {
    margin: 3,
    fontSize: 18,
    fontStyle: 'Poppins-Black',
    color: 'white',
  },
  login: {
    marginTop: 20,
    width: '100%',
    backgroundColor: '#BA68C8',
    alignItems: 'center',
    padding: 15,
    borderRadius: 20
  },
});

export default LoginPage;
