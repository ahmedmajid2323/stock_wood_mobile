/* eslint-disable semi-spacing */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable react/self-closing-comp */
/* eslint-disable no-trailing-spaces */
/* eslint-disable prettier/prettier */
 
import React from 'react';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Calendrier from './screens/Calendar'; // Make sure to import your Calendar and Bienvenue components
import Bienvenue from './screens/Bienvenue';
import LoginPage from './screens/LoginPage';
import Add from './screens/bon de livraison/Add';
import Creation from './screens/bon de livraison/Creation';
import { ContextProvider } from './globaleState';
import { LivraisonProvider } from './screens/bon de livraison/liv_comState';
import { Image , Text, View} from 'react-native';
import View_livraison from './screens/bon de livraison/View_livraison';

function BonDeLivraison(){

  const Stack = createStackNavigator();

  return(
    
      <Stack.Navigator initialRouteName="add">
          <Stack.Screen
            name="add"
            component={Add}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="edit"
            component={View_livraison}
            options={{ title: 'Retour' }}
          />
          <Stack.Screen name="creation" component={Creation} 
          options={{ headerShown: false }}/>
        </Stack.Navigator>
    
  );

}

function BienvenueTabs() {

  const Tab = createBottomTabNavigator();

  return (
    <LivraisonProvider>
      <Tab.Navigator initialRouteName='bienvenue'
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle:{
          height:45 ,
          position:'absolute',
          borderTopEndRadius:30 ,
          borderTopLeftRadius:30 ,
          backgroundColor:'#101540',
          paddingBottom:7,
        }
      }}>

        <Tab.Screen name="calendar" component={Calendrier}
        options={{ 
          headerShown: false,
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon:({color , focused}) => (
            <View style={{backgroundColor:focused ?'white' : '#101548', padding: focused ? 17 : 10, marginBottom: focused ? 25 :10,elevation: focused ? 0: 5, borderColor:'#101540',borderWidth:2,borderRadius:30,marginLeft:50}}>
              <Image source={require('./assets/images/commande.png')}
              style={{ width: 22, height: 22, tintColor: focused ? '#101540' : color}} />
            </View>
          ),
        }} />

        <Tab.Screen name="bienvenue" component={Bienvenue}
          options={{
            headerShown: false,
            tabBarIcon:({color , focused}) => (
              <View style={{backgroundColor:focused ?'white' : '#101548', padding: focused ? 17 : 10, marginBottom: focused ? 25 :10,elevation: focused ? 0: 5, borderColor:'#101540',borderWidth:2,borderRadius:30}}>
                <Image source={require('./assets/images/home.png')}
                style={{ width: 22, height: 22, tintColor: focused ? '#101540': color}} />
              </View>
            ),
        }} />

        <Tab.Screen name="bondelivraison" component={BonDeLivraison} 
          options={{ 
          headerShown: false ,
          tabBarIcon:({color , focused}) => (
            <View style={{backgroundColor:focused ?'white' : '#101548', padding: focused ? 17 : 10, marginBottom: focused ? 25 :10,elevation: focused ? 0: 5, borderColor:'#101540',borderWidth:2,borderRadius:30,marginRight:50}}>
                <Image source={require('./assets/images/creerBon.png')}
                style={{ width: 22, height: 22, tintColor: focused ? '#101540': color}} />
              </View>
          ),
        }}/>

      </Tab.Navigator>
    </LivraisonProvider>

  );
}

export default function App() {

  const Stack = createStackNavigator();

  return (
    <ContextProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="home">
          <Stack.Screen
            name="home"
            component={LoginPage}
            options={{ headerShown: false }}
          />
          <Stack.Screen name="bienvenueTabs" component={BienvenueTabs} 
          options={{ headerShown: false }}/>
        </Stack.Navigator>
      </NavigationContainer>
    </ContextProvider>
  );
}

