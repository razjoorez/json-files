
async function getApples() {
const apples =  await fetch('http://localhost:3000/3')
const apple3=  await apples.json();
console.log('apples:',apple3)
return await apple3

};


const gtapp = getApples();
//console.log(gtapp)




const promise1 = new Promise()