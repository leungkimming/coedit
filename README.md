# Co-Edit - Real-Time Collaborative Text Editor

A simple, real-time collaborative text editing web application built with React and Socket.IO. Perfect for sharing text between devices, especially from iPhone (with native input methods) to Windows PC for easy copy/paste.

## Features

- ✨ **Real-time collaboration**: Multiple users can edit the same text simultaneously
- 🔄 **Live synchronization**: All connected browsers see changes instantly
- 📱 **Mobile-friendly**: Works great on iPhone with native input methods (emoji, voice-to-text, etc.)
- 💻 **Desktop ready**: Easy copy/paste on Windows PC
- 🗑️ **Clear button**: Reset all text with one click (synced across all clients)
- 🚀 **No database needed**: Text is stored in memory (resets when server restarts)
- ☁️ **Azure-ready**: Configured for deployment on Azure Web App free tier

## Use Case

1. **iPhone**: Enter text using iOS native input methods (keyboard, voice typing, emojis, etc.)
2. **Windows PC**: View the same text in real-time and copy/paste to other applications
3. Multiple devices can collaborate simultaneously

## Technology Stack

- **Frontend**: React 18
- **Backend**: Node.js with Express
- **Real-time Communication**: Socket.IO
- **Deployment**: Azure Web App Service

## Local Development

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone or download this repository
2. Install dependencies:
```bash
npm install
```

### Running Locally

#### Option 1: Development Mode (Separate Frontend & Backend)

1. In one terminal, start the backend server:
```bash
npm run dev
```

2. In another terminal, start the React development server:
```bash
npm run client
```

3. Open http://localhost:3001 in your browser

#### Option 2: Production Mode (Combined)

1. Build the React app:
```bash
npm run build
```

2. Start the server:
```bash
npm start
```

3. Open http://localhost:3000 in your browser

### Testing Collaboration

- Open the same URL in multiple browser tabs or on different devices on the same network
- Type in one window and watch it appear in real-time in others
- Click "Clear All Text" in any window to reset for all users

## Deployment to Azure Web App (Free Tier)

### Method 1: Manual Deployment via Azure Portal

1. **Create Azure Web App**:
   - Go to [Azure Portal](https://portal.azure.com)
   - Click "Create a resource" → "Web App"
   - Fill in the details:
     - **Subscription**: Your subscription
     - **Resource Group**: Create new or use existing
     - **Name**: Choose a unique name (e.g., `coedit-yourname`)
     - **Publish**: Code
     - **Runtime stack**: Node 18 LTS
     - **Operating System**: Windows or Linux
     - **Region**: Choose closest to your users
     - **Pricing Plan**: Free F1 (perfect for this app)
   - Click "Review + Create" → "Create"

2. **Build the React app locally**:
```bash
npm install
npm run build
```

3. **Deploy using VS Code**:
   - Install the "Azure App Service" extension in VS Code
   - Right-click on the `coedit` folder
   - Select "Deploy to Web App"
   - Choose your Azure subscription and the web app you created
   - Confirm deployment

4. **Configure App Settings** (if needed):
   - In Azure Portal, go to your Web App
   - Navigate to "Configuration" → "Application settings"
   - Ensure `WEBSITE_NODE_DEFAULT_VERSION` is set to `~18`
   - Add `SCM_DO_BUILD_DURING_DEPLOYMENT` = `true`

5. **Enable WebSocket**:
   - In Azure Portal, go to your Web App
   - Navigate to "Configuration" → "General settings"
   - Turn **ON** "Web sockets"
   - Click "Save"

6. **Access your app**:
   - Visit `https://your-app-name.azurewebsites.net`

### Method 2: Deploy using Azure CLI

1. **Install Azure CLI**: Download from [here](https://docs.microsoft.com/en-us/cli/azure/install-azure-cli)

2. **Login to Azure**:
```bash
az login
```

3. **Create Resource Group** (if you don't have one):
```bash
az group create --name coedit-rg --location eastus
```

4. **Create App Service Plan** (Free tier):
```bash
az appservice plan create --name coedit-plan --resource-group coedit-rg --sku F1 --is-linux
```

5. **Create Web App**:
```bash
az webapp create --name your-unique-app-name --resource-group coedit-rg --plan coedit-plan --runtime "NODE:18-lts"
```

6. **Enable WebSocket**:
```bash
az webapp config set --name your-unique-app-name --resource-group coedit-rg --web-sockets-enabled true
```

7. **Build and deploy**:
```bash
npm install
npm run build
az webapp up --name your-unique-app-name --resource-group coedit-rg
```

### Method 3: GitHub Actions (Continuous Deployment)

1. **Push code to GitHub repository**

2. **Get Publish Profile**:
   - In Azure Portal, go to your Web App
   - Click "Get publish profile" (download the file)
   - Copy the entire content of the downloaded file

3. **Add GitHub Secret**:
   - Go to your GitHub repository
   - Settings → Secrets and variables → Actions
   - Click "New repository secret"
   - Name: `AZUREAPPSERVICE_PUBLISHPROFILE`
   - Value: Paste the publish profile content
   - Click "Add secret"

4. **Update workflow file**:
   - Edit `.github/workflows/azure-deploy.yml`
   - Replace `your-app-name` with your actual Azure Web App name

5. **Push to main branch**:
   - The GitHub Action will automatically build and deploy your app

## Project Structure

```
coedit/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── App.js              # Main React component
│   ├── App.css             # Styling
│   └── index.js            # React entry point
├── .github/
│   └── workflows/
│       └── azure-deploy.yml # GitHub Actions workflow
├── server.js               # Express + Socket.IO server
├── package.json            # Dependencies and scripts
├── web.config              # Azure IIS configuration
└── README.md               # This file
```

## How It Works

1. **Server (server.js)**:
   - Express server serves the React build files
   - Socket.IO handles WebSocket connections
   - Maintains current text in memory
   - Broadcasts changes to all connected clients

2. **Client (App.js)**:
   - Connects to Socket.IO server on page load
   - Listens for text updates from other users
   - Sends local changes to the server
   - Updates UI based on connection status

3. **Real-time Flow**:
   - User A types → Client A sends to server → Server broadcasts to all other clients → All users see the update

## Configuration

### Port Configuration

The server uses the `PORT` environment variable (provided by Azure) or defaults to port 3000. No configuration needed.

### WebSocket Configuration

Socket.IO is configured to work both locally and on Azure. The client automatically connects to the same origin as the web page.

## Troubleshooting

### Issue: WebSocket connection fails on Azure
**Solution**: Make sure Web Sockets are enabled in Azure Portal (Configuration → General Settings → Web sockets → ON)

### Issue: App doesn't load after deployment
**Solution**: 
1. Check that `npm run build` was executed before deployment
2. Ensure the `build` folder exists and contains files
3. Check Azure logs in Portal → Monitoring → Log stream

### Issue: Changes not syncing between clients
**Solution**:
1. Check browser console for errors
2. Verify all clients show "Connected" status
3. Refresh the page to reconnect

### Issue: App works locally but not on Azure
**Solution**:
1. Ensure `web.config` is included in deployment
2. Check Node.js version matches (18 LTS recommended)
3. Review Azure Application Insights or logs for errors

## Free Tier Limitations

Azure Web App Free Tier (F1) includes:
- ✅ 1 GB storage
- ✅ 60 CPU minutes/day
- ✅ 165 MB RAM
- ✅ Custom domain support
- ⚠️ App sleeps after 20 minutes of inactivity
- ⚠️ Limited to 60 minutes of CPU time per day

**Note**: For production use with many users, consider upgrading to a paid tier.

## Security Notes

This is a basic implementation suitable for personal use. For production:
- Add rate limiting
- Implement user authentication
- Add input validation and sanitization
- Use HTTPS (automatically provided by Azure)
- Consider adding text history/undo features
- Implement message size limits

## License

MIT License - Feel free to use and modify as needed.

## Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review Azure Web App documentation
3. Check Socket.IO documentation for real-time features

---

**Happy Collaborating! 🎉**
