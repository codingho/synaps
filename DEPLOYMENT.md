# SYNAPS Platform Deployment Guide

## Vercel Deployment

### Prerequisites
- Vercel account
- GitHub repository
- Environment variables configured

### Environment Variables

Before deploying, make sure to set up the following environment variables in your Vercel dashboard:

`ash
GEMINI_API_KEY=your_actual_gemini_api_key
NODE_ENV=production
`\n\n### Deployment Steps

1. **Connect Repository**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click 'New Project'
   - Import your GitHub repository

2. **Configure Environment Variables**
   - In project settings, go to 'Environment Variables'
   - Add the required variables listed above

3. **Deploy**
   - Vercel will automatically deploy on every push to main branch
   - Manual deployments can be triggered from the dashboard

### Build Configuration

- Framework: Next.js
- Build Command: \
pm run build\`n- Output Directory: \.next\`n- Install Command: \
pm install\`n
### API Routes

- \/api/generate-content\ - AI content generation endpoint
- Maximum function duration: 30 seconds

### Post-Deployment

1. Test all functionality
2. Verify AI integration works
3. Check responsive design on different devices
4. Monitor performance and errors

## Local Development

`ash
npm install
npm run dev
`\n\nOpen [http://localhost:3000](http://localhost:3000) to view the application.
