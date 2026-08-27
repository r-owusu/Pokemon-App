import {createNativeStackNavigator} from "@react-navigation/native-stack";
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import { Pressable, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const Stack = createNativeStackNavigator();


export default function StackNavigator(){
    return(
        <Stack.Navigator>
            <Stack.Screen name="Home" component={HomeScreen}
            options={({ navigation }) => ({
        headerLeft: () => (
            <Pressable onPress={() => navigation.getParent()?.getParent()?.openDrawer()}     style={{ paddingRight: 10 }}
>
                <Ionicons name="menu" size={28} />
            </Pressable>
        ),
    })} >
                
                
            </Stack.Screen>
            <Stack.Screen name="Details" component={DetailsScreen}>

            </Stack.Screen>
        </Stack.Navigator>
    )

}
