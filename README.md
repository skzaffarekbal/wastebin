# WasteBin

WasteBin is a free, web-based platform for storing and sharing text and code snippets. It provides a minimalist interface for developers to paste content, save it, and generate a unique URL for easy sharing. The app also supports syntax highlighting for a better reading experience.

![License](https://img.shields.io/badge/license-ISC-green)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-43853D)
![Express](https://img.shields.io/badge/Express.js-5.x-000000)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas%2FLocal-47A248)

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [How It Works](#how-it-works)
- [Screenshots](#screenshots)
- [License](#license)

## Overview

WasteBin is a lightweight pastebin-style application built with Node.js, Express, EJS, and MongoDB. It allows users to create, save, edit, duplicate, and share snippets quickly without any heavy setup.

## Features

- Create and save text or code snippets
- View snippets in a clean, readable format
- Generate a unique shareable URL for each saved snippet
- Edit or duplicate existing snippets
- Browse all saved documents from one place
- Automatic syntax highlighting for code content
- Minimal and developer-friendly UI

## Tech Stack

- Node.js
- Express.js
- EJS
- MongoDB + Mongoose
- dotenv
- HTML, CSS, and JavaScript
- Nodemon (development)

## Project Structure

```text
wastebin/
├── controllers/      # Request handlers
├── models/           # Mongoose models
├── public/           # Static files (CSS/JS)
├── routes/           # Application routes
├── views/            # EJS templates
├── images/           # Demo screenshots
├── server.js         # App entry point
└── package.json      # Project metadata and scripts
```

## Getting Started

### Prerequisites

- Node.js 18 or higher
- MongoDB installed locally or a MongoDB connection string

### Installation

1. Clone the repository
   ```bash
   git clone git@github.com:skzaffarekbal/wastebin.git
   cd wastebin
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root
   ```env
   HOST_NAME=127.0.0.1
   PORT=5000
   MONGO_URI=mongodb://localhost/wastebin
   ```

4. Start MongoDB locally (or make sure your MongoDB server is reachable)

5. Run the application
   ```bash
   npm start
   ```

6. Open your browser at
   ```text
   http://127.0.0.1:5000
   ```

## Environment Variables

| Variable | Description | Default |
| --- | --- | --- |
| `HOST_NAME` | Hostname used by the server | `127.0.0.1` |
| `PORT` | Port number for the app | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost/wastebin` |

## How It Works

1. Open the app in your browser.
2. Create a new snippet from the New option.
3. Save the snippet to generate a unique URL.
4. View, edit, duplicate, or delete the snippet from the interface.
5. Visit the document list page to browse all saved snippets.

## Screenshots

### Create a new snippet
![Add Text](images/WasteBin-add-text.png)

### View a saved snippet
![Saved Code](images/WasteBin-saved-code.png)

### Browse saved documents
![List View](images/WasteBin-list.png)

## License

This project is licensed under the ISC License.
