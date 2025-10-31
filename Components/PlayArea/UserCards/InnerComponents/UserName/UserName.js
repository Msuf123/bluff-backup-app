import { useEffect } from "react";
import { View,Text, StyleSheet, Image } from "react-native";

export default function UserName({userNameBottom,userName}){
  
    return(
        <View style={[style.div,userNameBottom?{right:30,top:60}:{}]}>
            <Text style={style.userName}>{userName?userName.opponentName:""}</Text>
            
            
            
        </View>
    )
}
const style=StyleSheet.create({
    div:{
        flex:1,
        width:50,
        height:50,
        backgroundColor:"transparent",position:"absolute",
        width:40,
        height:30,
        right:-34,
        overflow:"scroll",
        top:"40%"
    },
    userName:{
        fontSize:12,
        color:"white",
        fontWeight:"500"
    },
})