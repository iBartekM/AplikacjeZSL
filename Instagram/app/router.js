import { log, timeStamp } from "console";
import path from "path";
import { photos, users } from "./model.js";
import getRequestData from "./utils.js";
import controller from "./controller.js";
import formidable from "formidable";
import bcryptjs from 'bcryptjs';
const { hash, compare } = bcryptjs;
import jsonwebtoken from 'jsonwebtoken';
import { existsSync, mkdir, mkdirSync, renameSync } from "fs";

const { sign, verify } = jsonwebtoken;
const __dirname = path.resolve();

const router = async (req, res) => {
    if (req.url == "/api/photos" && req.method == "POST") {
        let form = formidable({});
        form.keepExtensions = true
        form.uploadDir = __dirname + '/api/photos/'
        form.parse(req, function (err, fields, files) {
            // console.log(JSON.stringify(files.file.path));
            let oldPath = JSON.stringify(files.file.path)
            let oldPathSplitted = oldPath.split("\\")

            console.log(oldPathSplitted[8]);

            if (existsSync(path.join(form.uploadDir, fields.album))) {
                console.log("Album o podanej nazwie isnteje");
            }
            else {
                console.log('Album stworzony');
                mkdirSync(path.join(form.uploadDir, fields.album))
                let newPath = form.uploadDir + fields.album + "/" + oldPathSplitted[8]
                renameSync(oldPath, newPath)
            }


            let id = new Date().getTime()
            let CurrentPhoto = [{
                id: id,
                album: fields.album,
                url: form.uploadDir,
                lastChange: "original",
                history: [{
                    status: "original",
                    timeStamp: id
                }]
            }]

            // mkdirSync("" )
            // mkdirSync("")
            // res.end(JSON.stringify(CurrentPhoto, null, 5))
        });
    }
    else if (req.url == "/api/user/register" && req.method == "POST") {
        let data = await getRequestData(req)
        let data1 = JSON.parse(data)
        let id = new Date().getTime()
        const pass = data1.password
        const encryptPass = async (password) => {

            let encryptedPassword = await hash(password, 10);
            console.log({ encryptedPassword: encryptedPassword });
        }
        encryptPass(pass)
        const decryptPass = async (userpass, encrypted) => {
            let decrypted = await compare(userpass, encrypted)
            console.log(decrypted);

        }
        decryptPass(pass, "$2a$10$JSBKEqOTCDfqCxpmV4GL8ObuXBQXrgumoGmaUqcbJ9JaKwYSjM0rC")
        const createToken = async () => {

            let token = await sign(
                {
                    email: data1.email
                },
                "verysecretkey", // key powinien być zapisany w .env
                {
                    expiresIn: "1h" // "1m", "1d", "24h"
                }
            );
            console.log({ token: token });
            // res.writeHead(200, "content-type", "applicatiion/json")
            let msg = {
                content: `Skopiuj poniższy link do przeglądarki`,
                link: `http://localhost:3000/api/user/confirm/${token}`,
                // token: token,
                content2: `w celu potwierdzenia konta`,
                warning: `Uwaga: link jest ważny przez godzinę kopiuj`
            }
            res.end(JSON.stringify(msg, null, 5))
        }


        const processToken = () => {
            createToken()
            // verifyToken("CI6IkpXVCJ9.eHAiOjE2NTIyMDcyNDZ9.UFylfhywQgHeT20p-Q2DSHMrHhprGkEiH9k4lWYrYEQ")
        }

        processToken()
        let data_tab = {
            id: id,
            name: data1.name,
            lastName: data1.lastName,
            email: data1.email,
            password: data1.password,
            comfirmed: false,
            // hash: encryptedPass
        }
        console.log(data1);
        controller.add(data_tab)
        // res.end(JSON.stringify(users, null, 5))
    }
    else if (req.url.match(/\/api\/user\/confirm\/+/) && req.method == "GET") {
        const link = req.url.split('/')
        const verifyToken = (token) => {

            try {
                let decoded = verify(token, "verysecretkey")
                console.log({ decoded: decoded });
                res.end("Zarejestrowano poprawnie")
                controller.update(users)
            }
            catch (ex) {
                console.log({ message: ex.message });
                res.end("Rerjestracja zakonczona niepowodzeniem")
            }
        }
        res.end(verifyToken(link[4]))
    }
}

export default router
