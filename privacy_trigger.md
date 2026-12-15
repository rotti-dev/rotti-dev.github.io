# Privacy Policy & Datenschutzerklärung

This page contains the Privacy Policy for the mobile application **ContextFlow** in English and German.

---

## 1. Privacy Policy (English)

**Last updated:** December 15, 2026

### 1.1 RESPONSIBLE CONTROLLER
The responsible entity for data processing in this application is:

Lars Mertens  
Wasserstraße 76  
40668 Meerbusch  
Germany  
Email: rotti.dev@gmail.com  

### 1.2 WHAT INFORMATION DO WE PROCESS?
**ContextFlow** is designed with privacy in mind and does **not** operate personal backend servers, require user accounts, or display advertisements.

- **Local Automation & Context Data (Stored Locally Only):**  
  To evaluate and execute your user-configured routines, the app processes context signals locally on your device, including:
  - **Location & Geofencing Data (`ACCESS_FINE_LOCATION`, `ACCESS_BACKGROUND_LOCATION`):** Used solely to detect when you enter or leave user-defined geofence zones (e.g., "Home" or "University") to trigger your automated routines, even when the app is closed or not in active use. Coordinates and zone names are stored exclusively in a local database on your device.
  - **Wi-Fi & Network State (`ACCESS_WIFI_STATE`, `ACCESS_NETWORK_STATE`):** Used locally to read the current Wi-Fi network name (SSID) and connection status when evaluating Wi-Fi conditions.
  - **Bluetooth State (`BLUETOOTH_CONNECT`):** Used locally to detect connections to paired Bluetooth devices. Device MAC addresses are stored only as truncated cryptographic SHA-256 hashes on your device.
  - **Battery & Charging State:** Used locally to evaluate battery level and charger connection conditions for your routines.
  - **Home Screen Widget Configurations:** Selected routines, icons, colors, and layout preferences for your home screen widgets are stored locally on your device.
  - **Installed Applications (`QUERY_ALL_PACKAGES` / Launcher Queries):** Used locally within the routine editor so you can select which app should be launched by a routine.
  - **Execution Logs:** Routine execution history is stored locally on your device and automatically purged after 30 days.
- **Weather Data Requests (Open-Meteo API):**  
  When weather synchronization is active, the app sends geographic coordinates (from your saved geofence zone or approximate device location) and your IP address to the external weather service **Open-Meteo** (`api.open-meteo.com`) solely to retrieve current local weather conditions. No personal identifiers, device IDs, or routine details are transmitted.
- **Crash Reports & Diagnostics:**  
  We receive basic, anonymized crash reports and diagnostics via standard Google Play Console features to improve app stability.

### 1.3 HOW DO WE PROCESS YOUR INFORMATION? (Legal Basis & Retention)
We process your information based on the General Data Protection Regulation (GDPR):

- **Consent (Art. 6 (1) (a) GDPR):** For sensitive system permissions such as background location access (`ACCESS_BACKGROUND_LOCATION`), Bluetooth access, and notifications, which you explicitly grant via Android system dialogs and can revoke at any time.
- **Contractual Necessity (Art. 6 (1) (b) GDPR):** To perform the core automation, alarm, widget, and weather-condition features configured by you within the app.
- **Legitimate Interests (Art. 6 (1) (f) GDPR):** To maintain the technical security, reliability, and stability of the application. We do not use automated profiling or tracking.

**Retention:** All routines, geofence zones, widget configurations, and settings remain stored locally on your device until you delete them or uninstall the app. Local execution logs are automatically deleted after 30 days.

### 1.4 DATA TRANSFERS & THIRD PARTIES
We do not sell, rent, or share your personal data with advertising networks or analytics brokers. Data is only processed by the following technical service providers:

- **Weather Data Provider:** Open-Meteo (Open-Meteo.com, Switzerland / EU infrastructure) — receives geographic coordinates and IP address to return weather forecasts.
- **App Distribution, Billing & Diagnostics:** Google Play Services / Google Play Console (Google Ireland Limited / Google LLC) — for app distribution, geofencing system APIs, and anonymized crash diagnostics. Optional in-app purchases (e.g., ContextFlow Pro / Supporter) are processed exclusively via **Google Play Billing**; we do not receive payment or credit card details, only your anonymized purchase entitlement status. Google may act as an independent data controller for certain platform activities and relies on Standard Contractual Clauses (SCCs) where data is transferred outside the EU/EEA.

### 1.5 DO WE COLLECT INFORMATION FROM MINORS?
We do not knowingly solicit data from or market to children under 13 years of age (or 16 years of age in the EU/EEA). If we learn that personal information from underage users has been submitted to us (e.g., via email), we will promptly delete such data.

### 1.6 YOUR PRIVACY RIGHTS
Under the GDPR, you have the right to access, rectify, restrict the processing of, or erase your personal data, as well as the right to data portability.

- **Revoking Permissions:** You can revoke location, Bluetooth, alarm, or notification permissions at any time in your Android Device Settings (`Settings > Apps > ContextFlow > Permissions`).
- **Supervisory Authority:** You also have the right to lodge a complaint with a competent data protection supervisory authority.

For any privacy requests, please contact us at **rotti.dev@gmail.com**.

### 1.7 DATA DELETION INSTRUCTIONS
Because ContextFlow stores all user data locally on your device without cloud accounts, you have full control and can delete all data at any time:

1. **Individual Routines, Zones & Widgets:** Delete specific routines or saved geofence zones directly inside the app (in the Routine Editor or Settings tab), or remove widgets from your home screen.
2. **All Local App Data:** Clear all stored routines, geofence zones, widget configurations, logs, and preferences via your Android Device Settings (`Settings > Apps > ContextFlow > Storage > Clear Data`) or by uninstalling the app.
3. **Email Correspondence:** If you have contacted us via email and wish for your communication history to be deleted, please send a request to **rotti.dev@gmail.com** and we will erase your emails within 30 days.

---

## 2. Datenschutzerklärung (Deutsch)

**Zuletzt aktualisiert:** 15. Dezember 2026

### 2.1 VERANTWORTLICHE STELLE
Verantwortlich für die Datenverarbeitung in dieser App ist:

Lars Mertens  
Wasserstraße 76  
40668 Meerbusch  
Deutschland  
E-Mail: rotti.dev@gmail.com  

### 2.2 WELCHE INFORMATIONEN VERARBEITEN WIR?
**ContextFlow** ist datenschutzfreundlich konzipiert, betreibt **keine eigenen Backend-Server**, erfordert kein Nutzerkonto und zeigt keine Werbung an.

- **Lokale Automations- & Kontextdaten (ausschließlich lokal gespeichert):**  
  Um Ihre selbst erstellten Routinen auszuwerten und auszuführen, verarbeitet die App folgende Kontextsignale lokal auf Ihrem Gerät:
  - **Standort- & Geofencing-Daten (`ACCESS_FINE_LOCATION`, `ACCESS_BACKGROUND_LOCATION`):** Werden ausschließlich verwendet, um das Betreten oder Verlassen von Ihnen definierter Geofence-Zonen (z. B. „Zuhause“ oder „Uni“) zu erkennen und Ihre Routinen auch bei geschlossener oder inaktiver App auszulösen. Koordinaten und Zonennamen werden ausschließlich in einer lokalen Datenbank auf Ihrem Gerät gespeichert.
  - **WLAN- & Netzwerkstatus (`ACCESS_WIFI_STATE`, `ACCESS_NETWORK_STATE`):** Wird lokal genutzt, um den aktuellen WLAN-Namen (SSID) und Verbindungsstatus für WLAN-Bedingungen zu prüfen.
  - **Bluetooth-Status (`BLUETOOTH_CONNECT`):** Wird lokal genutzt, um Verbindungen mit gekoppelten Bluetooth-Geräten zu erkennen. Geräte-MAC-Adressen werden ausschließlich als gekürzte kryptografische SHA-256-Hashes auf Ihrem Gerät gespeichert.
  - **Akku- & Ladestatus:** Wird lokal genutzt, um Akkustand und Ladezustand für Ihre Routinen-Bedingungen auszuwerten.
  - **Homescreen-Widget-Konfigurationen:** Ausgewählte Routinen, Icons, Farben und Layout-Einstellungen Ihrer Homescreen-Widgets werden ausschließlich lokal auf Ihrem Gerät gespeichert.
  - **Installierte Apps (Launcher-Abfrage):** Wird lokal im Routinen-Editor verwendet, damit Sie auswählen können, welche App durch eine Routine gestartet werden soll.
  - **Ausführungsprotokoll (Verlauf):** Der Verlauf ausgelöster Routinen wird lokal auf Ihrem Gerät gespeichert und nach 30 Tagen automatisch gelöscht.
- **Wetterdaten-Abfragen (Open-Meteo API):**  
  Bei aktiver Wetter-Synchronisation sendet die App geografische Koordinaten (aus Ihrer gespeicherten Geofence-Zone oder Ihrem ungefähren Gerätestandort) sowie Ihre IP-Adresse an den externen Wetterdienst **Open-Meteo** (`api.open-meteo.com`), um aktuelle Wetterdaten abzurufen. Es werden keine persönlichen Kennungen, Geräte-IDs oder Routinen-Inhalte übermittelt.
- **Absturzberichte & Diagnose:**  
  Wir erhalten über die Standard-Funktionen der Google Play Console anonymisierte Absturzberichte zur Verbesserung der App-Stabilität.

### 2.3 RECHTSGRUNDLAGEN & SPEICHERDAUER
Wir verarbeiten Ihre Daten auf Basis der Datenschutz-Grundverordnung (DSGVO):

- **Einwilligung (Art. 6 Abs. 1 lit. a DSGVO):** Für sensible Systemberechtigungen wie den Hintergrund-Standortzugriff (`ACCESS_BACKGROUND_LOCATION`), Bluetooth-Zugriff und Benachrichtigungen, die Sie ausdrücklich über Android-Systemdialoge erteilen und jederzeit widerrufen können.
- **Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO):** Zur Ausführung der von Ihnen in der App konfigurierten Automationen, Wecker, Widgets und Wetter-Bedingungen.
- **Berechtigte Interessen (Art. 6 Abs. 1 lit. f DSGVO):** Um die technische Sicherheit, Zuverlässigkeit und Stabilität der App zu gewährleisten. Wir nutzen kein Profiling oder Tracking.

**Speicherdauer:** Alle Routinen, Geofence-Zonen, Widget-Konfigurationen und Einstellungen bleiben lokal auf Ihrem Gerät gespeichert, bis Sie diese löschen oder die App deinstallieren. Lokale Verlaufsprotokolle werden automatisch nach 30 Tagen gelöscht.

### 2.4 DATENÜBERMITTLUNG & DRITTANBIETER
Wir verkaufen oder teilen Ihre personenbezogenen Daten nicht mit Werbenetzwerken oder Analyse-Dienstleistern. Eine Verarbeitung erfolgt ausschließlich durch folgende technische Dienste:

- **Wetterdaten-Anbieter:** Open-Meteo (Open-Meteo.com, Schweiz / EU-Infrastruktur) — erhält geografische Koordinaten und IP-Adresse zur Bereitstellung lokaler Wetterdaten.
- **App-Vertrieb, Abrechnung & Diagnose:** Google Play Services / Google Play Console (Google Ireland Limited / Google LLC) — für App-Bereitstellung, System-Geofencing-APIs und anonymisierte Absturzberichte. Optionale In-App-Käufe (z. B. ContextFlow Pro / Supporter) werden ausschließlich über **Google Play Billing** abgewickelt; wir erhalten keine Zahlungs- oder Kreditkartendaten, sondern lediglich Ihren anonymisierten Kaufstatus. Google kann bei bestimmten Plattform-Funktionen als eigenständiger Verantwortlicher agieren und stützt sich bei Übermittlungen außerhalb der EU/des EWR auf Standardvertragsklauseln (SCCs).

### 2.5 DATENSCHUTZ BEI MINDERJÄHRIGEN
Wir fordern nicht wissentlich Daten von Kindern unter 13 Jahren (bzw. 16 Jahren in der EU/Deutschland) an. Sollten wir erfahren, dass uns personenbezogene Daten von Minderjährigen übermittelt wurden (z. B. per E-Mail), werden wir diese umgehend löschen.

### 2.6 IHRE RECHTE
Sie haben nach der DSGVO das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung sowie auf Datenübertragbarkeit Ihrer personenbezogenen Daten.

- **Widerruf von Berechtigungen:** Sie können Standort-, Bluetooth-, Wecker- oder Benachrichtigungsberechtigungen jederzeit in Ihren Android-Geräteeinstellungen widerrufen (`Einstellungen > Apps > ContextFlow > Berechtigungen`).
- **Beschwerderecht:** Zudem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.

Bei Fragen zum Datenschutz wenden Sie sich bitte an **rotti.dev@gmail.com**.

### 2.7 ANLEITUNG ZUR DATENLÖSCHUNG
Da ContextFlow alle Nutzerdaten ausschließlich lokal auf Ihrem Gerät ohne Cloud-Konten speichert, haben Sie die volle Kontrolle und können Ihre Daten jederzeit vollständig löschen:

1. **Einzelne Routinen, Zonen & Widgets:** Löschen Sie einzelne Routinen oder gespeicherte Geofence-Zonen direkt in der App (im Routinen-Editor oder unter Einstellungen) oder entfernen Sie Widgets von Ihrem Startbildschirm.
2. **Alle lokalen App-Daten:** Löschen Sie alle gespeicherten Routinen, Geofence-Zonen, Widget-Konfigurationen, Verlaufsdaten und Einstellungen über Ihre Android-Geräteeinstellungen (`Einstellungen > Apps > ContextFlow > Speicher > Daten löschen`) oder durch Deinstallation der App.
3. **E-Mail-Korrespondenz:** Wenn Sie uns per E-Mail kontaktiert haben und möchten, dass dieser Kommunikationsverlauf gelöscht wird, senden Sie bitte eine formlose Löschanfrage an **rotti.dev@gmail.com**. Wir löschen Ihre E-Mails dann innerhalb von 30 Tagen.
