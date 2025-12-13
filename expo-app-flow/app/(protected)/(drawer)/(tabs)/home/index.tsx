import tw from 'twrnc'
import { Text, View, FlatList, Pressable } from "react-native";
import { Link, useLocalSearchParams } from 'expo-router';

export default function Home() {

  const data = [
    {
      id: 1,
      title: 'Account Number 1',
      description: 'Current Account',
      href: 'accounts/1'
    },
    {
      id: 2,
      title: 'Account Number 2',
      description: 'Savings Account',
      href: 'accounts/2'
    },
    {
      id: 3,
      title: 'Account Number 3',
      description: 'Transfers Account',
      href: 'accounts/3'
    },
    {
      id: 4,
      title: 'Account Number 4',
      description: 'Business Account',
      href: 'accounts/4'
    },
  ]

  const Card = ({ title, description, href }: { title: string, description: string, href: any }) => (
    <Link href={href} asChild>
      <Pressable style={tw`bg-white rounded-xl p-4 shadow-md active:opacity-80 w-80 h-24`}>
        <Text style={tw`text-lg font-semibold`}>
          {title}
        </Text>
        <Text style={tw`text-gray-500 mt-1`}>
          {description}
        </Text>
      </Pressable>
    </Link>
  )

  return (
    <View style={tw`flex-1 justify-center items-center bg-blue-900`}>
      <Text style={tw`text-white text-xl`}></Text>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={tw`p-4`}
        ItemSeparatorComponent={() => <View style={tw`h-4`} />}
        renderItem={({ item }) => (
          <Card
            title={item.title}
            description={item.description}
            href={item.href}
          />
        )}
      />
    </View>
  );
}
