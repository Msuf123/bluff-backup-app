import { StyleSheet, Text, View } from "react-native";

export default function DeletePlayerWar({counter,cancelFunction}){
    return (
        <View style={style.div}>
            <Text>Removing Player in {counter}</Text>
            <Text>Undo.</Text>
        </View>
    )
}
const style=s=StyleSheet.create({
    div:{
        width:"100%",
        height:"100%",
        display:"flex",
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center"
    },
    msg:{
     marginLeft:20
    },
    undoText:{
        marginRight:10,
        textDecorationLine:"underline"
    }
})