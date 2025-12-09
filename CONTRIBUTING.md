# Contributing to Physical AI & Humanoid Robotics Textbook

Thank you for your interest in contributing to this digital textbook! This document provides guidelines for contributing.

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md) before contributing.

## How to Contribute

### Reporting Issues

- Use GitHub Issues to report bugs or suggest enhancements
- Check existing issues before creating a new one
- Include detailed information about the problem or suggestion

### Submitting Changes

1. **Fork the repository** and create a feature branch
   ```bash
   git checkout -b feat/your-feature-name
   ```

2. **Make your changes** following our content and code guidelines

3. **Test locally**
   ```bash
   npm install
   npm start        # Check your changes in browser
   npm run build    # Ensure build succeeds
   ```

4. **Commit with Conventional Commits format**
   ```bash
   git commit -m "docs(chapter-1): add section on kinematics"
   ```

5. **Push and create a Pull Request**
   ```bash
   git push origin feat/your-feature-name
   ```

## Content Guidelines

### MDX Frontmatter

All MDX files must include this frontmatter:

```yaml
---
title: "Your Chapter Title"
id: "unique-chapter-id"
order: 1
author: "Your Name"
created_by_agent: false
src_prompt_id: "null"
date: "YYYY-MM-DD"
sidebar_position: 1
---
```

### Writing Style

- Use clear, concise language
- Include code examples where appropriate
- Add diagrams and images to explain complex concepts
- Use admonitions for tips, warnings, and notes

### Code Examples

- Use fenced code blocks with language identifiers
- Keep examples focused and minimal
- Test all code before submitting

```python
# Example: Simple ROS2 node
import rclpy

def main():
    rclpy.init()
    # Your code here
```

### Images

- Place images in `static/images/{module-name}/`
- Use SVG for diagrams, WebP/PNG for photos
- Keep images under 1MB
- Include alt text for accessibility

## Commit Message Format

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): short description

[optional body]

[optional footer]
```

**Types:**
- `feat` - New feature or content
- `fix` - Bug fix or correction
- `docs` - Documentation only
- `style` - Formatting, no code change
- `refactor` - Code restructuring
- `test` - Adding tests
- `chore` - Maintenance tasks
- `ci` - CI/CD changes

**Examples:**
```
docs(module-1): add ROS2 node lifecycle section
fix(sidebar): correct navigation order
feat(component): add interactive code playground
```

## Pull Request Process

1. Ensure all CI checks pass
2. Update documentation if needed
3. Request review from maintainers
4. Address review feedback
5. Squash commits if requested

## AI-Generated Content

If contributing AI-generated content:

1. Set `created_by_agent: true` in frontmatter
2. Include the prompt ID in `src_prompt_id`
3. Human review is required before merge
4. Verify technical accuracy

## Development Setup

```bash
# Clone and install
git clone https://github.com/yourusername/robotic-hackathon.git
cd robotic-hackathon
npm install

# Start development server
npm start

# Run linting
npm run lint

# Build for production
npm run build
```

## Questions?

- Open an issue for questions about contributing
- Tag your issue with `question` label

Thank you for helping make robotics education accessible!
