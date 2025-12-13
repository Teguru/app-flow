import tw from 'twrnc'
import { Text, View } from "react-native";

export default function History() {
  return (
    <View style={tw`flex-1 justify-center items-center bg-violet-900`}>
      <Text style={tw`text-white text-xl`}>History Page</Text>
    </View>
  );
}
