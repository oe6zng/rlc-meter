# Smartphone-RLC-Meter

[English version](README.en.md)

> **⚠ NIEMALS an Bauteilen unter Spannung messen. Kondensatoren vor dem Messen entladen.**
>
> Die Messbrücke hat keinen Schutz. Jede Fremdspannung an den Messspitzen liegt direkt am Kopfhörerausgang und am Mikrofoneingang des Geräts und kann es zerstören. Nur ausgebaute oder spannungsfreie Bauteile messen, niemals an Geräten am Netz.

<!--
  Produktbild: Foto als bilder/rlc-meter.jpg in dieses Repository laden,
  dann erscheint es hier auf der Startseite. Anderer Dateiname: Zeile darunter anpassen.
-->
![Smartphone-RLC-Meter: Messbrücke am Headset-Anschluss, App im Browser](bilder/rlc-meter.jpg)

## Worum es geht

**Das ist kein fertiges Produkt.** Es ist ein Beispiel dafür, was heute möglich ist: Mit begrenztem Knowhow, mit KI als Werkzeug und mit der Technik, die in jedem aktuellen Smartphone steckt, entsteht aus einfachsten Mitteln ein erstaunliches Ergebnis. Vier Bauteile um wenige Cent und eine einzelne HTML-Datei ergeben ein Messgerät für Widerstand, Kapazität und Induktivität.

Wer es nachbaut, bekommt ein Experiment, kein geprüftes Messgerät. Genauigkeitsangaben gibt es noch nicht, und nicht jedes Gerät eignet sich (siehe „Grenzen“ und „Stand der Erprobung“).

Das RLC-Meter läuft im Browser eines Smartphones oder Notebooks und misst über den Headset-Anschluss: Die zwei Kopfhörerausgänge speisen eine kleine passive Messbrücke, der eine Mikrofoneingang misst. Ein Stereo-Eingang ist nicht nötig.

**App öffnen:** <https://rccw.codeberg.page/rlc-meter/rlc-meter.html>

Stand: App Rev AB.

## Was man braucht

- Android-Smartphone oder Notebook mit aktuellem Chrome
- Headset-Anschluss: 3,5-mm-Klinke (vierpolig, CTIA) oder USB-C-Adapter mit Mikrofoneingang, z. B. Samsung EE-UC10J
- die Messbrücke: vier Widerstände und ein Kondensator (siehe unten)

## Installation

### Direkt im Browser

Die Adresse oben öffnen und den Mikrofonzugriff erlauben. Mehr ist nicht nötig.

### Als App am Gerät, auch ohne Netz

1. Die Seite einmal mit Internetverbindung öffnen.
2. „Einrichtung und Diagnose“ aufklappen. Dort muss stehen: „Offline-Nutzung: bereit“.
3. Im Browser-Menü „Zum Startbildschirm hinzufügen“ oder „App installieren“ wählen.

Danach startet das RLC-Meter vom Startbildschirm, auch im Flugmodus. Mit Netz holt es sich von selbst die aktuelle Fassung. Abgleich, Einstellungen und Protokoll bleiben im Gerät gespeichert.

### Eigene Kopie am PC oder Notebook

Der Browser gibt das Mikrofon nur über HTTPS oder über `localhost` frei. Ein Doppelklick auf die HTML-Datei reicht deshalb nicht.

1. Dieses Repository als ZIP herunterladen und entpacken (oder `git clone`).
2. Im entpackten Ordner einen kleinen Webserver starten, z. B. mit Python:

   ```
   python3 -m http.server 8000
   ```

3. Im Browser öffnen: <http://localhost:8000/rlc-meter.html>

Für die Offline-Nutzung müssen diese Dateien im selben Ordner liegen: `rlc-meter.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`.

Ein Smartphone erreicht eine eigene Kopie nur über HTTPS, also über einen Webspace mit Zertifikat (Codeberg Pages oder ein eigener Server).

## Messprinzip

```
L (Spitze)  ── Rref ────┐
                        N ── C1 ── R1 ──┬── MIC (Schaft)
R (Ring 1)  ── Prüfling ┘               R2
                                        │
GND (Ring 2) ───────────────────────────┘
```

1. Derselbe Sinuston liegt abwechselnd nur auf L und nur auf R. Der jeweils stumme Ausgang bleibt niederohmig auf 0 V und bildet den Rückweg.
2. Am Knoten N entstehen nacheinander die Spannungen U1 (L aktiv) und U2 (R aktiv).
3. Das komplexe Verhältnis ergibt die Impedanz: `Z = Rref · U1 / U2`.

Mikrofonverstärkung, Eingangslast, Frequenzgang und Audio-Latenz sind in U1 und U2 gleich und kürzen sich heraus. Die Lage der beiden Abschnitte im aufgenommenen Signal sucht die App selbst.

## Messbrücke

| Bauteil | Wert | Aufgabe |
| --- | --- | --- |
| Rref | 105 Ω (2 × 210 Ω parallel), 0,1 % | Referenz |
| Rref-Erweiterung | 10 kΩ in Serie, mit Schalter überbrückbar | zweiter Bereich: 10,105 kΩ |
| C1 | 1 µF, ungepolt | hält die Mikrofon-Speisespannung vom Prüfling fern |
| R1 | 47 kΩ | Teiler zum Mikrofoneingang |
| R2 | 5,1 kΩ | Teiler, zugleich Last für die Headset-Erkennung |

Jeder Referenzwert deckt etwa Rref/100 bis Rref·100 ab. Die kleinste Bauform kommt ohne Schalter aus und hat nur die 105 Ω.

R2 sorgt dafür, dass das Gerät die Brücke als Headset mit Mikrofon erkennt. Ist sie erkannt, liegen über R2 etwa 1 bis 2 V Gleichspannung.

## Bedienung

1. Medienlautstärke hoch stellen. Dolby Atmos, Equalizer und Adapt Sound abschalten. Am Notebook Klangverbesserungen, Mikrofonverstärkung und Rauschunterdrückung des Audiotreibers abschalten.
2. „Start“ tippen und den Mikrofonzugriff erlauben.
3. Beim ersten Mal an einem Gerät: Spitzen offen lassen und unter „Einrichtung und Diagnose“ auf „Einrichtung prüfen“ tippen. Die App sucht den Pegel, prüft Linearität, Vollduplex und Bandbreite und sagt, was nicht passt.
4. Frequenz (100 Hz bis 10 kHz) und Referenz wie am Schalter wählen.
5. Abgleichen: „Automatischer Abgleich“ oder einzeln Spitzen offen → „Offen“, Spitzen verbunden → „Kurzschluss“, bekannter Widerstand → „Last“.
6. Prüfling fassen und ablesen: Hauptwert, Betrag, Phase, Rs oder Rp, Xs oder Xp, Q und D.

Der Abgleich bleibt im Browser gespeichert. Eine geänderte Lautstärke macht ihn nicht ungültig, ein anderes Kabel oder ein anderer Adapter schon.

Die Zeile „Streuung von Zyklus zu Zyklus“ unter „Einrichtung und Diagnose“ zeigt, wie viele Stellen der Anzeige ruhig stehen.

### Wenn ein Gerät nicht mitspielt

Viele Soundkarten bearbeiten das Signal für Telefonie: Rauschunterdrückung, Pegelautomatik, stumm geschaltete Ausgänge. Dagegen gibt es unter „Einrichtung und Diagnose“:

- „Burst“ statt „Dauerton“ und längere Messzyklen
- „Ruhekanal wach halten“: zwei leise Hilfstöne halten Ausgang und Eingang offen
- „Dauerton-Versuch“: zeigt, ob das Gerät einzelne Töne unterdrückt
- „Stummen Ausgang messen“: Innenwiderstand des stummen Ausgangs
- „Bericht kopieren“: alle Befunde als Text, für Rückmeldungen

### Protokoll

- „Messwert speichern“ legt den aktuellen Wert mit Bezeichnung ab.
- „Serie ×10“ nimmt zehn unabhängige Messungen auf und zeigt Mittelwert, Streuung und Abweichung vom Sollwert.
- „CSV exportieren“ schreibt alle Einträge in eine Datei (Semikolon, Dezimalkomma).

## Messbereiche

Welche Frequenz und welche Referenz zu welchem Bauteilwert passt:

![Günstigste Frequenz und günstigste Referenz je Bauteilwert](bilder/rlc_frequenzwahl.png)

Ablesen: Bauteilwert unten suchen, senkrecht nach oben gehen und die Zeile mit kräftigem Balken wählen. Kräftig heißt: Der Blind- bzw. Wirkwiderstand liegt zwischen einem Zehntel und dem Zehnfachen der Referenz. Blass heißt: noch brauchbar, bis Faktor 100. Die Balken folgen aus dieser Faustregel, sie sind keine gemessenen Genauigkeitsgrenzen.

## Grenzen

- Kein Schutz gegen Fremdspannung (siehe Warnung oben).
- Frequenzen: 100 Hz, 300 Hz, 1 kHz, 3 kHz, 10 kHz.
- Unter etwa 1 Ω bestimmen Kontakt- und Leitungswiderstände das Ergebnis.
- Kleine Kapazitäten: praktisch ab etwa 100 pF, darunter stört die Streukapazität.
- Android setzt die Lautstärke nach einiger Zeit von selbst zurück (Gehörschutz). Die Messung bleibt richtig, der Pegel sinkt.
- Ein langes Kabel koppelt kapazitiv auf die Mikrofonader. Der Abgleich gleicht das aus, es kostet aber Auflösung. Kurz halten.
- Genauigkeitsangaben fehlen noch.

## Stand der Erprobung

- Gute Messungen an Samsung S8 (Klinkenbuchse) sowie an Notebooks von Medion und HP (Headset-Buchse), jeweils mit Chrome. Bei Prüflingen nahe der Referenz steht die Anzeige sehr ruhig.
- USB-C-Headsets mit abgeschnittenem Mikrofon und Hörern als billiger Anschluss: bisher mit drei Headsets gescheitert.
- Die Diagnosefunktionen (Einrichtung prüfen, Burst, Hilfstöne, Dauerton-Versuch) und die Offline-Nutzung sind am Rechner simuliert bzw. im Desktop-Browser geprüft, an echten Geräten aber noch kaum erprobt.
- Die KiCad-Dateien sind erzeugt und auf ihre Verbindungen geprüft, aber noch nicht in KiCad nachbearbeitet.
- Der Prüfadapter für die automatische Validierung ist entworfen, nicht aufgebaut.

Rückmeldungen mit dem Text aus „Bericht kopieren“ sind willkommen.

## Dateien

| Datei | Inhalt |
| --- | --- |
| `rlc-meter.html` | die App, eine einzelne Datei ohne Abhängigkeiten |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Offline-Nutzung und Installation als App |
| `index.html` | Startseite des Projekts auf Codeberg Pages |
| `bilder/rlc-meter.jpg` | Produktbild für diese Seite |
| `bilder/rlc_frequenzwahl.png` | Übersicht der Messbereiche |
| `rlc_bruecke_105_10k.kicad_sch`, `…_schaltplan.pdf` | Schaltplan der Messbrücke |
| `rlc_bruecke_schnittplatine_12x3.kicad_pcb`, `…_schnittplan.pdf` | Schnittplatine 12 × 3 mm, mit dem Messer geschnitten |
| `rlc_bruecke_trapez_13x7x5.kicad_pcb`, `…_schnittplan.pdf` | Schnittplatine in Trapezform, ohne Schalter |
| `rlc_versuchsplatine_6x7.kicad_pcb`, `…_layout.pdf` | Aufbau auf Lochrasterplatine |
| `rlc_pruefadapter_revB.kicad_sch`, `rlc_pruefadapter_revB/` | Prüfadapter: Schaltplan und Firmware (ESP32) |

## Verwandte Arbeiten

- M. Klaper, H. Mathis: „2-Pound RLC Meter“, Elektor, Juni 2008. Soundkarte mit zwei Eingängen.
- Y. Ren: „Smartphone acoustic impedance sensing based on additive sum mixing technique“, M.S. Thesis, University of Illinois at Urbana-Champaign, 2015, <https://hdl.handle.net/2142/89151>. Gleiches passives Netzwerk, aber beide Ausgänge gleichzeitig mit zwei Frequenzen.
- H. Jiang, A. Sun, A. G. Venkatesh, D. A. Hall: „An Audio Jack-Based Electrochemical Impedance Spectroscopy Sensor for Point-of-Care Diagnostics“, IEEE Sensors Journal 17(3), 589–597, 2017, doi:10.1109/JSEN.2016.2634530. Verhältnis zu Referenzimpedanzen über einen Mikrofoneingang, mit aktiver Schaltung und Multiplexer.

- V. Yukhlin: Android-App „LCR Meter“ / „LCR Meter Pro“ (Paket `ru.yukhlin.lcrmeterdemo`, Version 1.4 vom 30. März 2018, inzwischen nicht mehr im Play Store). Selbst gebautes Messkabel mit derselben Grundschaltung: Referenz 1 kΩ am linken Kanal, Prüfling am rechten, gemeinsamer Knoten über 0,1 µF zum Mikrofoneingang, 5,6 kΩ vom Mikrofon nach Masse, dazu zwei Schutzdioden. Wie die App die beiden Kanäle ansteuert, ist nicht dokumentiert.

Die Schaltung ist also nicht neu. Hier werden Referenz und Prüfling durch den Wechsel des speisenden Stereokanals umgeschaltet; das Netzwerk bleibt rein passiv. Ob die App von Yukhlin ebenso vorgeht, ist offen. Neu an diesem Projekt ist die Ausführung als offene Browser-App ohne Installation samt den Diagnosefunktionen für die Eigenheiten der Audiowege.

## Entstehung

Schaltung, App und Unterlagen sind im Dialog mit einem KI-Assistenten (Claude) entstanden. Idee, Aufbau und Messungen an den Geräten stammen vom Verein.

## Lizenz

Noch festzulegen.
