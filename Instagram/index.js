import { createServer } from 'http';
import router from "./app/router.js";
import 'dotenv/config'



createServer((req, res) => router(req, res))
    .listen(process.env.APP_PORT, () => console.log("listen"))


// // let t = [1, 2, 3].find(x => {
// //     return x > 1
// // })

// // console.log(t);


// let t = [1, 2, 3].filter(x => {
//     return x == 1
// })

// console.log(t);


