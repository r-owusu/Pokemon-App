import {View, Text, Image, Pressable, StyleSheet} from "react-native";
import {useState} from "react";


export default function PokemonCard({name, number, image, onPress}){
    const [isFavourite, setIsFavourite] = useState(false);
    return(
      <Pressable onPress={onPress} >
    <View style={styles.card}>
        <Text>{name}</Text>
        <Text>{number}</Text>
        <Image
        source={{ uri: image }}
        style={styles.image}
        />
        <Pressable onPress={() => setIsFavourite(previous => !previous)}>
  <Text>
    {isFavourite ? '♥' : '♡'}
  </Text>
</Pressable>
    </View>
    </Pressable>
    )
}

const styles = StyleSheet.create({

    card: {
        padding: 5,
        margin: 10,
        borderRadius: 10,
        backgroundColor: "#9a7b7b",
    },

    image: {
        width: 150,
        height: 100,
    },

    favourite: {
        fontSize: 24,
    },
})