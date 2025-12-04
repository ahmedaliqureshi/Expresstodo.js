import axios from 'axios'; 
async function apiCall(){
try {
    let res= axios.get('http://localhost:5000/hello');
    console.log(res.data)
} catch (error) {
    console.log(error);
}
}
console.time()
for(let i = 0; i<=1000;i++)
{
    apicall()
}
console.timeEnd()