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

  const typeBadgeColors = {
    fire: "#F1503D",
    water: "#4A90E2",
    grass: "#6BBE5A",
    electric: "#F4C300",
    ice: "#74D0F5",
    fighting: "#C03F2F",
    poison: "#9B5BAE",
    ground: "#D2B35A",
    flying: "#8FA8F8",
    psychic: "#F46EA0",
    bug: "#A8B829",
    rock: "#B8A038",
    ghost: "#6D5A8A",
    dark: "#5A4B3D",
    dragon: "#6A5AF8",
    steel: "#A7AFC3",
    fairy: "#E99DCB",
    normal: "#A8A878",
  };

  const getTypeStyle = (typeName) => ({
    backgroundColor: typeBadgeColors[typeName] || "#d9e7c8",
    borderColor: "#000",
  });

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

    const heightInInches = pokemon?.height ? pokemon.height * 3.937 : 0;
    const heightFeet = Math.floor(heightInInches / 12);
    const heightInches = Math.round(heightInInches % 12);
    const heightText = `${heightFeet}'${heightInches.toString().padStart(2, "0")}"`;
    const weightLbs = pokemon?.weight
      ? (pokemon.weight * 0.220462).toFixed(1)
      : "0.0";

    return (
      <SafeAreaView style={styles.detailsScreenWrapper}>
        <View style={styles.detailsScreen}>
          <View style={styles.backgroundLayer}>
            <View style={[styles.backgroundSquare, styles.backgroundSquare1]} />
            <View style={[styles.backgroundSquare, styles.backgroundSquare2]} />
            <View style={[styles.backgroundSquare, styles.backgroundSquare3]} />
            <View style={styles.gridLines}>
              {Array.from({ length: 80 }).map((_, index) => (
                <View
                  key={`h-${index}`}
                  style={[styles.gridLineHorizontal, { top: index * 48 }]}
                />
              ))}
              {Array.from({ length: 80 }).map((_, index) => (
                <View
                  key={`v-${index}`}
                  style={[styles.gridLineVertical, { left: index * 48 }]}
                />
              ))}
            </View>
          </View>

          <View style={styles.topBar}>
            <Text style={styles.topBarText}>INFO</Text>
          </View>

          <View style={styles.detailsCardScreen}>
            <View style={styles.cardHeader}>
              <View style={styles.idBadge}>
                <Text style={styles.idBadgeText}>
                  #{pokemon?.id.toString().padStart(3, "0")}
                </Text>
              </View>
              <Text style={styles.pokemonNameRetro}>{pokemon?.name}</Text>
              <Text style={styles.pokemonSpecies}>
                {pokemon?.species?.name}
              </Text>
            </View>

            <View style={styles.cardRow}>
              <View style={styles.spriteBox}>
                <Image
                  style={styles.pokemonSprite}
                  source={{ uri: pokemon?.sprites?.front_default }}
                />
              </View>

              <View style={styles.infoColumn}>
                <View style={styles.typesRowRetro}>
                  {pokemon?.types?.map(({ type }) => (
                    <View
                      key={type.name}
                      style={[styles.typeTag, getTypeStyle(type.name)]}
                    >
                      <Text style={styles.typeTagText}>{type.name}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.metricsBox}>
                  <View style={styles.metricRow}>
                    <Text style={styles.metricLabel}>Height</Text>
                    <Text style={styles.metricValue}>{heightText}</Text>
                  </View>
                  <View style={styles.metricRow}>
                    <Text style={styles.metricLabel}>Weight</Text>
                    <Text style={styles.metricValue}>{weightLbs} lbs</Text>
                  </View>
                </View>

                <View style={styles.statsBoxRetro}>
                  {pokemon?.stats?.map(({ stat, base_stat }, index) => (
                    <View
                      key={stat.name}
                      style={
                        index === pokemon.stats.length - 1
                          ? [styles.statRowRetro, styles.statRowLast]
                          : styles.statRowRetro
                      }
                    >
                      <Text style={styles.statNameRetro}>{stat.name}</Text>
                      <Text style={styles.statValueRetro}>{base_stat}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </View>

          <View style={styles.descriptionBoxRetro}>
            <Text style={styles.descriptionTextRetro}>
              {pokemon?.description}
            </Text>
          </View>
        </View>
      </SafeAreaView>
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
  detailsScreenWrapper: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  detailsScreen: {
    flex: 1,
    paddingTop: 8,
  },
  backgroundLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  gridLines: {
    ...StyleSheet.absoluteFillObject,
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  gridLineHorizontal: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  gridLineVertical: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  backgroundSquare: {
    position: "absolute",
    width: 100,
    height: 100,
    backgroundColor: "#000",
    opacity: 0.12,
    borderRadius: 6,
  },
  backgroundSquare1: {
    top: 24,
    left: 24,
  },
  backgroundSquare2: {
    top: 100,
    right: 24,
  },
  backgroundSquare3: {
    top: 260,
    left: 36,
  },
  topBar: {
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#000",
    backgroundColor: "#d0021b",
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  topBarText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  detailsCardScreen: {
    margin: 16,
    borderRadius: 22,
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#000",
    overflow: "hidden",
  },
  cardHeader: {
    backgroundColor: "#fff",
    padding: 16,
    borderBottomWidth: 2,
    borderBottomColor: "#000",
  },
  idBadge: {
    alignSelf: "flex-start",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#000",
    marginBottom: 10,
  },
  idBadgeText: {
    fontSize: 14,
    fontWeight: "bold",
  },
  pokemonNameRetro: {
    fontSize: 28,
    fontWeight: "bold",
    textTransform: "capitalize",
    color: "#000",
    marginBottom: 6,
  },
  pokemonSpecies: {
    fontSize: 14,
    color: "#555",
    textTransform: "capitalize",
  },
  cardRow: {
    flexDirection: "row",
    padding: 16,
  },
  spriteBox: {
    width: 180,
    height: 180,
    borderRadius: 18,
    backgroundColor: "#f2f0ec",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#000",
    marginRight: 14,
  },
  pokemonSprite: {
    width: 150,
    height: 150,
  },
  infoColumn: {
    flex: 1,
  },
  typesRowRetro: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 12,
  },
  typeTag: {
    backgroundColor: "#d9e7c8",
    borderWidth: 2,
    borderColor: "#000",
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginRight: 8,
    marginBottom: 8,
  },
  typeTagText: {
    color: "#fff",
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  metricsBox: {
    borderWidth: 2,
    borderColor: "#000",
    borderRadius: 14,
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 12,
  },
  metricRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  metricLabel: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#555",
  },
  metricValue: {
    fontSize: 18,
    fontWeight: "bold",
  },
  statsBoxRetro: {
    borderWidth: 2,
    borderColor: "#000",
    borderRadius: 14,
    backgroundColor: "#fff",
    padding: 10,
    maxWidth: 520,
    alignSelf: "flex-start",
  },
  statRowRetro: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    paddingVertical: 4,
    marginBottom: 4,
  },
  statRowLast: {
    borderBottomWidth: 0,
    marginBottom: 0,
    paddingBottom: 0,
  },
  statNameRetro: {
    fontSize: 14,
    textTransform: "capitalize",
    color: "#333",
    flex: 1,
    marginRight: 8,
  },
  statValueRetro: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "right",
    minWidth: 40,
  },
  descriptionBoxRetro: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "#d0021b",
    backgroundColor: "#fff",
  },
  descriptionTextRetro: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",
    textAlign: "left",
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
