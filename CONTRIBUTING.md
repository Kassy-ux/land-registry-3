# Contributing to ArdhiLink

Thank you for your interest in contributing to ArdhiLink! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Process](#development-process)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Documentation](#documentation)
- [Community](#community)

---

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for all contributors, regardless of background or experience level.

### Expected Behavior

- Be respectful and considerate
- Welcome newcomers and help them get started
- Accept constructive criticism gracefully
- Focus on what is best for the project
- Show empathy towards other community members

### Unacceptable Behavior

- Harassment, discrimination, or offensive comments
- Personal attacks or trolling
- Publishing others' private information
- Spam or advertising unrelated content
- Any conduct that would be inappropriate in a professional setting

---

## Getting Started

### Prerequisites

Before contributing, ensure you have:

- Node.js 20.x or higher
- pnpm 9.x or higher
- Git
- Basic knowledge of TypeScript, React, and Solidity
- Understanding of blockchain concepts

### Setting Up Development Environment

1. **Fork the repository** on GitHub

2. **Clone your fork**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/land-registry-v2.git
   cd land-registry-v2
   ```

3. **Add upstream remote**:
   ```bash
   git remote add upstream https://github.com/Kassy-ux/land-registry-v2.git
   ```

4. **Install dependencies**:
   ```bash
   pnpm install
   ```

5. **Set up environment variables**:
   - Copy `.env.example` to `.env`
   - Configure database and blockchain settings

6. **Run database migrations**:
   ```bash
   cd apps/api
   npx prisma migrate deploy
   npx prisma db seed
   ```

7. **Start development servers**:
   ```bash
   pnpm dev
   ```

---

## Development Process

### Finding Issues

Look for issues labeled:
- `good first issue` - Great for newcomers
- `help wanted` - Community help needed
- `bug` - Bug reports
- `enhancement` - Feature requests

### Creating Issues

Before creating an issue, search existing issues to avoid duplicates.

**Bug Report Template**:
```markdown
### Description
Brief description of the bug

### Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. See error

### Expected Behavior
What should happen

### Actual Behavior
What actually happens

### Environment
- OS: [e.g., Windows 11]
- Node version: [e.g., 20.10.0]
- Browser: [e.g., Chrome 120]

### Screenshots
If applicable, add screenshots
```

**Feature Request Template**:
```markdown
### Feature Description
Clear description of the feature

### Problem It Solves
What problem does this solve?

### Proposed Solution
How should it work?

### Alternatives Considered
Other solutions you've considered

### Additional Context
Any other relevant information
```

### Branch Strategy

- `main` - Production-ready code
- `develop` - Development branch
- `feature/xyz` - New features
- `bugfix/xyz` - Bug fixes
- `hotfix/xyz` - Urgent production fixes

### Working on Issues

1. **Assign yourself** to the issue or comment your intent to work on it

2. **Create a branch**:
   ```bash
   git checkout -b feature/issue-123-add-new-feature
   ```

3. **Make your changes** following coding standards

4. **Commit your changes**:
   ```bash
   git add .
   git commit -m "feat: add new feature (closes #123)"
   ```

5. **Keep your branch updated**:
   ```bash
   git fetch upstream
   git rebase upstream/develop
   ```

6. **Push to your fork**:
   ```bash
   git push origin feature/issue-123-add-new-feature
   ```

---

## Pull Request Process

### Before Submitting

- [ ] Code follows project style guidelines
- [ ] All tests pass (`npm test`)
- [ ] New tests added for new features
- [ ] Documentation updated
- [ ] Commit messages follow conventions
- [ ] No merge conflicts with target branch

### Submitting Pull Request

1. **Create PR** on GitHub from your fork to `develop` branch

2. **Fill out PR template**:
   ```markdown
   ## Description
   Brief description of changes
   
   ## Related Issue
   Closes #123
   
   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update
   
   ## Testing
   How was this tested?
   
   ## Screenshots
   If applicable
   
   ## Checklist
   - [ ] Code follows style guidelines
   - [ ] Tests added/updated
   - [ ] Documentation updated
   - [ ] No breaking changes
   ```

3. **Wait for review** - Maintainers will review within 1-3 days

4. **Address feedback** - Make requested changes

5. **Merge** - Once approved, maintainers will merge

### PR Review Criteria

Reviewers will check:
- Code quality and readability
- Test coverage
- Documentation completeness
- Performance implications
- Security considerations
- Backward compatibility

---

## Coding Standards

### TypeScript Style

```typescript
// Use interfaces for data structures
interface User {
  id: number
  name: string
  email: string
}

// Use async/await, not callbacks
async function fetchUser(id: number): Promise<User> {
  const user = await prisma.user.findUnique({ where: { id } })
  return user
}

// Avoid 'any' type
function processData(data: unknown) {
  // Type guard
  if (typeof data === 'string') {
    // Now TypeScript knows data is string
  }
}
```

### React Components

```tsx
// Use function components with TypeScript
interface ButtonProps {
  label: string
  onClick: () => void
  disabled?: boolean
}

export function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className="px-4 py-2 bg-blue-500 text-white rounded"
    >
      {label}
    </button>
  )
}
```

### Naming Conventions

- **Variables/Functions**: `camelCase` (e.g., `getUserData`)
- **Components**: `PascalCase` (e.g., `UserProfile`)
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `MAX_RETRIES`)
- **Files**: `kebab-case` (e.g., `user-profile.tsx`)
- **Database Models**: `PascalCase` (e.g., `LandParcel`)

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): subject

body

footer
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples**:
```bash
feat(auth): add password reset functionality
fix(parcels): resolve date formatting issue
docs(api): update endpoint documentation
refactor(controllers): simplify error handling
test(transfers): add unit tests for transfer flow
```

---

## Testing

### Backend Tests

```typescript
// apps/api/src/__tests__/auth.test.ts
import request from 'supertest'
import app from '../index'

describe('Auth API', () => {
  it('should login with valid credentials', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@example.com',
        password: 'password123'
      })
    
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('token')
  })
})
```

Run tests:
```bash
cd apps/api
npm test
```

### Frontend Tests

```tsx
// apps/web/src/__tests__/Button.test.tsx
import { render, fireEvent } from '@testing-library/react'
import { Button } from '../components/Button'

describe('Button', () => {
  it('should call onClick when clicked', () => {
    const handleClick = jest.fn()
    const { getByText } = render(
      <Button label="Click me" onClick={handleClick} />
    )
    
    fireEvent.click(getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
```

### Contract Tests

```typescript
// contracts/test/LandRegistry.test.ts
import { expect } from 'chai'
import { ethers } from 'hardhat'

describe('LandRegistry', () => {
  it('should register new land', async () => {
    const [owner, user] = await ethers.getSigners()
    const LandRegistry = await ethers.getContractFactory('LandRegistry')
    const registry = await LandRegistry.deploy()
    
    await registry.registerLand('LR/001', user.address)
    const details = await registry.getLandDetails('LR/001')
    
    expect(details.exists).to.be.true
  })
})
```

---

## Documentation

### Code Comments

```typescript
/**
 * Transfers land ownership to a new owner
 * @param titleNumber - Unique land identifier
 * @param newOwner - Ethereum address of new owner
 * @returns Transaction hash
 * @throws {Error} If land doesn't exist or transfer fails
 */
async function transferLand(
  titleNumber: string,
  newOwner: string
): Promise<string> {
  // Implementation
}
```

### README Updates

When adding features, update:
- Main README.md
- Relevant docs in `/docs` folder
- API documentation
- Deployment guides

### API Documentation

Document new endpoints in `docs/API.md`:

```markdown
#### New Endpoint Name
```http
POST /api/new-endpoint
Authorization: Bearer <token>
```

**Body**:
```json
{
  "field": "value"
}
```

**Response**: `201 Created`
```json
{
  "id": 1,
  "field": "value"
}
```
```

---

## Community

### Communication Channels

- **GitHub Issues**: Bug reports and feature requests
- **Pull Requests**: Code contributions
- **Discussions**: General questions and ideas

### Getting Help

- Check existing documentation in `/docs`
- Search closed issues for similar problems
- Ask in GitHub Discussions
- Tag maintainers if urgent

### Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in commit history

---

## License

By contributing to ArdhiLink, you agree that your contributions will be licensed under the MIT License.

---

## Questions?

If you have questions about contributing, please:
1. Check the documentation
2. Search existing issues
3. Open a new discussion
4. Contact maintainers

Thank you for contributing to ArdhiLink!
