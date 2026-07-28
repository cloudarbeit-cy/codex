---
type: Playbook
title: Kunden-Onboarding für KI-Wissensmanagement
description: Vorgehen für einen kompakten OKF-Pilot mit einem Kunden.
tags: [onboarding, pilot, workshop, wissensmanagement]
timestamp: 2026-07-12T22:47:00+03:00
status: demo
owner: Cloudarbeit
---

# Ziel

Innerhalb von zwei Wochen entsteht ein kleiner, überprüfbarer Wissensbestand für einen klar abgegrenzten Anwendungsfall.

# Geeignete Pilotfälle

- Vertriebs-FAQ
- Supportwissen
- Onboarding neuer Mitarbeitender
- Prozesshandbuch
- Schulungswissen
- KI-Richtlinie

# Ablauf

1. **Scope festlegen:** ein Bereich, zehn bis dreißig Kernfragen.
2. **Quellen sammeln:** Dokumente, Webseiten, Prozessbeschreibungen und Expertenwissen.
3. **Concepts erstellen:** pro Thema eine Markdown-Datei mit YAML-Frontmatter.
4. **Quellen prüfen:** Aussagen mit Citations absichern.
5. **Verknüpfen:** Beziehungen zwischen Konzepten über Markdown-Links herstellen.
6. **Agent testen:** typische Nutzerfragen beantworten lassen.
7. **Review durchführen:** Fachverantwortliche prüfen Richtigkeit und Aktualität.
8. **Ergebnis bewerten:** Zeitersparnis, Antwortqualität und Pflegeaufwand messen.

# Erfolgskriterien

- mindestens 80 Prozent der Pilotfragen korrekt beantwortet
- jede wesentliche Aussage besitzt eine Quelle oder ist als interne Regel markiert
- Verantwortliche und Aktualisierungsdatum sind sichtbar
- der Wissensbestand lässt sich unabhängig vom verwendeten LLM öffnen

# Beziehungen

- [KI-Wissensmanagement](../concepts/ki-wissensmanagement.md)
- [Open Knowledge Format](../concepts/open-knowledge-format.md)
- [KI-Richtlinie](../policies/ki-richtlinie.md)
