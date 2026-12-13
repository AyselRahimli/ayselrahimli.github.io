---
title: 'Safe and Efficient Human–Robot Collaboration via Intention Estimation and Adaptive Impedance Control'
short: 'Safe human–robot collaboration'
summary: 'A robot that predicts where a person’s hand is going, softens when contact is likely and keeps a comfort distance that adapts to the person. In a 24-person study it cut peak contact force by 72% and needless safety stops by 64%.'
period: '2026'
status: accepted
order: 11
recognition: 'Nature × KAIST 2026, accepted poster'
role: 'Co-author (second author)'
collaborators: ['Olaf Yunus Laitinen Imanov, Metropolia University of Applied Sciences (first author)', 'Isgandar Jafarli, ADA University (presenting author)']
themes: ['human-centred']
methods: ['Impedance control', 'Intention estimation', 'Social path planning', 'User study']
cover:
  src: '../../assets/photos/kaist-2026-poster.jpg'
  alt: 'Poster: Safe and Efficient Human–Robot Collaboration via Intention Estimation and Adaptive Impedance Control, 2026 Nature Conference on Autonomous Robotics, KAIST.'
links:
  - { label: 'Publication entry', href: '/publications/#kaist-2026-hrc' }
---

**Question.** Shared workspaces usually stop the robot whenever a person comes close. Can a robot stay safe *and* keep working?

**Approach.** Vision-based hand tracking (11.2 ms latency, 1.5 mm accuracy) feeds an intention estimator. Its predicted trajectory drives two things at once on a 1 kHz loop:

- **Adaptive impedance control**: stiffness is retuned every millisecond between 50 N/m (contact likely) and 800 N/m (workspace clear).
- **Socially aware path planning**: the clearance radius scales from 0.45 m (slow, attentive person facing the robot) to 1.20 m (fast motion or attention elsewhere).

**Study.** 24 participants, 120 trials of a collaborative assembly task with a 7-DoF cobot, including unexpected physical contact, compared with a monitored-stop baseline.

| Outcome | Change vs. baseline |
|---|---:|
| Peak contact force (45.2 N → 12.5 N) | −72.4% |
| Unnecessary protective stops | −64.0% |
| Total task time | −28.5% |
| Perceived safety | +34.2% |
| Natural interaction quality | +26.8% |

Contact forces stayed within ISO/TS 15066:2016 limits for transient contact.

![The accepted poster.](../../assets/photos/kaist-2026-poster.jpg)

Accepted at the 2026 Nature Conference on Autonomous Robotics (Nature × KAIST, Daejeon, 13–15 October 2026). Presenting author: Isgandar Jafarli.
