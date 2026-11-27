import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import * as Location from 'expo-location';
import {getPreciseDistance} from 'geolib';

export default function App() {
  const [location, setLocation] = useState(null);
  const [route, setRoute] = useState([]); // Guarda todas las coordenadas recorridas
  const [errorMsg, setErrorMsg] = useState(null);
  const [distancia,setdistancia]=useState(0);

  const TecCoordinates = { latitude: 21.374300, longitude: -102.877404 };
  const jardinCoordinates = { latitude: 21.363268, longitude: -102.847253 };
  

  useEffect(() => {
    let subscription = null;

    (async () => {
      // 1. Pedir permisos
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permiso de ubicación denegado.');
        Alert.alert('Permiso Denegado', 'Activa el GPS o concede permisos en Configuración.');
        return;
      }

      try {
        // 2. Obtener ubicación inicial
        let current = await Location.getCurrentPositionAsync({});
        setLocation(current);
        setRoute([current.coords]); // Inicia la ruta

        // 3. Seguir posición en tiempo real
        subscription = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            timeInterval: 3000, // cada 3 segundos
            distanceInterval: 1, // cada metro recorrido
          },
          (newLocation) => {
            setLocation(newLocation);
            setRoute((prevRoute)=>{
              if(prevRoute.length>0){
                const ultimoPunto=prevRoute[prevRoute.length-1];
                const tramo=getPreciseDistance(ultimoPunto,newLocation.coords);
                setdistancia((Total)=>Total+tramo);
              }
              return [...prevRoute,newLocation.coords]
            })
            
          }
        );
      } catch (error) {
        console.error('Error al obtener ubicación:', error);
        setErrorMsg('No se pudo acceder al GPS.');
      }
    })();

    // Limpiar el listener al desmontar
    return () => {
      if (subscription) subscription.remove();
    };
  }, []);
  

  if (!location && !errorMsg) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Obteniendo ubicación...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {errorMsg ? (
        <Text style={styles.errorText}>{errorMsg}</Text>
      ) : (
        <MapView
          style={styles.map}
          region={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          showsUserLocation={true}
          followsUserLocation={true}
        >
          {/* Marcadores fijos */}
          <Marker coordinate={TecCoordinates} title="ITSN" description="Tecnológico" />
          <Marker coordinate={jardinCoordinates} title="Jardín Principal" description="Centro del pueblo" />

          {/* Ruta recorrida */}
          <Polyline
            coordinates={route}
            strokeColor="#007AFF"
            strokeWidth={5}
          />

          {/* Marcador actual */}
          <Marker
            coordinate={{
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
            }}
            title="Tú estás aquí"
            pinColor="blue"
          />
        </MapView>
      )}
      <Text>distancia</Text>
      {location && (
        <View style={styles.infoBox}>
          <Text>Distancia recorrida : {distancia} </Text>
          <Text style={styles.coordsText}>
            Lat: {location.coords.latitude.toFixed(6)} | Lon: {location.coords.longitude.toFixed(6)}
          </Text>
          <Text style={styles.coordsText}>
            Precisión: ±{location.coords.accuracy.toFixed(2)} m
          </Text>
          <Text style={styles.coordsText}>Puntos en la ruta: {route.length}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#333',
  },
  errorText: {
    textAlign: 'center',
    marginTop: 50,
    color: 'red',
    fontSize: 16,
    paddingHorizontal: 20,
  },
  infoBox: {
    position: 'absolute',
    bottom: 36,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  coordsText: {
    fontSize: 14,
    color: '#333',
    marginVertical: 1,
  },
});