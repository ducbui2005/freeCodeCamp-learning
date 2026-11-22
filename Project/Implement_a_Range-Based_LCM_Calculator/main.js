 const gcd = (a,b) => {
  while(b!==0){
    let temp = b;
    b = a % b;
    a = temp
  }
  return a;
 }

const smallestCommons = (arr) => {
  const max = Math.max(arr[0],arr[1]);
  const min = Math.min(arr[0],arr[1])
 let result = [];
 for(let i = min;i<=max;i++){
  result.push(i);
 }
 let answer = result.reduce((acc,cur) => {
  return (acc * cur) / gcd(acc,cur)
 },1)
 return answer
}
console.log(smallestCommons([1, 5]))