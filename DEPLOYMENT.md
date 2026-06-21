# Deployment Guide

## Deploying CGPA Master to Production

This guide covers various deployment options for CGPA Master.

## Option 1: Vercel (Recommended)

### Prerequisites
- GitHub account
- Vercel account (free)
- Project pushed to GitHub

### Steps

1. **Go to Vercel**
   - Visit https://vercel.com
   - Sign in or create a free account

2. **Import Project**
   - Click "New Project"
   - Select "Import Git Repository"
   - Choose your GitHub repository

3. **Configure**
   - Framework: Next.js
   - Root Directory: ./
   - Build Command: npm run build
   - Output Directory: .next
   - Install Command: npm install

4. **Environment Variables**
   - Click "Environment Variables"
   - Add any required variables
   - Leave empty for now (not needed for this project)

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Your app is live at https://your-project.vercel.app

6. **Custom Domain** (Optional)
   - Go to Project Settings
   - Click "Domains"
   - Add your custom domain
   - Configure DNS records

### Automatic Deployments
- Every push to main branch triggers automatic deployment
- Preview deployments for pull requests
- Instant rollbacks available

---

## Option 2: Netlify

### Prerequisites
- GitHub account
- Netlify account (free)
- Project pushed to GitHub

### Steps

1. **Connect Repository**
   - Visit https://netlify.com
   - Click "New site from Git"
   - Select GitHub
   - Authorize and choose your repository

2. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: 18.x

3. **Deploy**
   - Click "Deploy site"
   - Netlify will build and deploy automatically

4. **Custom Domain**
   - Go to Site Settings
   - Click "Domain management"
   - Add custom domain

---

## Option 3: Docker Deployment

### Build Docker Image

```bash
# Create Dockerfile (already provided in project)
docker build -t cgpa-master:latest .

# Run container locally
docker run -p 3000:3000 cgpa-master:latest
```

### Deploy to Docker Hub

```bash
# Tag image
docker tag cgpa-master:latest yourusername/cgpa-master:latest

# Push to Docker Hub
docker push yourusername/cgpa-master:latest
```

### Deploy on Cloud Platforms

#### AWS ECS
```bash
# Create ECS task definition
# Push image to ECR
# Configure load balancer
# Deploy task
```

#### Google Cloud Run
```bash
# Build and push to Container Registry
gcloud builds submit --tag gcr.io/PROJECT_ID/cgpa-master

# Deploy to Cloud Run
gcloud run deploy cgpa-master --image gcr.io/PROJECT_ID/cgpa-master:latest --platform managed --region us-central1
```

#### Azure Container Instances
```bash
# Push to ACR
az acr build --registry yourregistry --image cgpa-master:latest .

# Deploy container
az container create --resource-group myResourceGroup --name cgpa-master --image yourregistry.azurecr.io/cgpa-master:latest --ports 3000 --environment-variables WEBSITE_PORT=3000
```

---

## Option 4: Traditional VPS/Server

### Prerequisites
- Ubuntu/Debian server
- SSH access
- Node.js 18+ installed
- PM2 (process manager)

### Steps

1. **Clone Repository**
   ```bash
   cd /var/www
   git clone <your-repo-url> cgpa-master
   cd cgpa-master
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Build Project**
   ```bash
   npm run build
   ```

4. **Setup PM2**
   ```bash
   npm install -g pm2
   pm2 start npm --name cgpa-master -- start
   pm2 startup
   pm2 save
   ```

5. **Setup Nginx**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

6. **Setup SSL (Let's Encrypt)**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

---

## Option 5: AWS Amplify

### Steps

1. **Connect Repository**
   - Go to AWS Amplify Console
   - Click "New App"
   - Select GitHub repository
   - Choose branch to deploy

2. **Build Settings**
   - Framework: Next.js
   - Build command: npm run build
   - Start command: npm start

3. **Deploy**
   - Click "Deploy"
   - Amplify handles everything

---

## Performance Optimization

### Image Optimization
- Use Next.js Image component
- Automatic format conversion
- Responsive images

### Code Splitting
- Automatic with Next.js
- Only loads necessary code

### Caching
- Browser caching enabled
- CDN caching in production
- Static asset caching

### Monitoring

#### Vercel Analytics
- Built-in Web Vitals
- Deployment monitoring
- Error tracking

#### Sentry (Optional)
```bash
npm install @sentry/nextjs
```

---

## Environment Variables

Create `.env.production` for production:

```env
NEXT_PUBLIC_APP_NAME=CGPA Master
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

---

## Database Backups (If Using Database)

Currently, CGPA Master stores data locally (browser storage). If you add backend features:

1. **Regular Backups**
   - Daily automated backups
   - Store in multiple locations

2. **Disaster Recovery**
   - Keep backup replicas
   - Test restore procedures

---

## Monitoring & Maintenance

### Health Checks
- Monitor uptime
- Track performance metrics
- Alert on failures

### Updates
- Keep dependencies updated
- Test updates before production
- Plan maintenance windows

### Security
- Keep Node.js updated
- Use HTTPS only
- Regular security audits

---

## Rollback Procedure

### Vercel
1. Go to Deployments
2. Find previous working deployment
3. Click "Redeploy"

### Netlify
1. Go to Deploys
2. Find previous deployment
3. Click "Publish deploy"

### Manual Server
```bash
# Rollback code
git revert <commit-hash>
git push

# Restart application
pm2 restart cgpa-master
```

---

## Cost Estimates

| Platform | Cost |
|----------|------|
| Vercel | Free tier / ~$20/month |
| Netlify | Free tier / ~$20/month |
| AWS Amplify | Free tier / ~$10-50/month |
| Google Cloud Run | Pay-as-you-go (~$0.40/1M requests) |
| VPS (DigitalOcean) | ~$6-40/month |

---

## Troubleshooting

### Build Fails
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### App Crashes
- Check logs
- Review recent changes
- Check Node.js version
- Verify environment variables

### Slow Performance
- Check database queries
- Optimize images
- Enable compression
- Review CDN configuration

---

## Support

For deployment issues:
- Check platform documentation
- Review application logs
- Verify configuration
- Contact support

---

**Deployment should take 5-10 minutes on any platform!**
