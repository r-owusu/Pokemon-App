import {View, Text, Image} from "react-native";
import {useState, useEffect} from "react";


export default function DetailsScreen({route}){
            const pokemonId = route.params.pokemonId;
            const [pokemon, setPokemon] = useState(null);
            useEffect(() => {
 fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            setPokemon(data);
        });
}, [pokemonId]);

    return(
    <View>
        <Text>Details Screen</Text>
        <Text>Pokemon ID: {pokemonId}</Text>

        {pokemon && (
            <>
            <Text>{pokemon.name}</Text>
            <Image
            source={{uri: pokemon.sprites.front_default}}
            style={{width: 200, height: 200}}
        />
            <Text>Height: {pokemon.height/10} m</Text>
            <Text>Weight: {pokemon.weight/10} kg</Text>
            <Text>Type: {pokemon.types[0].type.name}</Text>
            </>
        )}
    </View>
    );
}