import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import * as Location from "expo-location";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme
} from "react-native";

import { Dropdown } from "react-native-element-dropdown";
import MapView, { Marker } from "react-native-maps";
import thief from "../../assets/images/thief.png";

// --------- MAP STYLES ----------
const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#000" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#000" }] },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#d6875b" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#181818" }],
  },
  {
    featureType: "poi",
    elementType: "geometry",
    stylers: [{ color: "#232323" }],
  },
];

const lightMapStyle = []; // default Google style
// --------------------------------

export default function Home() {
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);

  const data = [
    { label: "", value: "1" },
    { label: "Item 2", value: "2" },
    { label: "Item 3", value: "3" },
    { label: "Item 4", value: "4" },
    { label: "Item 5", value: "5" },
    { label: "Item 6", value: "6" },
    { label: "Item 7", value: "7" },
    { label: "Item 8", value: "8" },
  ];
  const data1 = [
    { label: "Item 1", value: "1" },
    { label: "Item 2", value: "2" },
    { label: "Item 3", value: "3" },
    { label: "Item 4", value: "4" },
    { label: "Item 5", value: "5" },
    { label: "Item 6", value: "6" },
    { label: "Item 7", value: "7" },
    { label: "Item 8", value: "8" },
  ];

  const theme = useColorScheme();
  const isDark = theme === "dark";

  const bottomSheetRef = useRef<any>(null);
  const mapRef = useRef<any>(null);

  const snapPoints = useMemo(() => ["20%", "50%", "80%"], []);

  const [location, setLocation] = useState<Location.LocationObject | null>(
    null
  );
  const [region, setRegion] = useState<{
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  } | null>(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        console.log("Permiso denegado");
        return;
      }

      // SEGUIMIENTO EN TIEMPO REAL
      await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Highest,
          timeInterval: 1000,
          distanceInterval: 1,
        },
        (loc) => {
          setLocation(loc);

          const newRegion = {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          };

          setRegion(newRegion);

          // mover la cámara
          mapRef.current?.animateCamera({
            center: {
              latitude: loc.coords.latitude,
              longitude: loc.coords.longitude,
            },
            zoom: 0,
          });
        }
      );
    })();
  }, []);

  if (!region) return null; // Espera ubicación inicial

  return (
    <View style={{ flex: 1 }}>
      {/* MAPA */}
      <View style={styles.mapBackground}>
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={region}
          showsUserLocation={true}
          showsMyLocationButton={true}
          customMapStyle={isDark ? darkMapStyle : lightMapStyle}
        >
          <Marker
            coordinate={{
              latitude: region.latitude,
              longitude: region.longitude,
            }}
            title="Tu ubicación"
          />
          <Marker
            image={thief}
            coordinate={{
              latitude: region.latitude + 0.0001,
              longitude: region.longitude + 0.0018,
            }}
            title="Robo"
          />
        </MapView>
      </View>

      {/* BOTTOM SHEET */}
      <View style={StyleSheet.absoluteFill}>
        <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0} // si usas header, ajusta esto
    >

        <BottomSheet
          enableDynamicSizing={true}
          backgroundStyle={
            isDark ? { backgroundColor: "#000" } : { backgroundColor: "#fff" }
          }
          ref={bottomSheetRef}
          index={0}
          snapPoints={snapPoints}
          >
          <BottomSheetView
            className={`${isDark ? "bg-black" : "bg-white"} `}
            style={styles.contentContainer}
            >
            <View
              className="flex justify-center items-center  gap-2 mb-16 "
              style={styles.container}
              >
              <Text style={[styles.text,{color: isDark ? "#fff":"#000"} ]}>Drag to expand</Text>
              <Pressable
                className="bg-red-500 items-center justify-center rounded-xl w-96 h-20"
                onPress={() => Alert.alert("Llamando al 911...")}
                >
                <Text style={[styles.text,{color: isDark ? "#fff":"#000"} ]} className="text-white font-bold text-2xl ">
                  EMERGENCY SOS
                </Text>
              </Pressable>
              <Text style={[styles.text,{color: isDark ? "#fff":"#000"} ]}>Instantly alert your emergency contacts</Text>
            </View>
            <View className="gap-2" style={styles.container}>
              <Dropdown
                style={[styles.dropdown, isFocus && { borderColor: "blue" }]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={data}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? "Tipo de incidente" : "..."}
                searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={(item) => {
                  setValue(item.value);
                  setIsFocus(false);
                }}
                renderLeftIcon={() => (
                  <AntDesign
                  style={styles.icon}
                  color={isFocus ? "blue" : "black"}
                  name="safety"
                  size={20}
                  />
                )}
                />
              <Dropdown
                style={[styles.dropdown, isFocus && { borderColor: "blue" }]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={data1}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? "Area" : "..."}
                searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={(item) => {
                  setValue(item.value);
                  setIsFocus(false);
                }}
                renderLeftIcon={() => (
                  <MaterialIcons
                  style={styles.icon}
                  color={isFocus ? "blue" : "black"}
                  name="location-on"
                  size={20}
                  />
                )}
                />

              <TextInput
                placeholder="Descripcion"
                className="rounded-xl w-full"
                editable
                multiline
                numberOfLines={4}
                maxLength={40}
                style={styles.textInput}
                />
            </View>
          </BottomSheetView>
        </BottomSheet>
                </KeyboardAvoidingView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    width: "90%",
  },
  containerPicker: {
    borderColor: "lightblue",
    borderWidth: 1,
    borderRadius: 5,
    width: "90%",
  },
  contentContainer: {
    flex: 1,
    alignItems: "center",
  },
  mapBackground: {
    flex: 1,
    backgroundColor: "#1a1a1a",
  },
  map: {
    width: "100%",
    height: "100%",
  },
  dropdown: {
    height: 50,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: "absolute",
    backgroundColor: "white",
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  text:{
    color:'white'
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  textInput: {
    padding: 10,
    height:45,
    borderColor: "#C0C0C0",
    borderWidth: 1,
  },
});
