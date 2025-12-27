# Creating Extension Icons

You need three PNG icons for the Chrome extension. Here are several ways to create them:

## Option 1: Use Online Tools (Easiest)

### Method A: Favicon Generator
1. Visit https://favicon.io/favicon-generator/
2. Create a simple icon with text like "📧" or "GT" (Gmail Tracker)
3. Download the generated icons
4. Rename them to icon16.png, icon48.png, icon128.png

### Method B: Simple Icon Generator
1. Visit https://www.favicon-generator.org/
2. Upload any image (logo, symbol, etc.)
3. Generate and download
4. Rename appropriately

## Option 2: Use Free Icon Resources

Download free icons from:
- **Flaticon**: https://www.flaticon.com/ (search "email tracking")
- **Icons8**: https://icons8.com/ (search "mail read")
- **Font Awesome**: https://fontawesome.com/

Download in 128x128 size, then resize for smaller versions.

## Option 3: Create with Paint/Photoshop

1. Create three blank images:
   - 16x16 pixels
   - 48x48 pixels
   - 128x128 pixels

2. Use a simple design:
   - Email envelope icon
   - Checkmark on envelope
   - Letter "G" or "📧" emoji
   - Simple colored circle

3. Save as PNG files

## Option 4: Use Emoji as Icon (Quick & Easy)

1. Visit https://emojipng.com/
2. Search for "email" or "envelope"
3. Download transparent PNG
4. Resize to 16x16, 48x48, and 128x128 using:
   - **Online**: https://www.iloveimg.com/resize-image
   - **Windows**: Paint, Paint 3D
   - **Mac**: Preview app

## Quick PowerShell Script (Placeholder Icons)

If you just want to test, create solid colored squares:

```powershell
# This creates simple red squares as placeholders
# You'll need ImageMagick installed, or just download icons manually

# For testing, you can even use the same image for all three sizes
# Chrome will resize them automatically
```

## Recommended Quick Solution

**Fastest method for testing:**
1. Go to https://favicon.io/emoji-favicons/envelope/
2. Download the generated favicon package
3. Extract and find the PNG files
4. Rename the appropriate sizes to icon16.png, icon48.png, icon128.png
5. Place them in the `icons` folder

## What If I Skip This?

The extension will show an error and won't load properly. Icons are required by Chrome for extensions.

However, for quick testing, you can use the same small image for all three sizes - Chrome will handle the scaling.
