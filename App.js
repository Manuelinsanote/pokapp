import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View, Image } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { FlatList } from "react-native-web";
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

export default function App() {
  //hook de react useState (estado)
  const [pokemons, setPokemons] = useState([]);
  const [pokemon, setPokemon] = useState(null);
  const [detailsPokemon, setDetailsPokemon] = useState(null);

  const Stack = createNativeStackNavigator();

  //funcion para llamar a una api
  //fetch
  //async await

  const getPokemons = async () => {
    try {
      //intertar hacer algo
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=20",
      );
      const data = await response.json();

      setPokemons(data.results);
      console.log("pokemons", pokemons);
    } catch (error) {
      //si falla
      console.log("error en getPokemon", error);
    }
  };

  useEffect(() => {
    getPokemons();
  }, []);

  const getPokemon = async (name) => {
    try {
      //intertar hacer algo
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const data = await response.json();

      const speciesResponse = await fetch(data.species.url);
      const speciesData = await speciesResponse.json();

      const flavor =
        speciesData.flavor_text_entries.find(
          (entry) => entry.language.name === "es",
        ) ||
        speciesData.flavor_text_entries.find(
          (entry) => entry.language.name === "en",
        );

      const description =
        flavor?.flavor_text.replace(/[\n\f]/g, " ") ?? "Sin descripción";

      setDetailsPokemon({ ...data, description });
    } catch (error) {
      //si falla
      console.log("error en getPokemon", error);
    }
  };
  const Home = () => {
    const navigation = useNavigation();
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.lista}>
          <Text style={styles.homeTitle}>PokeAPP</Text>
          <Text style={styles.homeSubtitle}>Lista de pokemons</Text>
          <FlatList
            data={pokemons}
            renderItem={({ item }) => (
              <View
                style={{
                  backgroundColor: "white",
                  margin: 3,
                  padding: 8,
                  alignItems: "center",
                  borderColor: "red",
                  borderWidth: 2,
                  borderRadius: 8,
                }}
              >
                <Pressable onPress={() => getPokemon(item.name)}>
                  <Text style={{ color: "red", fontWeight: "bold" }}>
                    {item.name}
                  </Text>
                </Pressable>
              </View>
            )}
            keyExtractor={(item) => item.name}
          />
        </View>
        <View style={styles.detalles}>
          {detailsPokemon ? (
            <View style={styles.detailsCard}>
              <Image
                style={{ width: 150, height: 150 }}
                source={{ uri: detailsPokemon?.sprites?.front_default }}
              />
              <Text style={styles.detailsTitle}>{detailsPokemon?.name}</Text>
              <Pressable
                onPress={() =>
                  navigation.navigate("Detalles", { pokemon: detailsPokemon })
                }
              >
                <Text style={styles.detailsButtonText}>Ver detalles</Text>
              </Pressable>
            </View>
          ) : (
            <Text style={styles.detailsTitle}>No se seleccion pokemon</Text>
          )}
        </View>
        <StatusBar style="auto" />
      </SafeAreaView>
    );
  };

  const DetailsScreen = ({ route }) => {
    const { pokemon } = route.params;
    return (
      <View style={styles.detailsContainer}>
        <View style={styles.topTextBox}>
          <View style={styles.idRow}>
            <Text style={styles.pokemonNumber}>#{pokemon?.id}</Text>
          </View>
          <Text style={styles.pokemonName}>{pokemon?.name}</Text>
          <View style={styles.typesRow}>
            {pokemon?.types?.map(({ type }) => (
              <Text key={type.name} style={styles.typeText}>
                {type.name}
              </Text>
            ))}
          </View>
        </View>
        <View style={styles.mainRow}>
          <View style={styles.imageBox}>
            <Image
              style={styles.pokemonImage}
              source={{ uri: pokemon?.sprites?.front_default }}
            />
          </View>
          <View style={styles.statsBox}>
            {pokemon?.stats?.map(({ stat, base_stat }) => (
              <View key={stat.name} style={styles.statRow}>
                <Text style={styles.statName}>{stat.name}</Text>
                <Text style={styles.statValue}>{base_stat}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.descriptionBox}>
          <Text style={styles.descriptionText}>{pokemon?.description}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Detalles" component={DetailsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "red",
  },
  lista: {
    flex: 0.5,
    backgroundColor: "white",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  detalles: {
    flex: 0.5,
    backgroundColor: "red",
    padding: 16,
    borderRadius: 16,
  },
  detailsCard: {
    alignItems: "center",
  },
  detailsTitle: {
    fontSize: 50,
    color: "white",
    marginTop: 16,
  },
  detailsButtonText: {
    color: "white",
    fontSize: 16,
    marginTop: 12,
  },
  detailsContainer: {
    flex: 1,
    padding: 16,
    backgroundColor: "white",
  },
  topTextBox: {
    paddingBottom: 16,
  },
  homeTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "red",
    marginBottom: 8,
  },
  homeSubtitle: {
    fontSize: 18,
    color: "red",
    marginBottom: 12,
  },
  idRow: {
    width: "100%",
    alignSelf: "stretch",
    borderWidth: 2,
    borderColor: "red",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 8,
    backgroundColor: "red",
    alignItems: "center",
    justifyContent: "center",
  },
  pokemonNumber: {
    fontSize: 20,
    color: "white",
  },
  pokemonName: {
    fontSize: 36,
    fontWeight: "bold",
    textTransform: "capitalize",
    marginBottom: 12,
  },
  typesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  typeText: {
    fontSize: 18,
    textTransform: "capitalize",
    marginLeft: 12,
  },
  mainRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  imageBox: {
    width: 300,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 10,
    backgroundColor: "#f7f7f7",
  },
  pokemonImage: {
    width: 220,
    height: 220,
  },
  statsBox: {
    width: 200,
    alignSelf: "stretch",
    marginLeft: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 10,
    backgroundColor: "#f7f7f7",
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  statName: {
    fontSize: 16,
    textTransform: "capitalize",
  },
  statValue: {
    fontSize: 16,
    fontWeight: "bold",
  },

  descriptionBox: {
    flex: 1,
    padding: 20,
    borderWidth: 2,
    borderColor: "red",
    borderRadius: 10,
    backgroundColor: "#f7f7f7",
  },
  descriptionText: {
    fontSize: 18,
    lineHeight: 28,
    textAlign: "justify",
  },
});
