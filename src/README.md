# He and She Saloon - Deployment Guide

## If you bought your own Domain & Hosting:

### Method A: Using your own Hosting (cPanel/FTP)
1. **Build the app**: You need the production files. (In a local environment, you'd run `npm run build`).
2. **Locate the 'dist' folder**: This folder contains the final website.
3. **Upload**: Use FTP or cPanel File Manager to upload the contents of `dist` to your server's `public_html` directory.
4. **Routing**: I have included a `.htaccess` file in the `public` folder. Ensure this is uploaded to your server so that pages like `/services` or `/about` work correctly.

### Method B: Connecting Domain to Vercel (Best Performance)
1. Deploy the code to Vercel (via GitHub).
2. Go to **Project Settings > Domains** in Vercel.
3. Enter your domain name.
4. Update the **DNS Records** at your domain registrar (where you bought the domain) using the values Vercel provides.

## Support
If you need help with specific DNS settings for your provider (GoDaddy, Namecheap, etc.), just let me know!