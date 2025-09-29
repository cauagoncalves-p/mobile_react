import React from "react";
import { StyleSheet, Text,View } from "react-native";
import estilos from './estilos'

const flex = () =>{
    return(
        <View style={styles.container}>
            <View style={{backgroundColor:'red', flex:1}}>
                 <Text>Hello Word!</Text>
            </View>
            <View  style={{backgroundColor:'green', flex:2}}>
                 <Text style={estilos.txtGrande}>Hello Word!</Text>
            </View>
            <View  style={{backgroundColor:'yellow', flex:3}}>
                 <Text>Hello Word!</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:20,
        backgroundColor:'purple'
    }
})

export default flex