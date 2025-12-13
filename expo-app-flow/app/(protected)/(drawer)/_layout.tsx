import { Platform } from "react-native"
import { Slot } from "expo-router"
import AntDesign from '@expo/vector-icons/AntDesign';
import tw from 'twrnc'

export default function DrawerLayout() {
    if (Platform.OS === 'web')
        return <Slot />

    const { Drawer } = require('expo-router/drawer')

    return (
        <Drawer>
            <Drawer.Screen
                name="(tabs)"
                options={{
                    drawerLabel: 'Home',
                    title: 'Home',
                    headerRight: () => <AntDesign name="user" size={28} color="black" style={tw`m-2`} />
                }}
            />
            <Drawer.Screen
                name="profile/index" // This is the name of the page and must match the url from root
                options={{
                    drawerLabel: 'Profile',
                    title: 'User Info',
                }}
            />
            <Drawer.Screen
                name="settings/index" // This is the name of the page and must match the url from root
                options={{
                    drawerLabel: 'Settings',
                    title: 'Your Settings',
                }}
            />
        </Drawer>
    )
}
