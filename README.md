# GitHub Profile Analyzer API

A RESTful API built with Node.js, Express.js, MySQL, and the GitHub Public API that analyzes GitHub user profiles and stores useful insights in a MySQL database.

## Features

- Fetch GitHub user profile data using a username
- Store profile insights in MySQL
- Retrieve all analyzed profiles
- Retrieve a specific analyzed profile
- Error handling for invalid usernames and database operations

## Tech Stack

- Node.js
- Express.js
- MySQL
- GitHub Public API
- Axios
- Dotenv

## API Endpoints

### Analyze and Store Profile

GET /analyze/:username

Example:

/analyze/octocat

### Get All Profiles

GET /profiles

### Get Single Profile

GET /profiles/:username

Example:

/profiles/octocat

## Environment Variables

Create a `.env` file:

PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=github_analyzer

## Installation

1. Clone the repository
2. Install dependencies

```bash
npm install
