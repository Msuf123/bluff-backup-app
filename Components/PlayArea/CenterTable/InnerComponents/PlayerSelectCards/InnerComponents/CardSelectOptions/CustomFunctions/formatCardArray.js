export default function formatArrayForDisplay(allData){
let a=allData
let index=0
let result=[]

while(index<a.length){
 let arrayToPush=a.slice(index,index+5)
 result.push(arrayToPush)
 index+=5
}

return result
}

