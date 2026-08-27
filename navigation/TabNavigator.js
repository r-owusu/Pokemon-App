import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import StackNavigator from "./StackNavigator";
import AboutScreen from "../screens/AboutScreen";
import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

export default function TabNavigator(){
    return(
        <Tab.Navigator screenOptions={{
        headerShown: false,
    }}>
            <Tab.Screen
                name="Home"
                component={StackNavigator}
                 options={{
        tabBarIcon: ({ color, size }) => (
            <Ionicons
                name="home"
                size={size}
                color={color}
            />
        ),
    }}>
            </Tab.Screen>
            <Tab.Screen
                name="About"
                component={AboutScreen}
                 options={{
        tabBarIcon: ({ color, size }) => (
            <Ionicons
                name="information-circle"
                size={size}
                color={color}
            />
        ),
    }}>
            </Tab.Screen>
        </Tab.Navigator>
    )
}