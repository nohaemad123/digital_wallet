
// import aesjs from 'aes-js'
// import sha256 from 'js-sha256'

var fromaddress = `-----BEGIN PUBLIC KEY-----
MIGJAoGBALsmvpBmkDFnVBQ4sha/tffuKCkZ2GVl3JmEmg6FPyD6/Dh16FEOiYyS
Q9IJvP8TlBfaXUJgU3hbUZX/kP6Gw6IKhiJ2iO1mIX3qlQGPUyBZV2oT8vvjzerR
+NqdbGV9MJoM1aThz9ZjzGt8T77h8kqzfRrw+iR0BE9oBxnbGD1LAgMBAAE=
-----END PUBLIC KEY-----
-----BEGIN PUBLIC KEY-----
MIGJAoGBAOXzXA2wh43rxMSs68ub7T2+1cpuseiSCju0bOBL6cZiixufEtUs5wpN
d7VEi+THN7WzXLLedez8OcrBCpJQnQQQKK/o3WPCpC2x4hlXalXRYFT/Yar/jqrA
YgoL9RSzoQLdiGkUbD89HDEzRoips7Z8gmubZu7xyJXYa55FSAStAgMBAAE=
-----END PUBLIC KEY-----
100`;
var flat_currency = true;
var time = '';

var toaddress = '';
var amount = '';
var privkey = "-----BEGIN RSA PRIVATE KEY-----\nMIICXQIBAAKBgQC7Jr6QZpAxZ1QUOLIWv7X37igpGdhlZdyZhJoOhT8g+vw4dehR\nDomMkkPSCbz/E5QX2l1CYFN4W1GV/5D+hsOiCoYidojtZiF96pUBj1MgWVdqE/L7\n483q0fjanWxlfTCaDNWk4c/WY8xrfE++4fJKs30a8PokdARPaAcZ2xg9SwIDAQAB\nAoGBAKh9Vy81xzdTKXUTHfIxIqhVdz6ZkCKptBNaOEA+YflVPOGv9TmUdu1heUGN\nluOmQru+0htCEaPXwvniHi2oMlMTXDh35EQwcqu+HMhiq1alqz7KFPr/szhfDOmo\nR1btbY+es9TdSlxed2V4Eodr8tPnNtkNTvagDXhh/cdeH0+xAkEA6eiviUxinT6p\nsUDrO0x54XIUOBZOCX+cxamn0upf0oUK87pWcqe8BxxLbULfU1YS/39dZiXhslxk\n9AZYOu+ATwJBAMzTlLwDd/6Uaq7FEX9EnJ+dL+6ArrNBYi3aB4cWNJwL0Ns4SqwC\nAmzqj5qYj1jnLQv2T6gA33rAEFwLDz042EUCQGnmLerkSVVVtHAKqzU6p4eZJWxL\nNON6Ahk/eTq1X9Ko5093UoIwTKGPftqlxwQs2QcRu9BuYCNnT1FnufRc0GMCQDVj\n9YIouU+P6lsSHWR6QwVMGOFng6JQKcJf8dRhkmcWoWNzQeuiPnWbksEugTcgU1qp\n4sudJqO9isYjT96aga0CQQDJI2slNpW+EiryVuTigC8v7MtevFG7njFiV9sXWexO\nSRU18Z8VyPAzOtKkU5E3uCm5OjwxX+0iChNkii98dLAg\n-----END RSA PRIVATE KEY-----\n";
var hSig = "";
var token_id = "";
var trasnaction_time = "";
function setParam(from, to, amt, priv_key,time) {
  this.fromaddress = from;
  this.toaddress = to;
  this.amount = amt.toString();
  this.privkey = priv_key;
  this.trasnaction_time=time;
  console.log("Don . . . JS");
  SerializeTransaction();
}

function setParam2(from, amt,time, id, priv_key) {
  this.fromaddress = from;
  this.token_id = id;
  this.amount = amt.toString();
  this.privkey = priv_key;
  this.trasnaction_time=time;
  SerializeTransaction2();
}


function doSign(tx, hashAlg) {
  prv = KEYUTIL.getKey(privkey);
  // generate Signature object
  sig = new KJUR.crypto.Signature({ "alg": "SHA256withRSA" });
  // set private key for sign
  sig.init(prv);
  // update data
  sig.updateString(tx);
  // calculate signature
  sigHex = sig.sign();
  hSig = sigHex;
  //
  console.log("signature: " + sigHex);
}
function gethSig() {
  console.log("Signature : ??  " + hSig)
  return hSig;
}
function doVerify() {
  //var sMsg = document.form1.msgverified.value;
  //var hSig = document.form1.sigverified.value;

  //var pubKey = KEYUTIL.getKey(document.form1.cert.value);
  //var isValid = pubKey.verify(sMsg, hSig);

  // display verification result
  if (isValid) {
    _displayStatus("valid");
  } else {
    _displayStatus("invalid");
  }
}

function copyMsgAndSig() {
  _displayStatus("reset");
  //document.form1.msgverified.value = document.form1.transaction.value;
  //document.form1.sigverified.value = document.form1.siggenerated.value;
}
function hexToBase64(str) {
  return btoa(String.fromCharCode.apply(null,
    str.replace(/\r|\n/g, "").replace(/([\da-fA-F]{2}) ?/g, "0x$1 ").replace(/ +$/, "").split(" "))
  );
}
// Base64 to Hex
function base64ToHex(str) {
  for (var i = 0, bin = atob(str.replace(/[ \r\n]+$/, "")), hex = []; i < bin.length; ++i) {
    let tmp = bin.charCodeAt(i).toString(16);
    if (tmp.length === 1) tmp = "0" + tmp;
    hex[hex.length] = tmp;
  }
  return hex.join(" ");
}
function SerializeTransaction() {

  // RSA signature generation
  var sig = new KJUR.crypto.Signature({ "alg": "SHA1withRSA" });
  var prvKeyPEM = this.privkey
  sig.init(prvKeyPEM);
  console.log("The Signature data is: ", this.fromaddress + this.toaddress + this.amount+this.trasnaction_time)
  sig.updateString(this.fromaddress + this.toaddress + this.amount+this.trasnaction_time);
  var hSigVal = sig.sign();
  //doSign(test,"sha256");
  //console.log(hSigVal)""
  let finalSignature = hexToBase64(hSigVal);
  //document.form1.siggenerated.value = finalSignature;
  this.hSig = finalSignature;
}

function SerializeTransaction2() {

  // RSA signature generation
  var sig = new KJUR.crypto.Signature({ "alg": "SHA1withRSA" });
  var prvKeyPEM = this.privkey
  sig.init(prvKeyPEM);
  console.log("The Signature data is: ", this.fromaddress + this.amount + this.token_id+this.trasnaction_time)
  sig.updateString(this.fromaddress + this.amount +this.trasnaction_time + this.token_id);
  var hSigVal = sig.sign();
  //doSign(test,"sha256");
  //console.log(hSigVal)
  let finalSignature = hexToBase64(hSigVal);
  //document.form1.siggenerated.value = finalSignature;
  this.hSig = finalSignature;
}

function serializeTransactionAlg(msg , prv_key) {
  // RSA signature generation
  var sig = new KJUR.crypto.Signature({"alg": "SHA1withRSA"});
  var prvKeyPEM = prv_key
  sig.init(prvKeyPEM);
  sig.updateString(msg);
  var hSigVal = sig.sign();
  let finalSignature = hexToBase64(hSigVal);
  return  finalSignature;
}

function encrypt_transaction2() {

  var validator_publickey = JSON.parse(JSON.parse("validator public key"))
  var publicKey = forge.pki.publicKeyFromPem(validator_publickey);

  // convert string to UTF-8 encoded bytes
  var buffer = forge.util.createBuffer("d5fce9709e9cae77db9ecf540758e7c3d6787acd");
  var bytes = buffer.getBytes();

  // encrypt data with a public key using RSAES PKCS#1 v1.5
  var encrypted = publicKey.encrypt(bytes, 'RSAES-PKCS1-V1_5');

  // base64-encode encrypted data to send to server
  var b64Encoded = forge.util.encode64(encrypted);
  console.log(b64Encoded);
  localStorage.setItem("encryption data", b64Encoded);
  return b64Encoded;
}

function get_send_details(send_details_string) {
  let code = (function () {
    return {
      encryptMessage: function (messageToencrypt = send_details_string, bytes = '') {
        // convert string to UTF-8 encoded bytes
        var buffer = forge.util.createBuffer("d5fce9709e9cae77db9ecf540758e7c3d6787acd");
        var bytes = buffer.getBytes();
        // var encryptedMessage = CryptoJS.AES.encrypt.base64ToHex(messageToencrypt, bytes);
        // var tm=CryptoJS.enc.Hex.parse(encryptedMessage); // This converts to Type Word which is required for below function as input
//  console.log("encryptedMessage ")
  
// var hash = CryptoJS.HmacSHA256("Message", "Secret Passphrase");
        console.log("xxxxxxxxxxxxxxxxx : " +  CryptoJS.HmacSHA256("Message", "test"))
        console.log("encrypt message : " + encryptedMessage);
        // encrypt("test","test");
        // console.log("crypto function : " + encrypt("test","test"))
        console.log("secret key : " + bytes);

        console.log("message to encrypt : " + messageToencrypt);

        return encryptedMessage.toString();

      },
    }
  })();

  var encryptMessage = code.encryptMessage(send_details_string, "d5fce9709e9cae77db9ecf540758e7c3d6787acd");

  return encryptMessage;
}

function encrtyption(clearText, passphrase){
  var bs = 32;
  var hash = sha256.create();

  this.passphrase = 'secure';

  // We need the digest
  var key = hash.update(passphrase).digest();

  var clearBytes = aesjs.utils.utf8.toBytes(clearText);

  // We need a min length
  var fillCount = (bs - clearBytes.length % bs);
  var char = String.fromCharCode(fillCount);

  // Pad it to up
  for (var i = 0; i < fillCount; i++) {
      clearText += char;
  }

  clearBytes = aesjs.utils.utf8.toBytes(clearText);

  var crypto = window.crypto || window.msCrypto; // for IE 11
  var iv = new Uint8Array(16);

  // Get a set of random numbers (0-255)
  crypto.getRandomValues(iv);

  var aesCbc = new aesjs.ModeOfOperation.cbc(key, iv);
  var cryptedBytes = aesCbc.encrypt(clearBytes);

  // Add the IV in the beginning (our salt)
  var withIv = new Uint8Array(iv.length + cryptedBytes.length);
  withIv.set(iv);
  withIv.set(cryptedBytes, iv.length);

  return new Buffer(withIv).toString('base64');
}
//console.log(encrtyption("str1","ste2"))



// console.log(code.encryptMessage('hiiiiiiiiiiiiii',"d5fce9709e9cae77db9ecf540758e7c3d6787acd"));
