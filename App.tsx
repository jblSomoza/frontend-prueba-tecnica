import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { getItems } from './core/actions';
import { useItemsStore } from './core/store/items.store';

export default function App() {

  const state = useItemsStore();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const items = await getItems();

    state.setItems(items);
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={state.items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <Text>{item.name}</Text>
            <Text>{item.description}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
