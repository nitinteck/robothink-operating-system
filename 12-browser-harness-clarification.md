# Clarification — ChatGPT.com in the browser is the craft harness

*4 December 2026 · User clarification.*

> **User:** So now in this case, the harness is ChatGPT.com interface in broweser

Exactly. **The ChatGPT.com interface in the browser is the craft execution harness.** Antigravity is the coordinator's harness and provides the browser orchestration capability.

These are two separate execution environments.

```mermaid
flowchart TD
    subgraph A["COORDINATION AGENT"]
        B["Antigravity — Harness"]
        C["Gemini Neon — Model"]
        B --- C
        D["Responsibility: Start the correct ChatGPT session and provide its work reference"]
        C --- D
    end
    D --> E["Browser orchestration — Launch and submit the initial prompt"]
    E --> F
    subgraph G["CRAFT AGENT"]
        F["ChatGPT.com — Ordinary Chat — Harness"]
        H["Astra 6.2 High — Model configuration"]
        I["GitHub · ClickUp · Other tools"]
        J["Responsibility: Retrieve inputs, perform the craft and submit the result"]
        F --- H
        H --- I
        I --- J
    end
    J --> K["ClickUp — Common Workboard — Result submitted for review"]
```

The browser is the access mechanism. ChatGPT.com provides the actual working environment, including its model, context management and connected tools.

We are not using Neon to perform the craft. We are using Neon to initiate the specialist that performs the craft.

| Component | Classification |
|---|---|
| Gemini Neon | Coordinator model |
| Antigravity | Coordinator harness |
| Browser orchestration | Dispatch capability |
| ChatGPT.com ordinary Chat | Craft execution harness |
| Astra 6.2 High | Preferred craft model configuration |
| ClickUp | Common workboard, not a model or harness |

**Decision status:** Terminology clarified. The previous turn records the user's choice of Antigravity browser dispatch. This is a design decision, not a new live integration test. ChatGPT Work remains excluded. No model assignments have changed.

[Previous chapter](11-antigravity-browser-dispatch-decision.md) · [Reading guide](README.md)
