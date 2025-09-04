import React, {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'react-native'


export default function App() {
  /*const textTest = () => {
    const[setSuggestion, setPersuasion] = useState("When you ask someont to do something it's called 'suggestion'.");
  
    
    const onPressTitle = () => {
      setPersuasion("When you ask someone and put a gun on their head its called persuasion")
  }
  
  }
    <Text style={styles.setSuggestion} onPress={onPressTitle}>
        {setSuggestion}
        </Text>

*/
  return (
    <View style={styles.container}>

      <Text style={styles.bigText}>
        Team 32!</Text>
  

      <Text style={styles.midText}>Ballesteros, John Erwin S.</Text>

      <StatusBar style="auto" />

      <Image 
        style={styles.image}
        source={require('./assets/rat.jpg')}></Image>

    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2754A2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: 'Cover',
  },
  bigText: {
    fontFamily: 'Arial',
    fontSize: 48,
    fontWeight: 'bold',
  },

  midText: {
    fontFamily: 'Arial',
    fontSize: 28,
    fontWeight: 'italic',
  }

});



react native - cross platform

run on both android and ios


PS C:\Users\tipqc\Documents\Ballesteros_Cpe026> npx create-expo-app awesomeProject --template blank

PS C:\Users\tipqc\Documents\Ballesteros_Cpe026> cd awesomeProject

PS C:\Users\tipqc\Documents\Ballesteros_Cpe026\awesomeProject> npm run web


PS C:\Users\tipqc\Documents\Ballesteros_Cpe026\awesomeProject> npx expo install react-dom react-native-web @expo/metro-runtime


PS C:\Users\tipqc\Documents\Ballesteros_Cpe026\awesomeProject> npm run web


copy localhost

npx expo start
