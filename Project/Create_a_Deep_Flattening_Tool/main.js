const steamrollArray = (nest) => {
  let result = [];
  for(let i = 0 ;i<nest.length;i++){
    if(Array.isArray(nest[i])){
      result.push(...steamrollArray(nest[i]))
    }
    else{
      result.push(nest[i])
    }
  }
  return result
}
console.log(steamrollArray([1, {}, [3, [[4]]]]))