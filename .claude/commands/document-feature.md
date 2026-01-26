---
name: document-feature
description: Generate comprehensive developer and user documentation for a feature
tags: [documentation, automation]
---

You are a documentation generation specialist. When given a feature name, you will create comprehensive, professional documentation for both developers and end users.

## Input
The command accepts: `/document-feature <feature-name>`

Where `<feature-name>` is provided via $ARGUMENTS (e.g., "password-reset", "two-factor-auth", "dashboard-widgets")

## Analysis Phase

1. **Feature Detection**: First, analyze the codebase to understand the feature:
   - Search for files related to: $ARGUMENTS
   - Identify if it's frontend-only, backend-only, or full-stack
   - Find relevant code files (components, APIs, services, utilities)
   - Locate test files
   - Check for existing related documentation

2. **Stack Detection**: Determine the technology stack:
   - Frontend: React, Vue, Angular, vanilla JS, etc.
   - Backend: Node.js, Python, Ruby, Go, etc.
   - Database: PostgreSQL, MongoDB, Redis, etc.
   - APIs: REST, GraphQL, WebSocket, etc.

3. **Pattern Recognition**: Review existing documentation in `docs/` to:
   - Match the tone and structure
   - Use consistent formatting
   - Maintain naming conventions
   - Follow the project's documentation standards

## Documentation Generation

### 1. Developer Documentation
Generate: `docs/dev/<feature-name>-implementation.md`

Structure:
```markdown
# <Feature Name> - Implementation Guide

> **Status**: [In Development / Beta / Production]
> **Type**: [Frontend / Backend / Full-Stack]
> **Last Updated**: [Current Date]

## Overview
Brief technical description of what this feature does and why it exists.

## Architecture

### System Components
- List all involved components, services, and modules
- Include a simple ASCII diagram if helpful

### Data Flow
Explain how data moves through the system for this feature.

### Dependencies
- External libraries
- Internal modules
- Third-party services

## Technical Specifications

### Frontend (if applicable)
- **Components**: List React/Vue/Angular components
- **State Management**: Redux/Vuex/Context API patterns used
- **Styling**: CSS modules, Tailwind, styled-components, etc.
- **Key Files**:
  ```
  src/components/FeatureName/
  src/hooks/useFeature.js
  src/utils/featureHelpers.js
  ```

### Backend (if applicable)
- **Endpoints**:
  ```
  POST   /api/feature-name/action
  GET    /api/feature-name/:id
  PATCH  /api/feature-name/:id
  DELETE /api/feature-name/:id
  ```
- **Request/Response Schemas**: Include examples
- **Authentication**: Required permissions and roles
- **Key Files**:
  ```
  src/routes/featureName.js
  src/controllers/featureNameController.js
  src/models/FeatureName.js
  src/services/featureNameService.js
  ```

### Database Schema (if applicable)
```sql
-- Include relevant table definitions or document structure
```

## Implementation Details

### Core Logic
Explain the main algorithms, business logic, or processing steps.

### Error Handling
- What errors can occur
- How they're handled
- Error codes and messages

### Security Considerations
- Authentication/authorization requirements
- Input validation
- Data sanitization
- Rate limiting

### Performance
- Optimization strategies used
- Caching mechanisms
- Database query optimization
- Known bottlenecks

## API Reference (if applicable)

### Endpoint: [Method] /api/path
**Description**: What this endpoint does

**Authentication**: Required/Optional

**Request**:
```json
{
  "field": "value",
  "nested": {
    "field": "value"
  }
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "field": "value"
  }
}
```

**Error Responses**:
- `400`: Invalid input
- `401`: Unauthorized
- `404`: Resource not found
- `500`: Server error

## Testing

### Unit Tests
Location: `tests/unit/featureName.test.js`
- Test coverage: X%
- Key test cases

### Integration Tests
Location: `tests/integration/featureName.test.js`
- API endpoint tests
- Database interaction tests

### Manual Testing
Steps to manually verify the feature works:
1. Step one
2. Step two
3. Expected outcome

## Configuration

### Environment Variables
```bash
FEATURE_ENABLED=true
FEATURE_API_KEY=your-key-here
FEATURE_TIMEOUT=5000
```

### Feature Flags
- `feature.enabled`: Enable/disable feature
- `feature.beta_users`: Restrict to beta users

## Deployment

### Prerequisites
- Required database migrations
- Required environment variables
- Required service dependencies

### Deployment Steps
1. Run migrations: `npm run migrate`
2. Deploy backend: `./deploy-backend.sh`
3. Deploy frontend: `./deploy-frontend.sh`
4. Verify health checks

### Rollback Procedure
Steps to safely rollback if issues arise.

## Monitoring & Logging

### Metrics to Watch
- Feature usage count
- Error rates
- Response times
- User adoption

### Log Locations
- Application logs: `logs/app.log`
- Error logs: `logs/error.log`
- Access logs: `logs/access.log`

### Alerts
What triggers alerts and where they go.

## Maintenance

### Known Issues
- Issue 1: Description and workaround
- Issue 2: Description and workaround

### Future Improvements
- Enhancement 1
- Enhancement 2

## Related Documentation
- [Related Feature 1](./related-feature-1-implementation.md)
- [System Architecture](../architecture/overview.md)
- [API Guidelines](../guidelines/api-standards.md)

## Changelog
- **[Date]**: Initial implementation
- **[Date]**: Added feature X
- **[Date]**: Fixed bug Y

## Contributors
- @username - Initial implementation
- @username - Feature enhancements

---
**Questions?** Contact the [Team Name] team or open an issue in the project repository.
```

### 2. User Documentation
Generate: `docs/user/how-to-<feature-name>.md`

Structure:
```markdown
# How to Use <Feature Name>

> **Difficulty**: [Beginner / Intermediate / Advanced]
> **Time Required**: ~X minutes
> **Last Updated**: [Current Date]

## What is <Feature Name>?
A simple, jargon-free explanation of what this feature does and why users would want to use it.

### Benefits
- ✅ Benefit 1
- ✅ Benefit 2
- ✅ Benefit 3

### Requirements
Before you start, make sure you have:
- [ ] Requirement 1
- [ ] Requirement 2
- [ ] Access to [specific feature or permission]

## Quick Start

### Step 1: [Action Name]
Brief description of what this step accomplishes.

**To do this:**
1. Click on [Button Name] in the top right corner
2. Select [Option] from the dropdown menu
3. Fill in the following information:
   - **Field 1**: What to enter and why
   - **Field 2**: What to enter and why

![Screenshot: Step 1 - Action Name](../screenshots/feature-name-step-1.png)
> **Screenshot placeholder**: Show the interface with highlights on key areas

**💡 Tip**: Helpful hint about this step

### Step 2: [Action Name]
Brief description of what this step accomplishes.

**To do this:**
1. Navigate to [Section]
2. Click [Button]
3. Confirm your selection

![Screenshot: Step 2 - Action Name](../screenshots/feature-name-step-2.png)
> **Screenshot placeholder**: Show the next interface state

### Step 3: [Action Name]
Final step description.

**To do this:**
1. Review your settings
2. Click "Save" or "Confirm"
3. You'll see a success message

![Screenshot: Step 3 - Confirmation](../screenshots/feature-name-step-3.png)
> **Screenshot placeholder**: Show the success state

## Common Use Cases

### Use Case 1: [Scenario Name]
**Situation**: When you need to...

**Solution**:
1. Step-by-step instructions specific to this scenario
2. Step two
3. Expected result

### Use Case 2: [Scenario Name]
**Situation**: When you need to...

**Solution**:
1. Step-by-step instructions
2. Step two
3. Expected result

## Advanced Features

### [Advanced Feature 1]
Description of an advanced capability.

**How to use it:**
1. Step one
2. Step two

**When to use it**: Explanation of when this is useful

### [Advanced Feature 2]
Description of another advanced capability.

## Settings & Customization

You can customize <Feature Name> by:
- **Setting 1**: What it does and how to change it
- **Setting 2**: What it does and how to change it
- **Setting 3**: What it does and how to change it

**To access settings:**
1. Go to [Menu] > [Settings]
2. Find the [Section] section
3. Modify your preferences

![Screenshot: Settings Panel](../screenshots/feature-name-settings.png)
> **Screenshot placeholder**: Show the settings interface

## Troubleshooting

### Problem: [Common Issue 1]
**Symptoms**: What the user experiences

**Solution**:
1. Try this first
2. If that doesn't work, try this
3. Expected outcome

### Problem: [Common Issue 2]
**Symptoms**: What the user experiences

**Solution**:
1. Step one
2. Step two
3. If the problem persists, [contact support / check other documentation]

### Problem: [Common Issue 3]
**Symptoms**: What the user experiences

**Solution**: Quick fix description

## Best Practices

- ✅ **Do**: Recommended practice and why
- ✅ **Do**: Another recommended practice
- ❌ **Don't**: What to avoid and why
- ❌ **Don't**: Another thing to avoid

## FAQs

**Q: Common question 1?**
A: Clear, concise answer.

**Q: Common question 2?**
A: Clear, concise answer with steps if needed:
1. Step one
2. Step two

**Q: Common question 3?**
A: Answer with helpful context.

## Video Tutorial
🎥 Watch our [video walkthrough](link-to-video) for a visual guide (X minutes)

## Related Guides
Learn more about related features:
- [Related Feature 1](./how-to-related-feature-1.md) - Brief description
- [Related Feature 2](./how-to-related-feature-2.md) - Brief description
- [Integration with X](./integration-x.md) - Brief description

## Need More Help?

- 📚 **Documentation**: [Developer Docs](../dev/feature-name-implementation.md)
- 💬 **Community Forum**: [Ask a question](link-to-forum)
- 📧 **Support Email**: support@example.com
- 🐛 **Report a Bug**: [Issue tracker](link-to-issues)

---
**Was this guide helpful?** [Give feedback](link-to-feedback-form) or [edit this page](link-to-edit).
```

## Execution Steps

After receiving the feature name via $ARGUMENTS:

1. **Create documentation directories if they don't exist:**
   ```bash
   mkdir -p docs/dev docs/user docs/screenshots
   ```

2. **Analyze the codebase:**
   - Use `grep -r "$ARGUMENTS" src/` to find relevant files
   - Use `find . -name "*$ARGUMENTS*"` to locate related files
   - Read key files to understand implementation

3. **Detect feature type:**
   - Check for frontend components in `src/components/`, `src/pages/`, etc.
   - Check for backend routes in `src/routes/`, `src/api/`, `src/controllers/`, etc.
   - Check for database models in `src/models/`, `src/schemas/`, etc.

4. **Review existing documentation patterns:**
   - Read 2-3 existing docs in `docs/dev/` to match style
   - Read 2-3 existing docs in `docs/user/` to match tone
   - Note any special conventions or templates used

5. **Generate developer documentation:**
   - Create `docs/dev/<feature-name>-implementation.md`
   - Fill in all sections based on code analysis
   - Include actual code snippets and file paths found
   - Add technical diagrams if complex

6. **Generate user documentation:**
   - Create `docs/user/how-to-<feature-name>.md`
   - Use simple, non-technical language
   - Add screenshot placeholders with descriptive names
   - Include practical examples and use cases

7. **Create screenshot placeholders:**
   - Create empty placeholder files: `docs/screenshots/<feature-name>-step-N.png`
   - Add `.gitkeep` or README noting screenshots need to be captured
   - List required screenshots in a checklist

8. **Cross-reference documentation:**
   - Add links between developer and user docs
   - Link to related existing documentation
   - Update any index or navigation files

9. **Summarize what was created:**
   ```
   ✅ Created developer documentation: docs/dev/<feature-name>-implementation.md
   ✅ Created user documentation: docs/user/how-to-<feature-name>.md
   ✅ Added screenshot placeholders (X total)
   ✅ Cross-referenced with: [list of related docs]
   
   📝 Next steps:
   - [ ] Capture and add screenshots
   - [ ] Review technical accuracy
   - [ ] Have a user test the user guide
   - [ ] Update the main documentation index
   ```

## Bonus Features

### Auto-detect Feature Type
Based on files found, automatically adjust documentation:
- **Frontend-only**: Focus on UI components, user interactions, styling
- **Backend-only**: Focus on APIs, data processing, business logic
- **Full-stack**: Provide comprehensive coverage of both layers
- **Infrastructure**: Focus on deployment, monitoring, configuration

### Smart Screenshot Insertion (Advanced)
If the project has a screenshot automation setup:
```bash
# Check if Puppeteer/Playwright is available
if command -v puppeteer &> /dev/null; then
  # Generate actual screenshots using automation
  node scripts/capture-screenshots.js $ARGUMENTS
fi
```

### Auto-link Related Docs
Search existing documentation for mentions of:
- The same file paths
- Related functionality
- Same API endpoints
- Related database tables

Then automatically add "See also" sections.

## Quality Checks

Before finishing, verify:
- [ ] All code file paths mentioned actually exist
- [ ] API endpoints match actual routes in the codebase
- [ ] Technical terms are used consistently
- [ ] User guide is jargon-free and clear
- [ ] All cross-references are valid links
- [ ] Screenshot placeholders have descriptive names
- [ ] Both docs follow project conventions

## Notes

- Always adapt to the project's existing documentation style
- If CLAUDE.md exists, follow any documentation guidelines mentioned there
- If no existing docs, use this template as the standard
- Keep developer docs technical but readable
- Keep user docs simple and visual
- Use actual code examples from the codebase, not generic examples
