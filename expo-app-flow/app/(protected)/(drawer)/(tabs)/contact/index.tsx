import tw from 'twrnc'
import { Text, View } from "react-native";

export default function Contact() {
  return (
    <View style={tw`flex-1 justify-center items-center bg-green-900`}>
      <Text style={tw`text-white text-xl`}>Contact Page</Text>
    </View>
  );
}
