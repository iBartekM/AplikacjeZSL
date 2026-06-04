import bcryptjs from 'bcryptjs';
const { hash, compare } = bcryptjs;


const pass = "teścior"

const encryptPass = async (password) => {

    let encryptedPassword = await hash(password, 10);
    console.log({ encryptedPassword: encryptedPassword });
}

encryptPass(pass)




const decryptPass = async (userpass, encrypted) => {

    let decrypted = await compare(userpass, encrypted)
    console.log(decrypted);

}

decryptPass(pass, "$2a$10$fQrO5xheP4h25ceOtIw1SuJagKMCh1ttupF6Pn.AhCKO.mQSZnUVy")