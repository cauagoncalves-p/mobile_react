import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
//import Home, {Home1} from "./components/Home";
import { StyleSheet } from "react-native";
import LarguraAltura from "./components/LarguraAltura";
import ExercicioColumn from "./components/ExercicioColumn";
function App(){
  return(
    <SafeAreaView style={styles.container}>
      <ExercicioColumn/>
    </SafeAreaView>
  )
}

export default App;

const styles = StyleSheet.create({
  container:{
    flex:1
  }
})