export default function joinRoom(parentUrl,token,roomNumber){
 


    const url=(parentUrl+'/room?action=join&token='+token+'&roomNumber='+roomNumber).replace('http','ws')
    
    const webSocket=new WebSocket(url)
    webSocket.onopen=()=>{
         console.log('Connctione stableds')
         
    }
    webSocket.onmessage=(e)=>{
        console.log("incomming msg")
        console.log(e.data)
    }
    webSocket.onclose=(ev)=>{
        
       
        console.log("Connection close",ev)
    }
    webSocket.onerror=(ev)=>{
        console.log(ev)
        
        Toast.show({
            type:"error",
            text1:"Can't create room",
            text2:"Please try again later"
        })
    }
}
