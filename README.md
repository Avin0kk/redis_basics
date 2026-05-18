# Redis Live Leaderboard

A basic Redis-powered backend project built using Node.js and Express.

This project demonstrates how Redis can be used for:
- real-time leaderboard systems
- score tracking
- view counters
- ranking users efficiently

## Features

- Update user scores
- Increment post view counts
- Fetch top leaderboard users
- Get rank of a specific user
- Delete a user from leaderboard
- Reset/delete the entire leaderboard

## Redis Commands Used

- `ZINCRBY` → Increment user score
- `ZSCORE` → Get user score
- `INCR` → Increment post views
- `ZREVRANGE` → Fetch top users
- `ZRANK / ZREVRANK` → Get user rank
- `ZREM` → Remove user from leaderboard
- `DEL` → Delete leaderboard

## Tech Stack

- Node.js
- Express.js
- Redis
- ioredis
- Postman