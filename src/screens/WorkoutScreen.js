import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useWorkoutStore } from "../store/useWorkoutStore";

export default function WorkoutScreen({ route, navigation }) {
  // Accept both 'physique' and 'character' for flexibility
  const { physique, character } = route.params || {};
  const selectedPhysique = physique || character;

  const addProgram = useWorkoutStore((state) => state.addProgram);

  // Example workout data for the physique
  const workouts = [
    { id: "1", name: "Bench Press", sets: "4x8", day: "Day 1" },
    { id: "2", name: "Pull-Ups", sets: "4x10", day: "Day 1" },
    { id: "3", name: "Squats", sets: "4x12", day: "Day 2" },
    { id: "4", name: "Deadlifts", sets: "4x6", day: "Day 2" },
    { id: "5", name: "Shoulder Press", sets: "3x12", day: "Day 3" },
  ];

  const renderWorkout = ({ item }) => (
    <View className="bg-white rounded-2xl shadow-md p-4 m-2">
      <View className="flex-row justify-between items-center">
        <Text className="text-lg font-semibold text-gray-800">{item.name}</Text>
        <Text className="text-gray-600">{item.sets}</Text>
      </View>
      <Text className="text-sm text-gray-500 mt-1">{item.day}</Text>
    </View>
  );

  if (!selectedPhysique) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-100">
        <Text className="text-lg text-red-500">No physique data found.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100 px-4 pt-10">
      {/* Header */}
      <Text className="text-3xl font-extrabold text-gray-800 mb-1 mt-4">
        {selectedPhysique.name} Workout
      </Text>
      <Text className="text-gray-500 mb-4">{selectedPhysique.tagline}</Text>

      {/* Progress Tracker */}
      <View className="bg-white rounded-2xl shadow-md p-4 mb-4">
        <Text className="text-lg font-bold text-gray-800 mb-2">
          Progress Tracker
        </Text>
        <View className="h-3 bg-gray-200 rounded-full">
          <View className="h-3 w-1/3 bg-green-500 rounded-full" />
        </View>
        <Text className="text-sm text-gray-500 mt-1">3 / 9 workouts done</Text>
      </View>

      {/* Workout Plan */}
      <FlatList
        data={workouts}
        renderItem={renderWorkout}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />

      {/* Add to Program Button */}
      <TouchableOpacity
        onPress={() => {
          addProgram({
            id: selectedPhysique.id,
            name: selectedPhysique.name,
            tagline: selectedPhysique.tagline,
          });
          navigation.navigate("Programs");
        }}
        className="bg-indigo-600 py-4 rounded-2xl mt-6 mb-6 shadow-md"
      >
        <Text className="text-white text-center text-lg font-bold">
          Add to Program
        </Text>
      </TouchableOpacity>
    </View>
  );
}