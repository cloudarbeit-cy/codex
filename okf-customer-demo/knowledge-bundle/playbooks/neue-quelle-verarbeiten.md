---
type: Playbook
title: Neue Quelle verarbeiten
description: Kontrollierter Ablauf, um neue Informationen in das Knowledge Bundle zu übernehmen.
tags: [quellen, qualität, aktualisierung, governance]
timestamp: 2026-07-12T23:05:00+03:00
status: active
owner: Cloudarbeit
---

# Ziel

Neue Quellen werden nachvollziehbar geprüft, bestehenden Wissensseiten zugeordnet und nur mit klarer Quellenbasis übernommen.

# Ablauf

1. **Quelle erfassen:** Titel, Herausgeber, Datum, URL oder Dateiname und Abrufdatum dokumentieren.
2. **Aussagen extrahieren:** Fakten, Interpretationen, Empfehlungen und offene Fragen voneinander trennen.
3. **Qualität bewerten:** Aktualität, Autorität, Primär- oder Sekundärquelle sowie mögliche Interessenkonflikte prüfen.
4. **Betroffene Concepts bestimmen:** Bestehende Seiten bevorzugt aktualisieren; neue Seiten nur bei dauerhafter Relevanz anlegen.
5. **Änderung vorschlagen:** Konkrete Textänderungen mit Begründung und Citation formulieren.
6. **Querverweise prüfen:** Relevante interne Links ergänzen und defekte Links vermeiden.
7. **Review durchführen:** Verantwortliche Person prüft fachliche Richtigkeit und Freigabestatus.
8. **Log aktualisieren:** Änderung mit Datum, betroffenen Dateien und Quelle in `log.md` dokumentieren.
9. **Offene Punkte markieren:** Unbestätigte Angaben nicht als gesicherte Fakten übernehmen.

# Ausgabe eines KI-Agenten

- Kurzfazit
- extrahierte Fakten
- Interpretationen und Empfehlungen
- betroffene Wissensseiten
- konkrete Änderungsvorschläge
- neue oder aktualisierte Citations
- offene Fragen und Widersprüche
- vorgeschlagener Log-Eintrag

# Beziehungen

- [KI-Wissensmanagement](../concepts/ki-wissensmanagement.md)
- [Open Knowledge Format](../concepts/open-knowledge-format.md)
- [KI-Richtlinie](../policies/ki-richtlinie.md)

# Citations

[1] [Open Knowledge Format Specification, Version 0.1 Draft](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md)
