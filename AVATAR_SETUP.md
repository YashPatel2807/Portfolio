# 🖼️ Avatar Setup Guide

## How to Add Your Avatar Image

### Step 1: Prepare Your Avatar Image

1. **Choose your best photo** - Professional headshot or clear portrait
2. **Recommended specifications**:
   - **Size**: 400x400px or larger (square format)
   - **Format**: JPG, PNG, or WebP
   - **Quality**: High resolution for crisp display
   - **Background**: Clean, professional background
   - **File size**: Keep under 200KB for fast loading

### Step 2: Add Your Avatar File

1. **Place your avatar image** in the `frontend/src/assets/` folder:

   ```
   frontend/src/assets/
   ├── avatar.jpg          ← Your avatar here
   ├── logo.png
   └── README.md
   ```

2. **Supported filenames**:
   - `avatar.jpg`
   - `avatar.png`
   - `profile.jpg`
   - `yash-avatar.jpg`
   - Any name you prefer

### Step 3: Update the Configuration

The avatar path is already configured in `frontend/src/data/personalInfo.ts`:

```typescript
avatar: "/src/assets/avatar.jpg", // Add your avatar image here
```

**Just change the filename** if you used a different name:

```typescript
// Examples:
avatar: "/src/assets/yash-avatar.jpg";
avatar: "/src/assets/profile.png";
avatar: "/src/assets/my-photo.webp";
```

### Step 4: Test Your Avatar

1. **Start the development server**:

   ```bash
   cd frontend
   npm run dev
   ```

2. **Check your avatar appears** in the Hero section (main profile picture)

## Avatar Display Features

✅ **Hero Section**: Main profile picture with hover effects  
✅ **Responsive**: Scales properly on all devices  
✅ **Professional**: Clean, modern styling  
✅ **Animations**: Smooth hover effects  
✅ **Fallback**: Shows placeholder if image fails to load

## Avatar Guidelines

### Best Practices:

- **Professional appearance** - Clean, well-lit photo
- **Square aspect ratio** - 1:1 ratio works best
- **High resolution** - At least 400x400px
- **Good lighting** - Clear, well-lit face
- **Neutral background** - Professional setting

### Technical Requirements:

- **Format**: JPG, PNG, WebP
- **Size**: 400x400px minimum
- **File size**: Under 200KB
- **Quality**: High resolution for crisp display

## Example File Structure

```
frontend/src/assets/
├── avatar.jpg          ← Your avatar
├── logo.png           ← Your logo
├── yash-avatar.jpg    ← Alternative name
└── README.md
```

## Troubleshooting

**Avatar not showing?**

1. Check the file path is correct
2. Ensure the file exists in `frontend/src/assets/`
3. Check browser console for errors
4. Try a different image format

**Avatar looks blurry?**

- Use higher resolution image
- Ensure image is at least 400x400px
- Check if the image is being scaled up

**Avatar too big/small?**

- The avatar automatically scales to fit the container
- If you need to adjust size, modify the Hero component

Your avatar will now appear in the Hero section as your main profile picture! 📸✨
