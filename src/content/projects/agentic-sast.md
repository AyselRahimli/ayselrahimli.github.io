---
title: 'Agentic Triage of Static-Analysis Findings'
short: 'Agentic code review for SAST triage'
summary: 'A multi-agent code-review system that examines static application security testing (SAST) findings and separates real vulnerabilities from false positives, so engineers spend their attention where it matters.'
period: '2026'
status: ongoing
order: 12
context: 'SOCAR Tech, Security Research & Engineering'
themes: ['agent-reliability']
methods: ['LLM agents', 'Code review', 'Static analysis']
confidential: 'Implementation details and internal performance figures belong to SOCAR Tech and are not published.'
---

Static analysers are deliberately cautious and flag many findings that turn out not to be exploitable. Reviewing them by hand is slow, and the volume trains people to ignore warnings, which is its own security risk.

I developed a multi-agent code-review system that triages SAST findings, separating issues that need an engineer's attention from false positives. The research interest is the same as in my [orchestration work](/projects/multi-agent-orchestration/): when an agent dismisses a finding, what evidence did it rely on, and could a human reviewer check that reasoning?
