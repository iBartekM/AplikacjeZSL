import jsonwebtoken from 'jsonwebtoken';
const { sign, verify } = jsonwebtoken;

const createToken = async () => {

    let token = await sign(
        {
            email: "aaa@test.com",
            anyData: "123"
        },
        "verysecretkey", // key powinien być zapisany w .env
        {
            expiresIn: "30s" // "1m", "1d", "24h"
        }
    );
    console.log({ token: token });
}
const verifyToken = (token) => {

    try {
        let decoded = verify(token, "verysecretkey")
        console.log({ decoded: decoded });
    }
    catch (ex) {
        console.log({ message: ex.message });
    }
}


const processToken = () => {
    createToken()
    verifyToken("CI6IkpXVCJ9.eHAiOjE2NTIyMDcyNDZ9.UFylfhywQgHeT20p-Q2DSHMrHhprGkEiH9k4lWYrYEQ")
}

processToken()

