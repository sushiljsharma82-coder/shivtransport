# Shiv Transport & Consignment Website

A professional, responsive static website for Shiv Transport & Consignment logistics company.

**Website URL:** https://shivtransport.com

---

## Table of Contents

1. [Quick Start](#quick-start)
2. [How to Change Text](#how-to-change-text)
3. [How to Change Images](#how-to-change-images)
4. [How to Test Locally](#how-to-test-locally)
5. [How to Deploy on Oracle VM](#how-to-deploy-on-oracle-vm)
6. [File Structure](#file-structure)
7. [Troubleshooting](#troubleshooting)

---

## Quick Start

1. Open `content.json` to edit all website text
2. Add images to the `Photos` folder
3. Update `gallery.json` with your image file names
4. Test locally, then deploy to your server

---

## How to Change Text

### Step 1: Open content.json

All website text is stored in a single file: **`content.json`**

Open this file with any text editor:
- **Windows:** Notepad, Notepad++, VS Code
- **Mac:** TextEdit, VS Code
- **Linux:** gedit, nano, VS Code

### Step 2: Edit the Text

Find the text you want to change and update it. Here are some examples:

#### Change Company Tagline:
```json
"company": {
    "tagline": "Your New Tagline Here"
}
```

#### Change Hero Heading:
```json
"hero": {
    "heading": "Your New Main Heading"
}
```

#### Change Contact Numbers:
```json
"contacts": [
    {
        "name": "New Person Name",
        "phone": "9876543210",
        "role": "Director"
    }
]
```

#### Change Services:
```json
"services": {
    "items": [
        {
            "icon": "truck",
            "title": "Your Service Title",
            "description": "Your service description here"
        }
    ]
}
```

#### Add/Remove Clients:
```json
"clients": {
    "list": [
        "Client Name 1",
        "Client Name 2",
        "Client Name 3"
    ]
}
```

### Step 3: Save the File

Save `content.json` and refresh your browser to see changes.

### Important Rules:
- Keep text inside double quotes: `"your text here"`
- Don't remove commas between items
- Don't delete brackets `{}` or `[]`
- Special characters: Use `\"` for quotes inside text

---

## How to Change Images

### Gallery Images

1. **Add your images to the `Photos` folder**
   - Supported formats: JPG, JPEG, PNG, GIF, WEBP
   - Recommended size: 1200x800 pixels or similar 4:3 ratio
   - Name them simply: `1.jpg`, `2.jpg`, `truck.jpg`, etc.

2. **Update `gallery.json`**

   Open `gallery.json` and list your images:
   ```json
   {
       "images": [
           {
               "src": "Photos/your-image.jpg",
               "alt": "Description of image",
               "caption": "Text shown in lightbox"
           }
       ]
   }
   ```

3. **Refresh the website to see changes**

### Quick Gallery Setup:
If your images are named `1.jpg`, `2.jpg`, etc., the website will automatically find them!

---

## How to Test Locally

### Option 1: Using Python (Recommended)

Open Command Prompt or Terminal in the website folder:

**Windows:**
```cmd
cd C:\shivtransport
python -m http.server 8000
```

**Mac/Linux:**
```bash
cd /path/to/shivtransport
python3 -m http.server 8000
```

Open browser: **http://localhost:8000**

### Option 2: Using Node.js

```bash
# Install http-server globally (once)
npm install -g http-server

# Run server
cd C:\shivtransport
http-server -p 8000
```

Open browser: **http://localhost:8000**

### Option 3: Using VS Code Live Server

1. Install "Live Server" extension in VS Code
2. Open the website folder
3. Right-click `index.html` → "Open with Live Server"

### Option 4: Using XAMPP

1. Install XAMPP
2. Copy website files to `C:\xampp\htdocs\shivtransport`
3. Start Apache from XAMPP Control Panel
4. Open browser: **http://localhost/shivtransport**

---

## How to Deploy on Oracle VM

### Prerequisites

- Oracle Cloud Free Tier account
- ARM VM instance (Ubuntu 22.04 recommended)
- SSH access to your VM
- Domain pointed to your VM's IP (optional)

### Step 1: Connect to Your VM

```bash
ssh -i your-private-key.pem ubuntu@your-vm-ip
```

### Step 2: Update System & Install Nginx

```bash
# Update packages
sudo apt update && sudo apt upgrade -y

# Install Nginx
sudo apt install nginx -y

# Start and enable Nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# Check status
sudo systemctl status nginx
```

### Step 3: Configure Firewall

```bash
# Allow HTTP and HTTPS
sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 80 -j ACCEPT
sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 443 -j ACCEPT

# Save rules
sudo netfilter-persistent save
```

Also open ports 80 and 443 in Oracle Cloud Console:
1. Go to Networking → Virtual Cloud Networks
2. Click your VCN → Security Lists
3. Add Ingress Rules for ports 80 and 443

### Step 4: Upload Website Files

**From your local Windows machine:**

```cmd
# Using SCP (requires OpenSSH)
scp -i your-key.pem -r C:\shivtransport\* ubuntu@your-vm-ip:/tmp/website/
```

**Or using FileZilla:**
1. Open FileZilla
2. Connect via SFTP to your VM
3. Upload all files to `/tmp/website/`

**Then on the VM:**

```bash
# Create website directory
sudo mkdir -p /var/www/shivtransport

# Copy files
sudo cp -r /tmp/website/* /var/www/shivtransport/

# Set permissions
sudo chown -R www-data:www-data /var/www/shivtransport
sudo chmod -R 755 /var/www/shivtransport
```

### Step 5: Configure Nginx

Create Nginx configuration:

```bash
sudo nano /etc/nginx/sites-available/shivtransport
```

Add this configuration:

```nginx
server {
    listen 80;
    listen [::]:80;

    server_name shivtransport.com www.shivtransport.com;
    # Or use your VM's IP: server_name your-vm-ip;

    root /var/www/shivtransport;
    index index.html;

    # Gzip compression for faster loading
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml;

    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|webp)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # Main location
    location / {
        try_files $uri $uri/ =404;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
}
```

Enable the site:

```bash
# Create symbolic link
sudo ln -s /etc/nginx/sites-available/shivtransport /etc/nginx/sites-enabled/

# Remove default site (optional)
sudo rm /etc/nginx/sites-enabled/default

# Test configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

### Step 6: Set Up SSL (HTTPS) - Recommended

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get SSL certificate (replace with your domain)
sudo certbot --nginx -d shivtransport.com -d www.shivtransport.com

# Auto-renewal is set up automatically
# Test renewal:
sudo certbot renew --dry-run
```

### Step 7: Verify Deployment

Open your browser and visit:
- **http://your-vm-ip** (or)
- **https://shivtransport.com**

---

## Updating Website After Deployment

### Quick Update Script

Create this script on your VM:

```bash
sudo nano /home/ubuntu/update-website.sh
```

Add:

```bash
#!/bin/bash
echo "Updating Shiv Transport website..."
sudo cp -r /tmp/website/* /var/www/shivtransport/
sudo chown -R www-data:www-data /var/www/shivtransport
echo "Update complete!"
```

Make it executable:

```bash
chmod +x /home/ubuntu/update-website.sh
```

### To Update:

1. Upload new files to `/tmp/website/` on VM
2. Run: `./update-website.sh`

---

## File Structure

```
shivtransport/
├── index.html          # Main HTML file
├── style.css           # All styling
├── script.js           # JavaScript functionality
├── content.json        # ← EDIT THIS for text changes
├── gallery.json        # ← EDIT THIS for gallery images
├── README.md           # This file
├── Photos/             # ← ADD IMAGES HERE
│   ├── 1.jpg
│   ├── 2.jpg
│   └── ...
└── assets/
    ├── images/         # Other images
    └── icons/          # Favicon, icons
```

---

## Troubleshooting

### Website not loading locally?

- Make sure you're using a local server (not opening file directly)
- Check browser console for errors (F12)
- Verify `content.json` has no syntax errors

### Changes not appearing?

- Clear browser cache (Ctrl+F5)
- Check if file was saved correctly
- Verify JSON syntax in `content.json`

### JSON Syntax Error?

Use a JSON validator: https://jsonlint.com/

Common mistakes:
- Missing comma after items
- Extra comma after last item
- Unclosed quotes or brackets

### Images not showing?

- Check file names match exactly (case-sensitive)
- Verify images are in the `Photos` folder
- Check `gallery.json` has correct paths
- Ensure images are in supported format

### Nginx errors?

```bash
# Check error logs
sudo tail -f /var/log/nginx/error.log

# Test configuration
sudo nginx -t

# Check if service is running
sudo systemctl status nginx
```

### Permission denied on VM?

```bash
sudo chown -R www-data:www-data /var/www/shivtransport
sudo chmod -R 755 /var/www/shivtransport
```

---

## Support

For technical issues, contact your web developer or refer to:
- Nginx Documentation: https://nginx.org/en/docs/
- Oracle Cloud Documentation: https://docs.oracle.com/en-us/iaas/

---

**Last Updated:** January 2026

Made with care for Shiv Transport & Consignment
