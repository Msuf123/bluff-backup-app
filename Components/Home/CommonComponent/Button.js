import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { Pressable,StyleSheet,Text } from "react-native";

export default function ButtonJs({text,presFun,width,height,parentUrl,token,roomDetailsContext}){
  const nav=useNavigation()
   const [loading,setLoading]=useState(false)
  
    return (
        <Pressable style={[style.div,{width:width,height:50}]} onPressOut={()=>{
          setLoading(true)
          presFun(parentUrl,token,roomDetailsContext,nav,setLoading) 
        }}>
            <Text style={style.text}>{loading?"Loading":text}</Text>
        </Pressable>
    )
}
const style=StyleSheet.create({
    div:{
      borderColor:"black",
      padding:3,
      borderWidth:2,
      margin:5,
      alignItems:"center",
      justifyContent:"center",
      borderRadius:10
     
    },
    text:{
      fontSize:19,
      fontWeight:"800",
      textAlign:"center"
    }
})