import { View, Text, Image, TouchableOpacity, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useWorkoutStore } from "../store/useWorkoutStore";

// Dummy data for characters
const characters = [
  {
    id: "1",
    name: "Toji Fushiguro",
    tagline: "The Sorcerer Killer Physique",
    image: "https://i.pinimg.com/1200x/82/fc/c0/82fcc083e387b487870658b50d2e771a.jpg", // replace with real asset
  },
  {
    id: "2",
    name: "Levi Ackerman",
    tagline: "Agile & Lean Physique",
    image: "https://i.pinimg.com/736x/7f/53/7b/7f537bca9a4b666fa363355d4ec88ff5.jpg", // replace with real asset
  },
  {
    id: "3",
    name: "Baki Hanma",
    tagline: "Ultimate Fighter Physique",
    image: "https://i.pinimg.com/736x/9e/fd/82/9efd82bf24c2850676522c3817ee218c.jpg", // replace with real asset
  },
];

const footerTabs = [
  { name: "Home", icon: "home" },
  { name: "Workouts", icon: "barbell" },
  { name: "Profile", icon: "person" },
];

export default function HomeScreen({ navigation }) {

  const addProgram = useWorkoutStore((state) => state.addProgram);

  const renderCharacter = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("Workout", { character: item, addProgram })}
      className="bg-white rounded-2xl shadow-md p-4 m-2 w-40"
    >
      <Image
        source={{ uri: item.image }}
        className="w-full h-32 rounded-xl"
        resizeMode="cover"
      />
      <Text className="text-lg font-bold mt-2">{item.name}</Text>
      <Text className="text-gray-500 text-sm">{item.tagline}</Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-gray-100 px-4 pt-10">
      <Text className="text-4xl font-extrabold text-gray-800 mt-3 mb-3">AniBody</Text>

      <Text className="text-2xl font-extrabold text-gray-800 mt-3 mb-4">
        Choose Your Anime Physique
      </Text>

      <FlatList
        data={characters}
        renderItem={renderCharacter}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
