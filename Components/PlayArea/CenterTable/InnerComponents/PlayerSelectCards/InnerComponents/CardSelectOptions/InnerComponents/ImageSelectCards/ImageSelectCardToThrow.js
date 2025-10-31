import { useEffect } from "react";
import { StyleSheet,Image, View } from "react-native";
import ImageCardWithState from "../IndividualCadsForEachState/ImageCardWithState";

export default function SelectCardToThrow({data,urls}){
   
    return (
        <View style={style.div}>
            {data.map((item,k)=>{
             
              return <ImageCardWithState cardName={item} index={k} url={urls+'/image/'+item.name} key={k} ></ImageCardWithState>
               
            })}
          
        </View>
    )
}
const style=StyleSheet.create({
    div:{
      display:"flex",
      flexDirection:"row",
      alignItems:"center",
      justifyContent:"space-around",
      backgroundColor:"transparent",
      width:"80%",
      height:"100",
      margin:"auto"
    },
    img:{
        width:70,
        height:70,marginBottom:10,marginRight:10
    }
})