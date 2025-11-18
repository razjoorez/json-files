const p = new Promise((resolve,reject)=> {
    const numberOfCustomers = 1;

    if(numberOfCustomers>5) {
        resolve('success');
    }else {
        reject('Not enough promotion');
    }
});

p.then((value)=> console.log(value))
.catch((reason)=> console.log(reason));

const checkResults = async ()=> {
    try {

        const value = await p;
        console.log(value);
    }catch(reason){
        console.log('async: ',reason)
    }
};

checkResults();


//Fetch

fetch('http://localhost:3000/1')
.then(res=>{ return res.json()})
.then(data=> console.log(data))