import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { StatusBar } from 'expo-status-bar';

type MenuItem = {
  name: string;
  course: string;
  price: number;
};

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [name, setName] = useState('');
  const [course, setCourse] = useState('Starter');
  const [price, setPrice] = useState('');
  const [filterCourse, setFilterCourse] = useState('Starter');

  const addMenuItem = () => {
    const parsedPrice = parseFloat(price);
    if (name.trim() && !isNaN(parsedPrice)) {
      const newItem: MenuItem = { name: name.trim(), course, price: parsedPrice };
      setMenuItems([...menuItems, newItem]);
      setName('');
      setCourse('Starter');
      setPrice('');
    } else {
      alert('Please fill in all fields with valid data');
    }
  };

  const filteredItems = menuItems.filter(item => item.course === filterCourse);

  const averagePrice = (course: string) => {
    const items = menuItems.filter(item => item.course === course);
    const total = items.reduce((sum, item) => sum + item.price, 0);
    return items.length ? (total / items.length).toFixed(2) : '0.00';
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Chef Christofski's Menu</Text>
      <Text style={styles.subheader}>WELCOME!</Text>
      <Text style={styles.count}>Total Items: {menuItems.length}</Text>

      {/* Add Item Section */}
      <Text style={styles.sectionTitle}>Add Menu Item</Text>
      <Picker
        selectedValue={course}
        onValueChange={(itemValue) => setCourse(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Starter" value="Starter" />
        <Picker.Item label="Main" value="Main" />
        <Picker.Item label="Dessert" value="Dessert" />
      </Picker>
      <TextInput
        style={styles.input}
        placeholder="Enter item name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter price"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />
      <Button title="Add Item" onPress={addMenuItem} />

      {/* Filter Section */}
      <Text style={styles.sectionTitle}>Filter Menu by Course</Text>
      <Picker
        selectedValue={filterCourse}
        onValueChange={(itemValue) => setFilterCourse(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Starter" value="Starter" />
        <Picker.Item label="Main" value="Main" />
        <Picker.Item label="Dessert" value="Dessert" />
      </Picker>
      <FlatList
        data={filteredItems}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>{item.name} ({item.course}): R{item.price}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>No items found for selected course.</Text>}
      />

      {/* Full Menu Section */}
      <Text style={styles.sectionTitle}>Full Menu</Text>
      <FlatList
        data={menuItems}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>{item.name} ({item.course}): R{item.price}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>No menu items added yet.</Text>}
      />

      {/* Summary Section */}
      <Text style={styles.sectionTitle}>Average Price Per Course</Text>
      <Text>Starter: R{averagePrice('Starter')}</Text>
      <Text>Main: R{averagePrice('Main')}</Text>
      <Text>Dessert: R{averagePrice('Dessert')}</Text>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 40,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subheader: {
    fontSize: 18,
    marginBottom: 10,
  },
  count: {
    fontSize: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    padding: 8,
    marginBottom: 10,
  },
  picker: {
    marginBottom: 10,
  },
  item: {
    padding: 10,
    backgroundColor: '#f2f2f2',
    marginBottom: 5,
  },
  itemText: {
    fontWeight: 'bold',
  },
});