import * as jsonwebtoken from 'jsonwebtoken';

// require('express');
// var jsonwebtoken = require('jsonwebtoken');

function createToken(){
    const user = { id: 3 };
  
    // then return a token, secret key should be an env variable
    const token = jsonwebtoken.sign({ user: user.id }, 'Admin key');
    return token;
    // const admin = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjozLCJpYXQiOjE1NjY5ODg0MTR9.QdGTdjyoXsoL8opG1TXMpaJf_8Up3zjeg09JRMrZ_kU";
    // return admin;
    // console.log("hfjsdhhdjhjkshkhkkj ");
}