---
title: 'Reliable agents and multi-agent systems'
question: 'When LLM agents work together and use tools, where do they fail, and can a human overseeing them notice?'
summary: 'Information loss across agent handoffs, tool use through MCP, and the real protective value of human approval, studied in security operations.'
order: 1
maturity: established
projects: ['multi-agent-orchestration', 'agentic-sast']
---

### The problem
LLM agents are increasingly composed into systems that plan, delegate, call tools and act. Each component can behave sensibly while the composition reaches conclusions that nothing in it supports. These failures are invisible to single-model benchmarks.

### What I have investigated
Building the orchestration layer of a multi-agent platform for security operations, and a multi-agent system for triaging static-analysis findings, I have focused on what is lost at each handoff between agents, how tool results are reinterpreted, and what a human approver actually sees. I documented failures observed with real SOC access and presented them at DeepSec 2026.

### Methods
System design and implementation of agent orchestration; Model Context Protocol tool integration; case-level failure analysis; human-in-the-loop workflow design.

### What I have learned so far
In five failure cases presented at DeepSec 2026, none was primarily a wrong inference. Each time, the information needed for a correct answer existed but was lost at a handoff: execution state, a result total, a source identifier, a dispatch, a conversational reference. Human approval did not catch them, because approvers judge only what reaches the screen. Agent claims need receipts.

### Open questions
Can information loss across handoffs be measured directly? Which handoff formats preserve decision-relevant information? How should oversight interfaces surface what was *dropped*? Can these effects be reproduced in open benchmarks rather than confidential settings?
