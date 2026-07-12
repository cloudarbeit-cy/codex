---
type: Standard
title: Open Knowledge Format
description: Offenes Markdown- und YAML-Format für menschen- und agentenlesbares Wissen.
resource: https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md
tags: [okf, markdown, yaml, open-source, agenten]
timestamp: 2026-07-12T22:46:00+03:00
status: draft-standard
---

# Überblick

Das Open Knowledge Format (OKF) beschreibt Wissensbestände als Verzeichnis aus Markdown-Dateien mit YAML-Frontmatter. Es soll von Menschen gelesen, von Agenten verarbeitet und über Git versioniert werden können.

# Kernelemente

- Concept Documents als Markdown-Dateien
- YAML-Frontmatter mit mindestens `type`
- `index.md` für progressive Offenlegung
- `log.md` für Änderungen
- Standard-Markdown-Links zwischen Konzepten
- `# Citations` für Quellen

# Abgrenzung

OKF ist kein fertiges Wissensmanagement-System und keine Datenbank. Es ist ein Austausch- und Strukturformat. Suche, Benutzeroberfläche, Freigaben und Automatisierung werden durch zusätzliche Werkzeuge umgesetzt.

# Beziehungen

- [KI-Wissensmanagement](./ki-wissensmanagement.md)
- [Kunden-Onboarding](../playbooks/kunden-onboarding.md)

# Citations

[1] [OKF Specification, Version 0.1 Draft](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md)
