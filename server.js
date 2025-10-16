const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development'
  });
});

// Main endpoint
app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Coolify Test App - Deployment Successful! 🎉</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
        }
        .container {
            text-align: center;
            padding: 2rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            backdrop-filter: blur(10px);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            max-width: 600px;
        }
        h1 {
            font-size: 2.5rem;
            margin-bottom: 1rem;
            animation: fadeInUp 1s ease-out;
        }
        .emoji {
            font-size: 3rem;
            margin-bottom: 1rem;
            animation: bounce 2s infinite;
        }
        p {
            font-size: 1.2rem;
            margin-bottom: 1.5rem;
            opacity: 0.9;
            animation: fadeInUp 1s ease-out 0.2s both;
        }
        .status {
            background: rgba(255, 255, 255, 0.2);
            padding: 1rem;
            border-radius: 10px;
            margin: 1rem 0;
            animation: fadeInUp 1s ease-out 0.4s both;
        }
        .badge {
            display: inline-block;
            background: #4ade80;
            color: #1e293b;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-weight: bold;
            margin: 0.5rem;
            animation: fadeInUp 1s ease-out 0.6s both;
        }
        .info {
            font-size: 0.9rem;
            opacity: 0.8;
            margin-top: 1rem;
            animation: fadeInUp 1s ease-out 0.8s both;
        }
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
                transform: translateY(0);
            }
            40% {
                transform: translateY(-20px);
            }
            60% {
                transform: translateY(-10px);
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="emoji">🚀</div>
        <h1>Deployment Successful!</h1>
        <p>Coolify CLI Test App is running successfully</p>
        <div class="status">
            <strong>Status:</strong> <span id="status">Loading...</span><br>
            <strong>Port:</strong> ${PORT}<br>
            <strong>Version:</strong> 1.0.0
        </div>
        <div class="badge">✅ Nixpacks Compatible</div>
        <div class="badge">🌐 Production Ready</div>
        <div class="badge">🚀 CLI Deployed</div>
        <p class="info">
            Deployed using Coolify CLI Tool<br>
            Server started at ${new Date().toLocaleString()}
        </p>
    </div>

    <script>
        // Update status in real-time
        fetch('/health')
            .then(response => response.json())
            .then(data => {
                document.getElementById('status').textContent = data.status;
                console.log('Health check passed:', data);
            })
            .catch(error => {
                document.getElementById('status').textContent = 'Connected';
                console.log('Health check failed but app is running:', error);
            });
    </script>
</body>
</html>
  `);
});

// API endpoints
app.get('/api/status', (req, res) => {
  res.json({
    message: 'Coolify Test App API',
    status: 'operational',
    timestamp: new Date().toISOString(),
    endpoints: [
      '/',
      '/health',
      '/api/status',
      '/api/deployment-info'
    ]
  });
});

app.get('/api/deployment-info', (req, res) => {
  res.json({
    deployment: {
      method: 'Coolify CLI',
      timestamp: new Date().toISOString(),
      platform: 'Nixpacks',
      runtime: 'Node.js',
      environment: process.env.NODE_ENV || 'development'
    },
    application: {
      name: 'coolify-test-app',
      version: '1.0.0',
      port: PORT,
      uptime: process.uptime()
    }
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message,
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested resource was not found',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Coolify Test App running on port ${PORT}`);
  console.log(`🌐 Server: http://0.0.0.0:${PORT}`);
  console.log(`📊 Health check: http://0.0.0.0:${PORT}/health`);
  console.log(`📋 API Status: http://0.0.0.0:${PORT}/api/status`);
});