import tw from 'twrnc'
import { Text, View } from "react-native";
import { useLocalSearchParams, Stack } from 'expo-router';

export default function Accounts() {
    const { id } = useLocalSearchParams<{ id: string }>()

    return (
        <View style={tw`flex-1 justify-center items-center bg-[#1447e6]`}>
            <Stack.Screen
                options={{
                    title: `Account Number ${id}`,
                    headerStyle: { backgroundColor: '#8ec5ff' },
                    headerTintColor: '#fff',
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                }}
            />
            <Text style={tw`text-white text-xl`}>Account page number: {id}</Text>
        </View>
    );
}
