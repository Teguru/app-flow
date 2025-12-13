import tw from "twrnc";
import { View, Text, Image, TextInput, TouchableOpacity, KeyboardAvoidingView, ScrollView, Platform } from 'react-native'
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  return (
    <KeyboardAvoidingView
      style={tw`flex-1 bg-blue-500`}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={tw`flex-1 justify-center items-center bg-blue-500 p-6`}
        keyboardShouldPersistTaps="handled">

        <View style={tw`mb-8`}>
          <Image
            source={require('../assets/images/react-logo.png')}
            style={tw`w-24 h-24`}
          />
        </View>

        <Text style={tw`text-white text-2xl font-bold mb-6`}>Login Page</Text>

        <View style={tw`w-full`}>

          <View style={tw`mb-4`}>
            <Text style={tw`text-white mb-1`}>Username</Text>
            <TextInput
              style={tw`bg-white rounded px-3 py-2`}
              placeholder="Enter username"
              onChangeText={setUsername}
              value={username}
            />
          </View>

          <View style={tw`mb-6`}>
            <Text style={tw`text-white mb-1`}>Password</Text>
            <TextInput
              style={tw`bg-white rounded px-3 py-2`}
              placeholder="Enter password"
              onChangeText={setPassword}
              value={password}
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            style={tw`bg-yellow-500 rounded py-2 items-center`}
            onPress={() => {
              console.log({
                "username": username,
                "password": password
              })
              router.replace('/home')
            }
            }
          >
            <Text style={tw`text-blue-900 font-bold`}>Login</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>

  );
}