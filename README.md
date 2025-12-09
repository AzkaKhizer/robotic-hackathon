# Physical AI & Humanoid Robotics Digital Textbook

A comprehensive digital textbook for learning robotics with ROS2, simulation environments, and AI-powered control systems.

[![Build Status](https://github.com/yourusername/robotic-hackathon/actions/workflows/deploy.yml/badge.svg)](https://github.com/yourusername/robotic-hackathon/actions/workflows/deploy.yml)
[![License: CC BY-SA 4.0](https://img.shields.io/badge/License-CC%20BY--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-sa/4.0/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Overview

This textbook covers:
- **ROS2 Fundamentals** - Core robotics middleware concepts
- **Simulation** - Gazebo and Unity integration for robot testing
- **NVIDIA Isaac** - Hardware-accelerated robotics simulation
- **Vision-Language-Action Models** - AI-powered robot control

## Live Site

Visit the textbook at: **[https://yourusername.github.io/robotic-hackathon/](https://yourusername.github.io/robotic-hackathon/)**

## Getting Started

### Prerequisites

- Node.js 20.x LTS or higher
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/robotic-hackathon.git
cd robotic-hackathon

# Install dependencies
npm install
```

### Local Development

```bash
# Start development server
npm start
```

This starts a local development server at `http://localhost:3000`. Changes are reflected live without restarting the server.

### Build

```bash
# Build for production
npm run build
```

This generates static content in the `build/` directory.

### Serve Production Build

```bash
# Serve the built site locally
npm run serve
```

## Project Structure

```
robotic-hackathon/
├── docs/                    # MDX content (textbook chapters)
│   ├── getting-started/     # Introduction and setup
│   ├── module-1-ros2/       # ROS2 fundamentals
│   ├── module-2-simulation/ # Gazebo/Unity simulation
│   ├── module-3-isaac/      # NVIDIA Isaac
│   └── module-4-vla/        # Vision-Language-Action
├── src/
│   ├── components/          # Custom React components
│   ├── pages/               # Custom pages
│   └── css/                 # Custom styles
├── static/                  # Static assets (images, files)
├── i18n/                    # Internationalization (Urdu placeholder)
├── specs/                   # Project specifications
├── scripts/                 # Build and utility scripts
└── .github/workflows/       # CI/CD pipelines
```

## Content Provenance

All content includes provenance metadata in YAML frontmatter:

```yaml
---
title: "Chapter Title"
author: "Author Name"
created_by_agent: true | false
src_prompt_id: "PHR-xxx" | "null"
date: "YYYY-MM-DD"
---
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines.

## License

- **Content**: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- **Code**: [MIT License](LICENSE)

## Built With

- [Docusaurus 3](https://docusaurus.io/) - Documentation framework
- [React](https://reactjs.org/) - UI components
- [MDX](https://mdxjs.com/) - Markdown with JSX

---

Built with Docusaurus for the Physical AI & Humanoid Robotics Hackathon.
