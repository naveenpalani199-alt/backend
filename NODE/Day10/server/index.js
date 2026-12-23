import bcrypt from "bcrypt";

const password = "Student123";
const saltRounds = 10;

const hashPassword = async () => {

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    console.log("Salt Rounds:", saltRounds);
    console.log("Hashed Password:", hashedPassword);

    const result = await bcrypt.compare(password, hashedPassword);

    console.log("Password Matched:", result);
};

hashPassword();
