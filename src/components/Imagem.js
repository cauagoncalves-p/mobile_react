import React from "react";
import { Button, Image, StyleSheet, Text, TextInput, View } from "react-native";
import estilos from "./estilos"


export default () =>{
    return(
        <View>
            <Image source={require("../assets/logo_one_piece.jpg")} style={style.img}/>
            <Text style={estilos.txtGrande}>Trabalhanco com imagens</Text>

            <TextInput placeholder="Insira seu e-mail"/>
            <TextInput placeholder="Insira sua senha"/>
            <Button title="Entrar"/>
            <Button title="Sair"/>
        </View>
    )
}

const style = StyleSheet.create({
    img:{
        width:200, 
        height:200,
    }
})