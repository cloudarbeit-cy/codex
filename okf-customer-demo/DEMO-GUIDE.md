# Demo-Guide: OKF und agentenlesbares Unternehmenswissen

## Zielgruppe

Geschäftsführung, IT, Wissensmanagement, HR/Learning, Prozessmanagement und Fachabteilungen.

## Kernbotschaft

> Der eigentliche Wert liegt nicht im Chatbot, sondern in einer offenen, gepflegten und überprüfbaren Wissensbasis, die mehrere KI-Systeme verwenden können.

## 10-Minuten-Demo

### Minute 0–2: Das Problem

Zeige typische Ausgangslagen:

- Wissen liegt in SharePoint, PDFs, E-Mails, Wikis und Köpfen verteilt.
- KI-Antworten sind schwer nachvollziehbar.
- Beim Wechsel des Anbieters muss Wissen oft neu aufbereitet werden.
- Richtlinien und Produktinformationen veralten.

Frage an den Kunden:

> Wo verliert Ihr Unternehmen heute am meisten Zeit bei der Suche, Prüfung oder Wiederverwendung von Wissen?

### Minute 2–4: Das offene Knowledge Bundle

Öffne `knowledge-bundle/index.md`.

Erkläre:

- `index.md` ist die Landkarte.
- Jede Markdown-Datei repräsentiert ein Concept.
- YAML-Frontmatter liefert maschinenlesbare Metadaten.
- Markdown bleibt für Menschen direkt lesbar.
- Git dokumentiert jede Änderung.

Öffne anschließend `knowledge-bundle/concepts/ki-wissensmanagement.md` und zeige Metadaten, Querverweise und Citations.

### Minute 4–6: KI arbeitet auf derselben Wissensbasis

Nutze einen verbundenen KI-Assistenten oder Codex und frage:

> Erstelle aus diesem Bundle einen Vorschlag für einen 30-Tage-Piloten. Nenne die verwendeten Dateien und markiere Annahmen.

Danach frage:

> Welche Wissenslücken und Widersprüche erkennst du?

Der sichtbare Unterschied zu einem normalen Chatbot: Der Agent arbeitet nicht nur mit einem Prompt, sondern navigiert eine versionierte Wissensstruktur.

### Minute 6–8: Neue Information kontrolliert einarbeiten

Öffne `knowledge-bundle/playbooks/neue-quelle-verarbeiten.md`.

Zeige den Prozess:

1. Quelle erfassen.
2. Aussagen extrahieren.
3. Quelle bewerten.
4. bestehende Concepts aktualisieren.
5. Citations ergänzen.
6. Änderung protokollieren.
7. offene Fragen kennzeichnen.

Damit wird aus einfachem RAG ein gepflegter Wissensprozess.

### Minute 8–9: Qualität prüfen

Führe lokal aus:

```bash
python validate_okf.py
```

Erkläre, dass später weitere Prüfungen ergänzt werden können:

- veraltete Seiten
- unbelegte Aussagen
- doppelte Begriffe
- widersprüchliche Regeln
- fehlende Verantwortliche
- sensible Inhalte

### Minute 9–10: Angebot platzieren

> Wir starten nicht mit einer großen Wissensplattform. Wir wählen einen klar begrenzten Anwendungsfall, bringen 20 bis 50 zentrale Wissensobjekte in ein offenes Format und testen damit einen realen Agenten-Workflow.

## Empfohlener Kundenpilot

### Woche 1: Scope und Quellen

- Anwendungsfall auswählen
- Nutzerfragen sammeln
- 20–50 relevante Quellen bestimmen
- Verantwortliche und Freigabeprozess klären

### Woche 2: Knowledge Bundle

- Taxonomie und Ordnerstruktur anlegen
- Concepts erzeugen
- Metadaten und Citations ergänzen
- erste Qualitätsprüfung durchführen

### Woche 3: Agenten-Workflow

- ChatGPT, Gemini, Claude, Copilot oder eigenen Agenten anbinden
- zehn reale Aufgaben testen
- Antwortqualität und Quellenbezug messen

### Woche 4: Bewertung

- Zeitersparnis
- Treffer- und Antwortqualität
- Aktualisierungsaufwand
- Akzeptanz der Anwender
- Risiken und Skalierungsplan

## Drei Demo-Szenarien

### Szenario A: Kundenservice

Der Agent beantwortet Fragen zu Produkten, Rückgabe, Garantie und Eskalation. Er nennt die zugrunde liegenden Richtlinien.

### Szenario B: Onboarding

Neue Mitarbeitende fragen nach Prozessen, Rollen, Tools und Ansprechpartnern. Das Bundle verbindet Richtlinien, Playbooks und Lerninhalte.

### Szenario C: Vertriebswissen

Der Agent kombiniert Produktwissen, Zielgruppen, Einwände, Referenzen und Freigaberegeln zu vorbereiteten Kundengesprächen.

## Qualifizierungsfragen für Kundengespräche

1. Welcher Prozess erzeugt heute die meisten wiederkehrenden Wissensfragen?
2. Welche Antworten müssen zwingend belegbar oder freigegeben sein?
3. Wie häufig ändern sich die zugrunde liegenden Informationen?
4. Welche Systeme enthalten heute die relevanten Quellen?
5. Soll das Wissen nur intern oder auch gegenüber Kunden eingesetzt werden?
