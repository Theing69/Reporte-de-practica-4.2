import React from "react";
import { StyleSheet,View } from "react-native";
import MapView,{Marker} from 'react-native-maps';


const MapScreen =()=>{
    const TecCoordinates={latitude:21.374300,longitude:-102.877404,};
    const jardinCoordinates={latitude:21.363268, longitude:-102.847253,};

    const initialRegion={...TecCoordinates,
        latitudeDelta:0.05,
        logitudeDelta:0.05,
    };
    return(
        <View style={styles.container}>
            <MapView style={styles.map} initialRegion={initialRegion}>
                <Marker coordinate={TecCoordinates} title={"ITSN"} description={"Tecnologico"}/>
                <Marker coordinate={jardinCoordinates} title={"Centro"} description={"Jardin principal"}/>
            </MapView>
        </View>
    )
    
}
const styles=StyleSheet.create({
        container:{
            flex:1,
        },
        map:{
            flex:1,
        }
    })
    export default MapScreen;