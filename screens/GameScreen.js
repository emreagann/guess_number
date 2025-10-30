import { StyleSheet, Text, View,FlatList } from 'react-native'
import React, { use, useEffect, useState } from 'react'
import Title from '../components/Title'
import ComputerNumber from '../components/ComputerNumber'
import CustomButton from '../components/CustomButton'
import AntDesign from '@expo/vector-icons/AntDesign';
import ComputerGuess from '../components/ComputerGuess'
export default function GameScreen({ userNumber, onGameOver }) {
  const initialGuess = generateNumber(1,100,userNumber)
  const [currentGuess, setCurrentGuess] = useState(initialGuess)
  const [guessCounts, setGuessCounts] = useState(second)
  useEffect(() => {
    if (currentGuess === userNumber) {
      onGameOver(guessCounts.length)  
    }
  },[currentGuess,userNumber,onGameOver])
  useEffect(() => {
  minNum = 1
  maxNum = 100
  },[])
 
  function nextGuessHandler(direction) {
    if ((direction === 'lower' && currentGuess < userNumber) || (direction === 'greater' && currentGuess > userNumber)) {
      alert("Don't lie! You know that this is wrong...",[{text:'Sorry!',style:'cancel'}])
      return;
    }
    if (direction === 'lower') {
      maxNum = currentGuess
    }
    else {
      minNum = currentGuess + 1
    }
    const newRndNumber = generateNumber(minNum, maxNum, currentGuess)
    setCurrentGuess(newRndNumber)
    setGuessCounts((prevCount) => [newRndNumber,...prevCount])
  }

  function generateNumber(min, max, exclude) {
    const rndNum = Math.floor(Math.random() * (max - min)) + min
    if (rndNum === exclude) {
      return generateNumber(min, max, exclude)
    } else {
      return rndNum
    }
  }

  return (
    <View style={styles.container}>
      <Title>Computer Guess</Title>
      <ComputerNumber>{currentGuess}</ComputerNumber>
      <View style={styles.card}>
        <Text style={styles.title}>Below or Above? </Text> 
        </View>
      <View style={styles.buttonsContainer}>
        <CustomButton onPress={nextGuessHandler.bind(this, 'lower')}>
          <AntDesign name="minus" size={24} color="white" />
        </CustomButton>
        <CustomButton onPress={nextGuessHandler.bind(this, 'greater')}>
          <AntDesign name="plus" size={24} color="white" />
        </CustomButton>

      </View>
      <View style={styles.listContainer}>
        <FlatList data={guessCounts} keyExtractor={(itemData) => itemData} renderItem={(itemData) => (
          <ComputerGuess roundNumber={guessCounts.length - itemData.item} guess={itemData.item} />
  )}
  />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding:30,
  },
  buttonsContainer: {
    flexDirection: 'row',
  },
  card:{
    backgroundColor:'orange',
    padding:16,
    marginTop:20,
    elevation:4,
    shadowColor:'black',
    shadowOffset:{width:0,height:2},
    shadowRadius:6,
    shadowOpacity:0.25,
    borderRadius:20,
    alignItems:'center',
    justifyContent:'center',
  },
  title:{
    color:'white',  
    fontSize:25,
    marginBottom:10,
    fontWeight:'bold',
    textAlign:'center',
  },
  listContainer:{
    flex:1,
    marginTop:10,
  }

})