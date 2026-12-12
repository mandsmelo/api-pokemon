import axios from 'axios'
import { useState } from 'react'
import { Button, FlatList, Image, StyleSheet, Text, TextInput, View } from 'react-native'

export default function HomeScreen() {
  const [list, setList] = useState<any>({})
  const [value, setValue] = useState<string>("")
  const [respDaApi, setRespDaApi] = useState<any>({}) // any:permite que a resposta da API tenha propriedades como image, name, status
  const [error, setError] = useState(false)

  const chamaApi = async () => {
    await axios.get(` https://pokeapi.co/api/v2/pokemon/${value}`).then((resp) => {
      setError(false)
        setRespDaApi(resp.data)
    }).catch((err) => {
      if(err) {
        alert("404 = não encontrado")
        setRespDaApi({})
        setError(true)
      }
    })
  }

  const chamaLista = async () => {
    await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=200`).then((resp) => {
        setList(resp.data)
    })
  }

  console.log("list", list.results)

  

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Poke API</Text>
      <TextInput
        value={value}
        onChangeText={setValue}
        style={styles.campoDeTexto}
      />
      <Image
        source={{uri: respDaApi?.sprites?.front_default}}
        style={styles.styleImage}
      />
      <Text style={styles.nome}>{respDaApi?.name}</Text> 

      <FlatList
        data={list.results}
        renderItem={({item}) => {
         
          return (
              <View>
                <Text style={{fontSize: 20}}>{item.name}</Text>
                <Text style={{fontSize: 20}}>{item.url}</Text>
              </View>
            )
        }}
     />

      <Button
        title='Buscar Pokemon'
        onPress={chamaApi}
      />
      
      <Button
        title='Buscar Pokemon LISTA'
        onPress={chamaLista}
      />

      {error && <Text style={{color: 'red'}}>404 = não encontrado</Text>}
    </View>
  );
}
   

const styles = StyleSheet.create({
  campoDeTexto: {
    height: 50,
    width: 250,
    borderWidth: 2,
    borderRadius: 15,
    borderColor: 'black',
    paddingHorizontal: 15,
    marginBottom: 20
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
    backgroundColor: 'lightgray'
  },

  styleImage: {
    height: 200,
    width: 200,
    borderWidth: 3,
    borderColor: 'black',
    borderRadius: 15,
    marginBottom: 20
  },
  
  titulo: {
  fontSize: 26,
  fontWeight: 'bold',
  marginBottom: 25,
  color: 'black'
  },

  nome: {
  fontSize: 20,
  fontWeight: 'bold',
  marginBottom: 10
  },

  info: {
  fontSize: 15,
  fontWeight: 'normal',
  marginBottom: 5
  },

  scrollStyle: {
    width: '80%'
  },

  vazio: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 15,
  },
  contentList: {
    height: 52,
    width: '100%',
    borderWidth: 1,
    paddingLeft: 12,
    borderRadius: 8,
    marginTop: 12,
    justifyContent: 'center',
  }
})
