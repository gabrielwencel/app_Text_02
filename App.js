import React from "react";
import { View, Text } from 'react-native';

function App(){
  return(
    <View style={{flex: 1, padding: 30, backgroundColor: '#D6DB9E', alignItems:'center'}}>

        <Text style={{
          backgroundColor: 'black', color: 'red', fontSize: 30,
          textAlign: 'center', marginBottom: 50
        }}>Poética</Text>
        <Text style={{ fontSize: 30}}>
          <Text>Outros que contem{'\n'}Passo por passo:</Text>
          <Text style={{ fontFamily: 'Bernard MT Condensed'}}>eu morro ontem{'\n'}</Text>
        </Text>
        <Text style={{
            backgroundColor: 'black', color: 'red', fontSize: 30, textAlign: 'center', marginTop: 50, fontFamily: 'Brush Script MT'}}>Vinícius de Moraes{'\n'}(https://www.pensador.com/)
        </Text>
            <View style={{flex: 4, borderRadius:950, 
                    width:350,  marginTop: 50,
                    backgroundColor: 'black', justifyContent:'center'}}>
            <Text style={{
            color: 'red', fontSize: 40,
            textAlign: 'center', marginBottom: 50
            }}>Nasço amanhã</Text>
          </View>
          <View style={{flex: 3, borderRadius:600, width:300, padding: 30, backgroundColor: 'grey'}}>
            <Text style={{
            color: 'red', fontSize: 30,
            textAlign: 'center', marginBottom: 50
            }}>Ando onde há espaço:</Text>
          </View>
          <View style={{flex: 2, borderRadius:500, width:290, padding: 30, backgroundColor: '#CCCCCC'}}>
            <Text style={{
            color: 'red', fontSize: 30,
            textAlign: 'center', marginBottom: 50
            }}>Meu tempo é quando.</Text>
          </View>
      
    </View>
  );
}

export default App;