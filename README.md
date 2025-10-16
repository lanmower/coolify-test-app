# Coolify Test App

A simple Node.js Express application designed to test Coolify CLI deployment capabilities.

## Features

- ✅ Nixpacks compatible (default for Coolify GitHub deployments)
- ✅ Health check endpoint (`/health`)
- ✅ REST API endpoints (`/api/status`, `/api/deployment-info`)
- ✅ Responsive web interface
- ✅ Real-time status monitoring
- ✅ CORS enabled
- ✅ Production ready

## Deployment

This application is designed to be deployed using:

1. **Coolify CLI Tool** - Complete automation from command line
2. **GitHub Integration** - Direct deployment from repository
3. **Nixpacks Build** - Automatic containerization

## Endpoints

- `GET /` - Main web interface
- `GET /health` - Health check for monitoring
- `GET /api/status` - API status information
- `GET /api/deployment-info` - Deployment details

## Environment Variables

- `NODE_ENV` - Environment (default: production)
- `PORT` - Application port (default: 3000)

## Quick Start

```bash
npm install
npm start
```

## Deployment via Coolify CLI

```bash
# Set your Coolify credentials
export U="your-coolify-email"
export P="your-coolify-password"

# Deploy using the CLI tool
node coolify-final-cli.js deploy
```

## Health Check

After deployment, verify the application is running:

```bash
curl https://your-domain.com/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2025-10-16T10:44:00.000Z",
  "uptime": 123.456,
  "version": "1.0.0",
  "environment": "production"
}
```