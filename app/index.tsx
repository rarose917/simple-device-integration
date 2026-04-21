import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Button, Image, Text, View } from "react-native";

export default function Index() {
  const [message, setMessage] = useState("");
  const [image, setImage] = useState<string | null>(null);

  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setMessage("Image selected!");
      console.log(result);
    } else {
      setMessage("You did not select any image");
    }
  };

  return (
    <View className="flex-1 items-center justify-center px-6 bg-white">
      <Text className="text-lg font-bold text-blue-500 text-center mb-6">
        Press the button to pick an image
      </Text>

      <Button title="Choose Image" onPress={pickImageAsync} />

      {message !== "" && (
        <Text className="mt-4 text-base text-red-500 text-center">
          {message}
        </Text>
      )}

      {image && (
        <Image
          source={{ uri: image }}
          style={{ width: 250, height: 250, marginTop: 20, borderRadius: 12 }}
        />
      )}
    </View>
  );
}
