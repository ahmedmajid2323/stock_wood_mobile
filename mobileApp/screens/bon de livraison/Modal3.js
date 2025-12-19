/* eslint-disable jsx-quotes */
/*-disable jsx-quotes */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
/* eslint-disable quotes */
/* eslint-disable comma-dangle */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react/jsx-no-undef */
/* eslint-disable semi */
/* eslint-disable no-trailing-spaces */
/* eslint-disable prettier/prettier */
import { View, Text, Modal, StyleSheet, Pressable, Alert } from 'react-native'
import { ScrollView, TextInput } from 'react-native-gesture-handler';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import React, { useContext, useState } from 'react'
import { GlobalStateLivraison } from './liv_comState';
import axiosMobile from '../../axios';
import { useNavigation } from '@react-navigation/native';
import RNHTMLtoPDF from 'react-native-html-to-pdf';


export default function Modal3(props) {

  const navigation = useNavigation();

  const {setProduit , produit , setMessage_succes , id_commande , setId_commande,
        information_client , setInformation_client,
        information_livreur , setIformation_livreur,
        information_livraison, setInformation_livraison} = useContext(GlobalStateLivraison)

  const [count , setCount] = useState(1) 
  const [searchModule , setSearchModule] = useState(false) 
  const [all_products , setAll_products] = useState([])
  const [indexProduct , setIndexProduct] = useState()
  const [pdfPath, setPdfPath] = useState(null);

  function addProduct(){
    setCount(count + 1)
    setProduit(prev=>[...prev, {
      ref:'',
      quantité: 0,
      PU_HT: 0.0,
      TVA: 0.0 ,
      remise: 0.0 ,
      PU_HT_NET: 0.0  ,
      MT: 0.0 , 
    }])
  }

  const handleProductChange = (index , key , value)=>{
    const updatedProducts = produit.map((item, i) => {
      if (i === index) {
        const updatedItem = { ...item, [key]: value || 0 };
        
        // Update PU_HT_NET and MT based on new values
        const PU_HT_NET = ((100 - updatedItem.remise) * updatedItem.PU_HT) / 100;
        const MT_float = PU_HT_NET * updatedItem.quantité * (1 + updatedItem.TVA / 100);
        const MT = parseFloat(MT_float.toFixed(1));

        return { ...updatedItem, PU_HT_NET, MT };
      }
      return item;
    });
    setProduit(updatedProducts);
  }

  const searchProducts = (index)=>{
    setIndexProduct(index)
    setSearchModule(true)
    axiosMobile.get('/produits/all_stock_inf')
    .then(({data})=>{
      setAll_products(data.products)
    })
    .catch((err)=>{
      console.log("error fetching products :" , err);
    })
  }

  const removeItem = (index) =>{
    Alert.alert('Warning !', `Enlevez le produit ${produit[index].ref} ?`,
      [
        {text :'non' },
        {text :'oui' , onPress : ()=>{
          const new_produit = produit.filter((p)=>p.ref !== produit[index].ref);
          setProduit(new_produit)
        }}
      ]
    )
  }

  const handleFormSubmit = async ()=>{

    const tableRows = produit.map((item, index) => (
      `<tr key=${index}>
        <td>${item.ref}</td>
        <td>${item.nom}</td>
        <td>${item.quantité}</td>
        <td>${item.PU_HT}</td>
        <td>${item.TVA}</td>
        <td>${item.remise}</td>
        <td>${item.PU_HT_NET}</td>
        <td>${item.MT}</td>
      </tr>`
    )).join('');

    let options = {
      html: `<html>
              <head>
                <style>
                    td , th{
                        border-bottom: 1px solid black;
                        text-align: left;
                        padding: 8px;
                    }
                    table{
                        border-collapse: collapse;
                        width: 86%;
                    }

                </style>
              </head>
              <body >
                <div>

                  <div style="align-items: center; display: flex; justify-content: center">
                    <h1 style="color:purple">Bon de livraison</h1>
                  </div>

                  <div style=" display: flex;justify-content: flex-start; padding-left:7% ;padding-right:7% ;">
                    <div>
                        <strong>nom de l'entreprise</strong><br>
                        <span>address</span><br>
                        <span>address</span><br>
                        <span>Téléphone: +216 00 000 000</span>
                    </div>
                  </div><br>

                  <div style=" padding-left:7% ;padding-right:7%; margin-bottom: 40px;">
                    <div style="border-bottom: 2px solid black ;display: flex; justify-content: space-between;padding-bottom: 40px;">
                    <div style="background-color:aliceblue; padding: 10px;">
                        <span>Référence: ...</span><br>
                        <span>Date de livraison: ...</span><br>
                        <span>etc...</span><br>
                        <span>etc...</span>
                    </div>
                    <div>
                        <strong>${information_client.name}</strong><br>
                        <span>address: ${information_client.address}</span><br>
                        <span>Téléphone: +216 ${information_client.num}</span><br>
                        <span>E-mail: ${information_client.email}</span>
                    </div>
                  </div>
                </div>

                <div style="display: flex; justify-content: center; align-items: center;">
                    <table>
                        <tr>
                          <th>reference</th>
                          <th>produit</th>
                          <th>quantite</th>
                          <th>PU_HT</th>
                          <th>TVA</th>
                          <th>remise</th>
                          <th>PU_HT_NET</th>
                          <th>MT</th>
                        </tr>
                          ${tableRows}
                      </table>
                </div><br><br><br>

                <div style="padding-left:7% ;padding-right:7% ; margin-bottom: 40px;">
                    <div  style="border-bottom: 2px solid black ;padding-bottom: 40px;display: flex;justify-content: space-evenly;">
                        <div>
                            <strong>${information_livreur.nom}</strong><br>
                            <span>E-mail : ${information_livreur.email}</span><br>
                            <span>Téléphone: +216 ${information_livreur.tel}</span>
                        </div>
                        <div>
                            <strong>Signature du livreur :</strong><br><br>
                            <div style="align-items: center;display: flex; justify-content: center;"><span>......</span></div>
                        </div>
                        <div>
                            <strong>Signature du client :</strong><br><br>
                            <div style="align-items: center;display: flex; justify-content: center;"><span>......</span></div>
                        </div>
                    </div>
                </div>

                <div style="width: 70%;  padding-left:7% ;padding-right:7% ">
                    <div style="justify-content: space-between;display: flex; ">
                      <div style="padding: 20px;">
                        <strong>Siége social</strong><br>
                        <span>nom</span><br>
                        <span>address</span><br>
                        <span>address</span><br>
                        <span>information .......</span>
                      </div>
                      <div style="padding: 20px;">
                        <strong>Cordonnées</strong><br>
                        <span>E-mail : sqsq@sdqs</span><br>
                        <span>Téléphone: +216 00 000 000</span><br>
                        <span>Web: https://domaine-name.com</span>
                      </div>
                    </div>
                </div>


                </div>
              </body>
            </html> `,
      fileName: `bon de livraison n° ${String(information_livraison.numero_livraison)}`,
      directory : 'Documents',
      base64: true,
    };

    const file = await RNHTMLtoPDF.convert(options);
    const file_path = file.filePath
    setPdfPath(file.filePath);

    axiosMobile.post(`/users/bon_de_livraison/${id_commande}` ,
                    {produit , information_client , information_livreur , information_livraison, file_path })
    .then((response)=>{
      setMessage_succes('Bon de livraison a été créé en succes , svp verifier votre dossier "Documents"')
      navigation.navigate('add')
    })
    .catch((err)=>{
      console.log('error with sending request for bon de livraison', err);
    })
  }

  return (
    <>
    <Modal animationType='slide' transparent
    visible={props.visibility} >
      <View style={styles.modalshow}>
        <View style={styles.modal}>

          <View style={{alignItems:'center'}}>
              <Text style={styles.title2}>Ajouter les informations{'\n'}</Text>
          </View>

          <View>
            <Text style={{color:'#BA68C8' ,fontSize:20}}>Informations du produit{'\n'}</Text>
            <ScrollView style={{height:'55%'}}>

            {produit.map((item , i) => (
              <View key={i} >

                <Pressable onPress={()=>{removeItem(i)}}
                style={{alignItems:'flex-end',marginRight:5,marginBottom:5}}>
                  <View style={{backgroundColor:'#BA68C8',width:40,padding:5,borderRadius:10, alignItems:'center'}}>
                      <FontAwesome5 name={'minus'} style={{color:'white', fontSize:15}} />
                  </View>
                </Pressable>

              <View style={{flexDirection:'column',marginBottom:15, borderBottomWidth:1, paddingBottom:15, borderColor:'#222B45',gap:5}}>
                  <View style={styles.inputBlock}>

                      <TextInput
                      value={produit[i].ref}
                      style={styles.inputBox} editable={false} placeholder='Réf produit' />

                      <TextInput 
                      value={produit[i].quantité} 
                      editable={false} style={styles.inputBox} placeholder='Quantité' />

                      <TextInput
                      value={String(produit[i].PU_HT)}
                      editable={false} style={styles.inputBox} placeholder='PU HT' />
                  </View>
                  <View style={{flexDirection:'row', gap: 5}}>

                      <TextInput 
                      value={String(19)}
                      onChangeText={(text)=>handleProductChange( i , 'TVA' , text)}
                      keyboardType='numeric' style={styles.inputBox1} placeholder='TVA %' />

                      <TextInput
                      value={produit[i].remise}
                      onChangeText={(text)=>handleProductChange( i , 'remise' , text)}
                      keyboardType='numeric' style={styles.inputBox1} placeholder='Remise %' />
                  </View>
                  <View style={{flexDirection:'row',gap: 50,justifyContent:'center',marginRight:40}}>
                      <View>
                          <Text style={{fontFamily:'Lato-Black',color:'#222B45',marginBottom:5}}>PU HT net :</Text>
                          <TextInput
                          value={produit[i].PU_HT_NET ? String(produit[i].PU_HT_NET) : null}
                          editable={false} style={styles.inputBox2} />
                      </View>
                      <View>
                          <Text style={{fontFamily:'Lato-Black',color:'#222B45',marginBottom:5}}>Montant total :</Text>
                          <TextInput
                           value={String(produit[i].MT)}
                           editable={false} style={styles.inputBox2} />
                      </View>
                  </View>
              </View>
              </View>
            ))}

            </ScrollView>
          </View>

          <View style={{justifyContent:'space-around', flexDirection:'row',marginTop:20}}>
              <Pressable onPress={props.setThisModalOff}> 
                  <View style={{alignItems:'center', width: 80, backgroundColor:'#BA68C8', borderRadius: 20, padding: 15}}>
                  <FontAwesome5 name={'arrow-left'}
                  style={{fontFamily:'Lato-Black',fontSize:20,color:'white'}}/>
                  </View> 
              </Pressable>
              
              <Pressable onPress={handleFormSubmit}> 
                  <View style={{alignItems:'center', width: 80, backgroundColor:'#BA68C8', borderRadius: 20, padding: 15}}>
                  <Text
                  style={{fontFamily:'Lato-Black',fontSize:20,color:'white'}}>créer</Text>
                  </View> 
              </Pressable>
          </View>

        </View>
      </View>
      
    </Modal>
    </>
  )
}

const styles = StyleSheet.create({
product_box:{
  borderWidth: 1 ,
  borderColor:'lightgray',
  backgroundColor:'white',
  padding: 10,
  paddingRight: 18,
  paddingLeft: 18,
  justifyContent:'space-between',
  flexDirection:'row'
},
product_box_red:{
  borderWidth: 1 ,
  borderColor:'lightgray',
  backgroundColor:'#d65c5c',
  padding: 10,
  paddingRight: 18,
  paddingLeft: 18,
  justifyContent:'space-between',
  flexDirection:'row'
},
product_box_yellow:{
  borderWidth: 1 ,
  borderColor:'lightgray',
  backgroundColor:'#d4d65c',
  padding: 10,
  paddingRight: 18,
  paddingLeft: 18,
  justifyContent:'space-between',
  flexDirection:'row'
},
modalshow:{
  justifyContent:'flex-end',
  flex: 1
},
search:{
  borderWidth: 1 ,
  borderColor:'lightgray',
  backgroundColor:'white',
  borderRadius: 10,
  width:'90%',
  padding: 5,
  paddingLeft: 20,
  marginBottom: 20,
  color:'black',
  fontWeight: '600'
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
inputBox:{
  borderWidth: 1 ,
  borderColor:'lightgray',
  borderRadius: 10,
  padding: 15,
  color:'black',
  fontWeight: '600',
  width:'32.4%'
},
inputBlock:{
  flexDirection:'row',
  gap: 5,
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
title2:{
  color: '#222B45',
  fontFamily: 'Inter-Bold',
  fontSize: 23
} ,
})