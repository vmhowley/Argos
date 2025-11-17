import { StyleSheet, Text, View } from 'react-native';


export default function TabTwoScreen() {
  return (
    <View style={styles.container}>
      <View className='grid gap-2 items-center bg-red-600 w-full h-80 pt-16  '>
        <Text className='text-3xl text-white '>Emergency SOS</Text>
        <Text className=' text-white '>Press to instantly alert your emergency contacts</Text>
      <View className='bg-white  rounded-xl py-14 px-28 p-8'>
        <Text className='font-bold text-red-500'>Activate SOS</Text>
      </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
