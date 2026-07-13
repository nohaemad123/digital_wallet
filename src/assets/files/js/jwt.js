var algorithm = "HS256";

var payload = [
    adminkey = '',
    userkey = '',
    expirationtime = ''
]

function setParam(algorithm, adminkey, userkey, expirationtime) {
    algorithm = algorithm;
    payload.adminkey = adminkey;
    payload.userkey = userkey;
    payload.expirationtime = expirationtime;
    console.log("Don . . . JS");
  }




function _genJWS() {
    var sHead = newline_toDos(algorithm);
    var head = KJUR.jws.JWS.readSafeJSONString(sHead);
    var sPayload = newline_toDos(payload);
    var hN = document.form1.pubkey1_n.value;
    var hE = document.form1.pubkey1_e.value;
    var hD = document.form1.pubkey1_d.value;

    var prv;
    try {
        if (hN.match(/^[8-9,a-f]/)) hN = "00" + hN;
        prv = KEYUTIL.getKey({ n: head, e: sPayload});
        sResult = KJUR.jws.JWS.sign(head.alg, sHead, sPayload, prv);
    } catch (ex) {
        alert("Error: " + ex);
    }
}

function gethSig() {
    console.log("Signature : ??  "+hSig)
    return sResult;
  }

function _checkIfSame() {
    var jws1 = new KJUR.jws.JWS();
    var sJWS = document.form1.jwsgenerated1.value;
    var sExpectedEncodedSignatureValue = document.form1.jwsexpectedencsig1.value;
    var sEncodedSignatureValueOfJWS = null;

    try {
        var a = sJWS.split(/\./);
        sEncodedSignatureValueOfJWS = a[2];
    } catch (ex) {
        alert("Error: " + ex);
        return;
    }

    //alert(sEncodedSignatureValueOfJWS + "\n" + sExpectedEncodedSignatureValue);

    if (sEncodedSignatureValueOfJWS == sExpectedEncodedSignatureValue) {
        alert("Success: these are the same.");
    } else {
        alert("Fail: these are different.");
    }
}