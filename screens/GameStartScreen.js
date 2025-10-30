import { StyleSheet, Text, TextInputComponent, View,Pressable,Alert } from 'react-native'
import React, { useState } from 'react'
export default function GameScreen(onPress,onSendNumber) {
  const [enteredNumber, setEnteredNumber] = useState('')
  function resetHandler(){
    setEnteredNumber('');
  }
  function confirmHandler(){
    const chosenNumber = parseInt(enteredNumber);
    if(isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99){
      Alert.alert('Invalid Number', 'Number has to be between 1 and 99', [{text:'Okay',style:'destructive',onPress:resetHandler}

      ]);
       return;
    }
   
    onSendNumber(chosenNumber);
  }
  function numberHandler(enteredText) {
    setEnteredNumber(enteredText.replace(/[^0-9]/g, ''));
  }
  return (
    <View style={styles.container}>
      <Text>Guess Number App</Text>
      <View style={styles.card}>
        <TextInput style={styles.input} keyboardType='number-pad' maxLength={2} value={enteredNumber} onChangeText={numberHandler}/>
        <View style={styles.buttonContainer}>
        <View style={styles.buttonsContainer}><CustomButton onPress={resetHandler}>Clear</CustomButton></View>
        <View style={styles.buttonsContainer}><CustomButton onPress={confirmHandler}> Approve</CustomButton></View>
        </View>
      </View>
     

    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        padding:'20',
    },
    card:{
      backgroundColor:'orange',
      alignItems:'center',
      justifyContent:'center',
      padding:16,
      marginTop:20,
      borderRadius:20,
      elevation:4,
      shadowColor:'black',
      shadowOffset:{width:0,height:2},
      shadowRadius:6,
      shadowOpacity:0.25,
    },
    input:{
        borderBottomWidth:2,
        borderBottomColor:'yellow',
        width:50,
        height:50,
        marginVertical:10,
        fontSize:35,
        fontWeight:'bold',  
    },
    buttonContainer:{
     flex:1
    },
    buttonsContainer:{
         flex:'row'
    }
})