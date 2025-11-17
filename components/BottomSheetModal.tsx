import Icon from "@expo/vector-icons/Ionicons";
import React, { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import Modal from "react-native-modal";

export default function BottomSheetModal({ isVisible, onClose, data }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState({});

  const filteredData = data.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const toggleSelect = (id) => {
    setSelected((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      swipeDirection="down"
      onSwipeComplete={onClose}
      style={styles.modal}
    >
      <View style={styles.container}>

        {/* Handler bar */}
        <View style={styles.handler} />

        {/* Search Input */}
        <View style={styles.searchBox}>
          <Icon name="search-outline" size={20} color="#9b9b9b" />
          <TextInput
            placeholder="Search"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* List */}
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.item} onPress={() => toggleSelect(item.id)}>
              <Icon name="briefcase-outline" size={20} color="#4b4b4b" />
              <Text style={styles.itemText}>{item.title}</Text>

              {/* Checkbox */}
              <View
                style={[
                  styles.checkbox,
                  selected[item.id] && styles.checkboxSelected,
                ]}
              />
            </TouchableOpacity>
          )}
        />

      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: {
    justifyContent: "flex-end",
    margin: 0,
    paddingBottom:60
  },
  container: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    maxHeight: "70%",
  },
  handler: {
    width: 50,
    height: 5,
    backgroundColor: "#ccc",
    borderRadius: 10,
    alignSelf: "center",
    marginBottom: 15,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3f3f3",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 20,
  },
  searchInput: {
    marginLeft: 10,
    flex: 1,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },
  itemText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#ccc",
  },
  checkboxSelected: {
    backgroundColor: "#4C8BF5",
    borderColor: "#4C8BF5",
  },
});
