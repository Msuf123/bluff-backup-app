import { Image, Pressable, StyleSheet } from "react-native";

export default function RightHeaderBarLobbyArea(){
    return(
        <Pressable>
            <Image style={style.img} source={require('../../../../assets/info.png')}></Image>
        </Pressable>
    )
}
const style=StyleSheet.create({
    img:{
        width:30,
        height:30
    }
})