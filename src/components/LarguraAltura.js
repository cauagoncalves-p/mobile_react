import React from 'react';
import { View, Text } from 'react-native';
import estilo from './estilos';
export default () => {
  return (
    <View style={{ flex: 1, flexDirection: 'column' }}>
      <View
        style={{
          flex: 0,
          width: 450,
          height: 150,
          backgroundColor: 'purple',
          alignItems: 'center',
        }}
      >
        <Text style={{ color: 'white' }}>Hello Word</Text>
        <Text style={[{ color: 'white' }, estilo.txtGrande]}>
          Deus nos abencoe
        </Text>
      </View>
      <View
        style={{
          flex: 3,
          width: '100%',
          height: 150,
          backgroundColor: 'skyblue',
        }}
      >
        <View
          style={{
            backgroundColor: 'red',
            height: 100,
            width: 100,
            alignSelf: 'center',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              alignSelf: 'center',
            }}
          >
            Center
          </Text>
        </View>

        <View
          style={{
            backgroundColor: 'black',
            height: 100,
            width: 100,
            alignSelf: 'flex-end',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              color: 'white',
              alignSelf: 'center',
            }}
          >
            Direita
          </Text>
        </View>

        <View
          style={{
            backgroundColor: 'brown',
            height: 100,
            width: 100,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              color: 'white',
              alignSelf: 'center',
            }}
          >
            Esquerda
          </Text>
        </View>
      </View>
      <View
        style={{
          flex: 3,
          width: '100%',
          height: 'auto',
          backgroundColor: 'yellow',
        }}
      />
    </View>
  );
};
