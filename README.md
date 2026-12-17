# WinIBW4 Scripts 4 ZDB

## Plug-in-Dialog

`zdb_openGithubScripte()` öffnet `Files/Dialogs_zdb/ZDB_dialogPlugIns.html`
als WinIBW-Dialog. Der Dialog enthält eine lokale Kopie der Plug-in-Übersicht;
Stylesheet und Bilder werden von GitHub Pages geladen. Die Kopie wird nicht
automatisch mit der Webseite synchronisiert.

Beim Öffnen fragt der Dialog `getPluginStatusList()` einmal ab und zeigt pro
Karte „Bereits installiert“, „Nicht aktiv“ oder „Status unbekannt“. Der Status bezeichnet
die Bereitschaft registrierter Plug-ins und bestätigt keine Installation.
Die Funktion muss aus dem Dependencies-Plug-in geladen sein.
Nach Änderungen müssen die ZDB-Skripte und Dialogdateien im WinIBW-Profil
aktualisiert und die Skripte neu geladen werden.