# GitHub Profile Analyzer API

A RESTful API built using Node.js, Express.js, MySQL, and the GitHub Public API. This application analyzes GitHub user profiles, stores useful profile insights in a MySQL database, and provides endpoints to retrieve stored profile information.

## Features

* Fetch GitHub profile data using a username
* Store analyzed profile data in MySQL
* Retrieve all analyzed profiles
* Retrieve a specific analyzed profile
* Error handling for invalid usernames and database operations

## Tech Stack

* Node.js
* Express.js
* MySQL
* Axios
* GitHub Public API
* Dotenv
* CORS

## API Endpoints

### Analyze and Store GitHub Profile

GET /analyze/:username

Example:

GET /analyze/octocat

### Get All Stored Profiles

GET /profiles

### Get Single Stored Profile

GET /profiles/:username

Example:

GET /profiles/octocat

## Installation

1. Clone the repository

git clone <repository-url>

cd github-profile-analyzer

2. Install dependencies

npm install

3. Create a .env file

PORT=5000

DB_HOST=localhost

DB_USER=root

DB_PASSWORD=your_password

DB_NAME=github_analyzer

4. Start the server

npm run dev

## Database Schema

Table: github_profiles

Fields:

* id
* username
* followers
* following
* public_repos

## Author

Yelati Akhil Sai
