import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,ImageBackground } from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import GameStartScreen from './screens/GameStartScreen'
import GameScreen from './screens/GameScreen';
import GameOverScreen from './screens/GameOverScreen';
import { useState } from 'react';
export default function App() {
  const [userNumber, setUserNumber] = useState(null);
  const [gameIsOver, setGameIsOver] = useState(true);
  const [guessCounts, setGuessCounts] = useState(0)
  function SendedNumberHandler(sendedNumber){
    setUserNumber(sendedNumber);
    setGameIsOver(false);
  }
   function gameOverHandler(numberofGuesses){
      setGameIsOver(true)
      setGuessCounts(numberofGuesses)
    }
    function startNewGameHandler(){
      setUserNumber(null);
      setGuessCounts(0)
    }
  return (
 
  <LinearGradient style={styles.container} colors={['rgba(0,0,0,0.8)','transparent']}>
    <ImageBackground style={styles.backImage} source={require('./assets/back.jpg')}>
   
     let screen = <GameStartScreen onSendNumber={SendedNumberHandler}/>;

      if(userNumber){
         screen = (
        <GameScreen userNumber={userNumber} onGameOver={gameOverHandler}/>
         )
       }
       if(gameIsOver && userNumber){
        screen = (
          <GameOverScreen roundsNumber={guessCounts} userNumber={userNumber} onStartNewGame={startNewGameHandler}/>
        )
       }
}
    </ImageBackground>
  </LinearGradient>

  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor:'blue',
    flex:1,
  },
  backImage:{
    opacity:0.2,
  }
});
