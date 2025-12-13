import tw from 'twrnc'
import { Text, View } from "react-native";

export default function Profile() {
  return (
    <View style={tw`flex-1 justify-center items-center bg-blue-900`}>
      <Text style={tw`text-white text-xl`}>Profile Page</Text>
    </View>
  );
}
