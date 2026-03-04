import { Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (

    <SafeAreaView style={style.container}>
      <View>

      <Text style={style.mainTitle}>Achados</Text>

      <Text style={style.title}>& Perdidos
      </Text>

      <Text style={style.subtitle}>SENAI - Ricardo Lerner * 12 itens ativos</Text>

    </View>
    <View style={style.buttons}>
      
      <Text>Todos</Text>
      <Text>Perdidos</Text>
      <Text>Encontrados</Text>
      <Text>Retirados</Text>
    </View>
    <View style={style.mochila}>
      <Text>Mochila preta Adiddas</Text>
      <Text>Quadra de Esportes * ADM</Text>
    </View>
    <View style={style.chaveiro}>
      <Text>Chaveiro com chaves</Text>
      <Text>Biblioteca * Encontrado</Text>
    </View>
    <View style={style.fone}>
      <Text>Fone de ouvido JBL</Text>
      <Text>Sala 12 * Meca</Text>
    </View>
    </SafeAreaView>

  );
}

const style = StyleSheet.create({
  container: {
    padding: 50,
    backgroundColor: "#f7f4ef"
  },
  mainTitle: {
    color: "#000",
    fontSize: 30,
  },
  title: {
    fontSize: 30,
    fontStyle: "italic",
    color: "#d60606"
  },
  subtitle: {
    color: "#919191"
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-around",
  }
  
})