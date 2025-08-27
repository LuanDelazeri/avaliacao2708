import {View, Text, Button, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView style={estilos.areaSegura}>
      <View style={estilos.tela}>
        <View style={estilos.conteudo}>
          <View style={estilos.cabecalho}>
            <Text style={estilos.titulo}>Reach Native</Text>
            <Text style={estilos.subtitulo}>Avaliação dia 27/08</Text>
          </View>
          <Text style={estilos.rotulo}>Batatas são macias.</Text>                                             
          <View style={[estilos.rodape, { flexDirection: "row" }]}>
            <View style={estilos.containerBotao}>
              <Button title="Enviar" color="#1900ffff" onPress={() => {}} />
            </View>        
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  areaSegura: { 
    flex: 1, 
    backgroundColor: "#fff" 
  },
  tela: { 
    flex: 1, 
    backgroundColor: "#fff" 
  },
  conteudo: { 
    flex: 1, 
    padding: 20
  },
  cabecalho: { 
    marginBottom: 35, 
    paddingTop: 50
  },
  titulo: { 
    fontSize: 20,
    fontWeight: "700" 
  },
  subtitulo: { 
    color: "#475569" 
  },
  rotulo: { 
    fontWeight: "700",  
    borderRadius: 25, 
    marginTop: 500, 
    alignItems: "center",
  },
  containerBotao: { 
    flex: 1, 
    marginHorizontal: 1
  },
});