import { useNavigation } from "@react-navigation/native";

import { useEffect } from "react";
import { StyleSheet, Text, View ,StatusBar} from "react-native";

export default function Loading(){
    const nav=useNavigation()
    useEffect(()=>{
     nav.setOptions({headerShown:false})
    },[])
    return (
        <View style={style.div}>
            <StatusBar hidden={false}></StatusBar>
            <Text>Loaidng!!!!</Text>
        </View>
    )
}
const style=StyleSheet.create({
    div:{
        justifyContent:'center',
        alignItems:'center',
        flex:1
    }
})