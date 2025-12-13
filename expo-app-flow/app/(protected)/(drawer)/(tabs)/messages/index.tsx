import tw from 'twrnc'
import { Text, View } from "react-native";

export default function Messages() {
  return (
    <View style={tw`flex-1 justify-center items-center bg-yellow-900`}>
      <Text style={tw`text-white text-xl`}>Messages Page</Text>
    </View>
  );
}
