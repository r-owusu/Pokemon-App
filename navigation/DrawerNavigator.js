import { createDrawerNavigator } from "@react-navigation/drawer";
import TabNavigator from "./TabNavigator";

import SettingsScreen from "../screens/SettingsScreen";
import HelpScreen from "../screens/HelpScreen";
import SupportScreen from "../screens/SupportScreen";
import LogoutScreen from "../screens/LogoutScreen";
import {Ionicons} from "@expo/vector-icons"

const Drawer = createDrawerNavigator();

export default function DrawerNavigator(){
    return(
            <Drawer.Navigator >
                <Drawer.Screen
                    name="Home"
                    component ={TabNavigator}
                    options={{
        headerShown: false,
        drawerIcon: ({ color, size }) => (
            <Ionicons
                name="home"
                size={size}
                color={color}
            />
        ),
    }}>
                </Drawer.Screen>
                <Drawer.Screen
                    name="Settings"
                    component={SettingsScreen}
                     options={{
        drawerIcon: ({ color, size }) => (
            <Ionicons
                name="settings"
                size={size}
                color={color}
            />
        ),
    }}>
                </Drawer.Screen>
                <Drawer.Screen
                name="Help"
                    component={HelpScreen}
                    options={{
        drawerIcon: ({ color, size }) => (
            <Ionicons
                name="help-circle"
                size={size}
                color={color}
            />
        ),
    }}>                
                </Drawer.Screen>
                <Drawer.Screen
                name="Support"
                    component={SupportScreen}
                    options={{
        drawerIcon: ({ color, size }) => (
            <Ionicons
                name="chatbubble"
                size={size}
                color={color}
            />
        ),
    }}>                    
                </Drawer.Screen>
                <Drawer.Screen
                name="Logout"
                    component={LogoutScreen}
                    options={{
        drawerIcon: ({ color, size }) => (
            <Ionicons
                name="log-out"
                size={size}
                color={color}
            />
        ),
    }}>                    
                </Drawer.Screen>
            </Drawer.Navigator>
    )
}