import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'

export default function GameOverScreen({roundsNumber,userNumber,onStartNewGame}) {
  return (
    <View style={styles.container}>
      <Title>Game Over!</Title>
      <View style={styles.imageView}>
          <Image style={styles.image} source={require('../assets/success.jpg')}/>
      </View>
      <Text style={styles.result}>
          <Text style={styles.countAndNumber}>{roundsNumber}</Text> attempts, the number was
          <Text>{userNumber}</Text> founded.
      </Text>
          <CustomButton onPress={onStartNewGame}>Start New Game</CustomButton>
    </View>
  )
}

const styles = StyleSheet.create({
          container: {
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 20,
          backgroundColor:'blue',
          },
          imageView:{
                    width:350,
                    height:350,
                    overflow:'hidden',
                    borderRadius:175,
                    borderWidth:3,
                    borderColor:'red',
                    margin:30,
          },
          image:{
                    width:'100%',
                    height:'100%',
          },
          result:{
                    fontSize:20,
                    textAlign:'center',
                    marginBottom:20,

          },
          countAndNumber:{    
                    color:'red',

          }
})