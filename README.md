# Social App API

Node.js + TypeScript + Express 5 + MongoDB (Mongoose), with Redis for sessions/OTP.
Each feature is split into controller / service / repository / dto / errors.

## Features
- **Auth:** register + OTP email verification, login, Google login, refresh, logout, forgot/reset password
- **Users:** profile, profile picture, privacy, follow / unfollow / follow requests, search, suggestions
- **Posts:** CRUD + feed (`GET /posts` returns your posts and the posts of people you follow, 10 per page)
- **Comments:** CRUD under `/posts/:postId/comments` and `/comments/:id`
- **Notifications:** follow, follow request, request accepted, comment (list, unread count, mark read, delete)

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill it in
3. Start MongoDB and Redis
4. `npm run dev`

## Environment
| Variable | Needed for |
|---|---|
| `MONGO_URI`, `REDIS_URL`, `ACCESS_SECRET`, `REFRESH_SECRET` | everything |
| `MAIL_USER`, `MAIL_PASS` | sending OTP emails (Gmail App Password) |
| `GOOGLE_CLIENT_ID` | Google login only |
| `AWS_REGION`, `AWS_ACCESS_KEY`, `AWS_SECRET_KEY`, `AWS_BUCKET` | profile picture upload only |

> `POST /users/me/picture` and `DELETE /users/me/picture` need real S3 credentials.
> Without them these two endpoints return 500. Everything else works without AWS.

## Postman
Import `Social App API (Notifications).postman_collection.json` and run the folders in order.
- Fill `userId` (a user to follow) and `requestId` (a user who sent you a follow request) if they are empty.
  `Suggestions` fills `userId` automatically when another user exists.
- The OTP codes in the bodies (`123456`) must be replaced with the code from the email.
- `Final Steps` runs last on purpose: changing/resetting the password and logging out invalidate the current tokens.
