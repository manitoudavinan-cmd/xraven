var rsaEngine = new JSEncrypt();
var screenOut = document.getElementById('f_out');

function cmd_generate() {
    screenOut.innerText = "> SYSTEM: Generating 1024-bit RSA keypair...";
    setTimeout(function() {
        rsaEngine.getKey(function() {
            document.getElementById('f_priv').value = rsaEngine.getPrivateKey();
            document.getElementById('f_pub').value = rsaEngine.getPublicKey();
            screenOut.innerText = "> SYSTEM: Keypair generated successfully.";
        });
    }, 500);
}

function cmd_encrypt() {
    var message = document.getElementById('f_input').value;
    var pubKey = document.getElementById('f_pub').value;
    if(!message || !pubKey) return alert("ERREUR: Message ou Clés absentes.");
    rsaEngine.setPublicKey(pubKey);
    screenOut.innerText = rsaEngine.encrypt(message);
    screenOut.style.color = "#4ade80";
}

function cmd_decrypt() {
    var data = document.getElementById('f_input').value;
    var privKey = document.getElementById('f_priv').value;
    if(!data || !privKey) return alert("ERREUR: Données ou Clé privée absentes.");
    rsaEngine.setPrivateKey(privKey);
    var decrypted = rsaEngine.decrypt(data);
    if(!decrypted) {
        screenOut.innerText = "> ERROR: Decryption failed.";
        screenOut.style.color = "#ef4444";
    } else {
        screenOut.innerText = decrypted;
        screenOut.style.color = "#4ade80";
    }
}

function cmd_hash() {
    var val = document.getElementById('f_hash').value;
    if(!val) return screenOut.innerText = "_Awaiting_Signal...";
    screenOut.innerText = CryptoJS.SHA256(val).toString();
    screenOut.style.color = "#a855f7";
}

function cmd_copy() {
    navigator.clipboard.writeText(screenOut.innerText);
    alert("SYSTEM: LOG COPIED.");
}