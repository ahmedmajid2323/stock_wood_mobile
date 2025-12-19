/* eslint-disable jsx-quotes */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
/* eslint-disable quotes */
/* eslint-disable comma-dangle */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react/jsx-no-undef */
/* eslint-disable semi */
/* eslint-disable no-trailing-spaces */
/* eslint-disable prettier/prettier */
import { useContext, useState } from 'react';
import { View, Text , StyleSheet, Pressable, Modal, Alert} from 'react-native'
import { ScrollView, TextInput } from 'react-native-gesture-handler';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Modal1 from './Modal1';
import Modal2 from './Modal2';
import { GlobalStateLivraison } from './liv_comState';
import Modal3 from './Modal3';

export default function Creation({navigation}) {

    const {information_livreur , setIformation_livreur, setId_commande} = useContext(GlobalStateLivraison)

    const [inf_client , setInf_client] = useState(false)
    const [inf_livraison , setInf_livraison] = useState(false)
    const [inf_produit , setInf_produit] = useState(false)

    const onPresssOui = ()=>{
        setId_commande('')
        navigation.navigate('add')
    }

    const goback = ()=>{
        Alert.alert('WARNING' , `Quitter la creation du bon de livraison ?` ,
            [
              {text: 'OUI' , onPress :onPresssOui} ,
              {text: 'NON'}  
            ],
            { cancelable: true }
          )
    }

  return (
    <>
    <View style={styles.top}>
        { !inf_client ?
            <Pressable onPress={goback}
         style={styles.iconBox}>
            <FontAwesome5 style={styles.icon}  name={'arrow-left'} />
        </Pressable> : null
        }
        <View style={ !inf_client ? styles.title : styles.titleHide}>
            <Text style={styles.title1}>Creation de </Text>
            <Text style={styles.title2}>Bon de livraison</Text>
        </View>
    </View>
    <View style={styles.bottom}>
        <View style={{alignItems:'center'}}>
            <Text style={styles.title2}>Ajouter les informations{'\n'}</Text>
        </View>
        
        <View>
            <Text style={{color:'#BA68C8' ,fontSize:20, marginBottom: 5}}>Informations du livreur</Text>

            <TextInput
             onChangeText={(text)=>{setIformation_livreur(prev =>({...prev,nom : text}))}}
             value={information_livreur.nom}
             style={styles.input} placeholder='nom complet'/>

            <TextInput
             onChangeText={(text)=>{setIformation_livreur(prev=>({...prev, tel: text}))}}
             value={information_livreur.tel} keyboardType='numeric'
             style={styles.input} placeholder='Num de tel'/>

            <TextInput
             onChangeText={(text)=>{setIformation_livreur(prev=>({...prev, email: text}))}}
             value={information_livreur.email}
             style={styles.input} placeholder='email '/>
        </View>
        <Pressable onPress={()=>setInf_client(true)}
        style={styles.creer}> 
        <FontAwesome5 name={'arrow-right'}
        style={{fontFamily:'Lato-Black',fontSize:20,color:'white'}}/>
        </Pressable>
       
    </View>

    <Modal1
    titre='ajouter les informations'
    visibility={inf_client} 
    setThisModalOff = {()=>setInf_client(false)}
    setTheLivraisonModalOn = {()=>setInf_livraison(true)}
    />

    <Modal2
    visibility = {inf_livraison}
    setThisModalOff = {()=>setInf_livraison(false)}
    setProductModalOn = {()=>setInf_produit(true)}
    />

    <Modal3
    visibility={inf_produit}
    setThisModalOff = {()=>setInf_produit(false)}
    />

    </>
  )
}

const styles = StyleSheet.create({
modalshow:{
    justifyContent:'flex-end',
    flex: 1
},
input:{
    borderWidth: 1 ,
    borderColor:'lightgray',
    borderRadius: 10,
    padding: 15,
    marginBottom: 30,
    color:'black',
    fontWeight: '600'
},
inputBlock:{
    flexDirection:'row',
    gap: 5,
},
inputBox:{
    borderWidth: 1 ,
    borderColor:'lightgray',
    borderRadius: 10,
    padding: 15,
    color:'black',
    fontWeight: '600',
    width:'32.4%'
},
inputBox1:{
    borderWidth: 1 ,
    borderColor:'lightgray',
    borderRadius: 10,
    padding: 15,
    color:'black',
    fontWeight: '600',
    width:'49%'
},
inputBox2:{
    borderWidth: 1 ,
    borderColor:'lightgray',
    borderRadius: 10,
    padding: 15,
    color:'black',
    fontWeight: '600',
    width:'150%'
},
creer:{
    alignItems:'center',
    padding: 15,
    marginTop: 15,
    backgroundColor:'#BA68C8',
    borderRadius: 20,
},
 top:{
    padding: 10,
    backgroundColor: "white",
    flex: 1
 },
 bottom:{
    borderTopEndRadius: 20 ,
    borderTopLeftRadius: 20 ,
    backgroundColor:'white',
    elevation: 50,
    flex: 3.5,
    padding : 20
 },
 modal:{
    borderTopEndRadius: 20 ,
    borderTopLeftRadius: 20 ,
    backgroundColor:'white',
    elevation: 50,
    width : '100%',
    height:'78.3%',
    padding : 20
 },
 icon:{
    fontSize: 20,
    color: "white",
    padding: 10
 },
 iconBox:{
    backgroundColor: '#222B45',
    width: 40,
    borderRadius: 20,
 },
 title:{
    alignItems: 'center'
 },
 titleHide:{
    alignItems: 'center',
    marginTop: 41.5
 },
 title1:{
    color: '#BA68C8',
    fontFamily: 'Inter-Bold',
    fontSize: 23,
 },
 title2:{
    color: '#222B45',
    fontFamily: 'Inter-Bold',
    fontSize: 23

 }

  });
  