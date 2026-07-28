# Cloudarbeit OKF Customer Demo

Eine kleine, herstellerunabhängige Demo für **agentenlesbares Wissensmanagement** mit dem Open Knowledge Format (OKF).

Die Demo zeigt, wie Unternehmenswissen als normale Markdown-Dateien mit YAML-Frontmatter, Links, Quellen und Änderungsprotokoll abgelegt wird. Menschen können die Dateien direkt lesen; KI-Agenten können sie durchsuchen, verknüpfen und für Antworten oder Content verwenden.

## Was die Demo beweist

1. Wissen bleibt in offenen Dateien statt in einem einzelnen KI-Tool.
2. Jede Wissensseite ist verständlich, versionierbar und zitierbar.
3. Verschiedene KI-Systeme können dasselbe Knowledge Bundle verwenden.
4. Änderungen sind über Git nachvollziehbar.
5. Ein einfacher Validator erkennt fehlende Metadaten und defekte Links.

## Ordnerstruktur

```text
okf-customer-demo/
├── README.md
├── DEMO-GUIDE.md
├── DEMO-PROMPTS.md
├── AGENTS.md
├── validate_okf.py
└── knowledge-bundle/
    ├── index.md
    ├── log.md
    ├── concepts/
    │   ├── ki-wissensmanagement.md
    │   └── open-knowledge-format.md
    ├── playbooks/
    │   ├── kunden-onboarding.md
    │   └── neue-quelle-verarbeiten.md
    └── policies/
        └── ki-richtlinie.md
```

## Demo in drei Minuten verstehen

Öffne zuerst [`knowledge-bundle/index.md`](knowledge-bundle/index.md). Diese Datei ist die Landkarte für Menschen und Agenten. Von dort gelangst du zu den einzelnen Wissensseiten.

Jede Concept-Datei enthält beispielsweise:

```yaml
---
type: Concept
title: KI-Wissensmanagement
description: Strukturierter Aufbau und Pflege einer agentenlesbaren Wissensbasis.
tags: [wissensmanagement, ki, agenten]
timestamp: 2026-07-12T22:45:00+03:00
---
```

Danach folgen normaler Markdown-Text, Querverweise und ein Abschnitt `# Citations`.

## Lokale Prüfung

Voraussetzung: Python 3.10 oder neuer.

```bash
cd okf-customer-demo
python validate_okf.py
```

Der Validator prüft:

- YAML-Frontmatter bei Concept-Dateien
- das Pflichtfeld `type`
- vorhandene `index.md` und `log.md`
- interne Markdown-Links

## Prompts für ChatGPT, Codex oder Claude

### Wissensfrage beantworten

> Lies das Knowledge Bundle im Ordner `knowledge-bundle`. Beantworte die Frage: Wie sollte ein mittelständisches Unternehmen mit KI-Wissensmanagement starten? Nenne die verwendeten Concept-Dateien und trenne Fakten, Empfehlungen und offene Fragen.

### Neue Quelle einarbeiten

> Verarbeite die neue Quelle gemäß `knowledge-bundle/playbooks/neue-quelle-verarbeiten.md`. Aktualisiere bevorzugt bestehende Concepts, ergänze Citations und schlage einen Eintrag für `knowledge-bundle/log.md` vor. Verändere Fakten nicht ohne Beleg.

### Kundenorientierte Ausgabe

> Erstelle aus dem Knowledge Bundle eine einseitige Management-Zusammenfassung. Erkläre Nutzen, Risiken, Pilotvorgehen und messbare Erfolgskriterien für einen 30-Tage-Piloten.

## Geeignete Kundendemos

- internes Prozess- und Richtlinienwissen
- Produkt- und Vertriebswissen
- Kundenservice-FAQ
- Schulungs- und Onboardingwissen
- Projektwissen und Lessons Learned
- Datenkataloge und Kennzahlendefinitionen

## Positionierung

Die Demo ist kein weiterer Chatbot. Sie zeigt die darunterliegende **Wissensschicht**, auf die ChatGPT, Gemini, Claude, Copilot oder eigene Agenten zugreifen können.
