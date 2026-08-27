import {View, Text, Button, ScrollView, Pressable, StyleSheet} from "react-native";
import PokemonCard from "../components/PokemonCard";
import { useState, useEffect } from 'react';

export default function HomeScreen({navigation}){
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    useEffect(() => {
  fetch('https://pokeapi.co/api/v2/pokemon')
    .then(response => {
  if (!response.ok) {
    throw new Error('Request failed');
  }

  return response.json();
})
    .then(data => {
      console.log(data);
      const requests = data.results.map(item =>
  fetch(item.url).then(response => {
    if (!response.ok) {
      throw new Error('Request failed');
    }

    return response.json();
  })
);

  Promise.all(requests).then(details => {
    console.log(details);
      setPokemon(details);
      setLoading(false);

  })
  .catch(() => {
    setError(true);
    setLoading(false);
  });
    })
    .catch(() => {
  setError(true);
  setLoading(false);
});
}, []);
    return(
        <ScrollView>
        
            {loading && <Text>Loading Pokémon...</Text>}
            {error && <Text>Failed to load Pokémon.</Text>}
            <View style={styles.grid}>
            {pokemon.map((item) => (
            <PokemonCard
                key={item.id}
                name={item.name}
                number={item.id.toString().padStart(3, '0')}
                image={item.sprites.front_default}
                onPress={() => navigation.navigate('Details', {
                  pokemonId: item.id
                })}
            />
            ))}
            </View>
            
        </ScrollView>
    )
}

const styles = StyleSheet.create({
   grid: {
        
        justifyContent: "space-around",
    },
})