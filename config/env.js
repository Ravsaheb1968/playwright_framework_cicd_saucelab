const env = process.env.ENV || "qa";
console.log(process.env.ENV);
const environments = {
    qa:{
        baseURL: "https://www.saucedemo.com/"
    },
    rfs:{
        baseURL:"https://www.saucedemo.com/rfs"
    },
    uat:{
        baseURL:"https://www.saucedemo.com/uat"
    }
}

export default environments[env];

