import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context"; 

export default () => {
  return (
    <View style={estilos.container}>
      <Text>O numero 2 é menor que o numero 100</Text>
      <Text style={estilos.txtTamPeq}>Pequeno</Text>
      <Text style={estilos.txtTamMed}>Médio</Text>
      <Text style={estilos.txtTamGra}>Grande</Text>
   </View>
  );
};

const estilos = StyleSheet.create({
  container:{
    margin:20
  },
    txtTamPeq: {
    fontSize: 24,
    color: 'blue',
  },
  txtTamMed: {
    fontSize: 36,
    color:'#f70e0e'
  },
  txtTamGra: {
    fontSize: 50,
    color:'#352ad454'
  },
});
