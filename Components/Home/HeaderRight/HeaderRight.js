import { useNavigation } from "@react-navigation/native";
import { Image, Pressable,StyleSheet,Text, View } from "react-native";

export default function HeaderRight(){
    const nav=useNavigation()
    return (
        <Pressable onPressOut={()=>nav.navigate('Account')}>
            <Image style={style.img} source={require('../../../assets/user.png')}></Image>
           
        </Pressable>
    )
}
const style=StyleSheet.create({
    img:{
        width:30,
        height:30
    }
})