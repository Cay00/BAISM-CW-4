Java.perform(function () {
    var RootDetector = Java.use("com.mobilesec.lab.RootDetector");

    RootDetector.isDeviceRooted.implementation = function () {
        console.log("[*] isDeviceRooted() wywolane, oryginalnie true, zmienione na false");
        return false;
    };

    console.log("[*] Hook na isDeviceRooted() zainstalowany.");
});
