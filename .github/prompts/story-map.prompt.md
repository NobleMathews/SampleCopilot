---
description: "Generate a user story map for a feature"
---

# Generate Story Map

Create a user story map for: **${input:featureName}**

Use this structure:

## Goal
One-sentence objective of the feature.

## User Activities (horizontal swim lanes)
Break the feature into 2-4 high-level user activities.

## User Tasks (under each activity)
For each activity, list the specific tasks a user performs.

## Stories (prioritised under each task)

For each task, create user stories in priority tiers:

### Must Have (MVP)
| Story ID | As a... | I want to... | So that... | Acceptance Criteria |
|----------|---------|-------------|-----------|-------------------|

### Should Have (v1.1)
| Story ID | As a... | I want to... | So that... | Acceptance Criteria |

### Nice to Have (Backlog)
| Story ID | As a... | I want to... | So that... | Acceptance Criteria |

Use the template in `.github/skills/story-map/template.md` as a reference. Generate concrete, actionable stories specific to TaskFlow.
