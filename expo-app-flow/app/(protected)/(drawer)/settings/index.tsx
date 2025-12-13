import tw from 'twrnc'
import { Text, View } from "react-native";

export default function Settings() {
  return (
    <View style={tw`flex-1 justify-center items-center bg-red-900`}>
      <Text style={tw`text-white text-xl`}>Settings page</Text>
    </View>
  );
}
