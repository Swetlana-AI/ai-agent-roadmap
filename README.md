# AI Agent Roadmap

[**Open AI Agent Roadmap**](https://swetlana-ai.github.io/ai-agent-roadmap/) · [Swetlana AI](https://swetlanaai.com/) · [Swetlana’s Lab](https://swetlana-ai.github.io/)

An interactive, technology-agnostic decision tool for planning AI agents, AI workflows and conventional automation. Start from a use case and adjust eight architectural decisions. The recommendation engine is deterministic and runs locally in the browser.

## Explore, compare, build

- Eight use case presets: research, support, operations, documents, coding, personal assistance, computer use, creative production.
- Six architectural patterns, from deterministic automation to multi-agent coordination.
- Live architecture diagram, trade-offs, alternative paths and implementation route.
- Data, permissions, interface, build style, hosting and priority recommendations.
- Tailored implementation checklist, tools and official documentation links, cost drivers and safeguards.
- Markdown export, shareable configuration links, print/PDF and local checklist progress.

The tool is an educational design guide. Recommendations are qualitative, not benchmarks, and tool availability, compatibility, security policies and pricing should be verified before deployment.

## Run locally

Download and open `index.html`. No dependencies, build step, external fonts, API keys or backend required. Configuration and checklist progress are stored in the browser; share links contain the selected configuration only. No project data is uploaded by the planner.

## Maintain

Edit the structured `QUESTIONS`, `PRESETS`, `PATTERNS`, `DOCS` and recommendation/build functions in `index.html`. The app intentionally separates architecture from vendor examples. Official documentation references were reviewed in December 2026.

MIT License.

## Test

Run `node tests/roadmap.test.cjs` to check the recommendation engine, path alternatives, generated stack, diagrams and exports. The test uses only Node's built-in modules.
