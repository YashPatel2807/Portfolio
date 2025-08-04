# 🎨 Logo Setup Guide

## How to Add Your Logo

### Step 1: Prepare Your Logo File

1. **Create your logo** in one of these formats:
   - **SVG** (recommended) - Best for logos, scales perfectly
   - **PNG** - Good for logos with transparency
   - **JPG/JPEG** - For photos and complex images
   - **WebP** - Modern format with good compression

2. **Recommended specifications**:
   - **Size**: 200x200px or larger
   - **Background**: Transparent (PNG/SVG) or solid color
   - **File size**: Under 100KB for fast loading
   - **Aspect ratio**: Square or rectangular (1:1, 2:1, etc.)

### Step 2: Add Your Logo File

1. **Place your logo file** in the `frontend/src/assets/` folder
   ```
   frontend/src/assets/
   ├── your-logo.svg
   ├── your-logo.png
   └── README.md
   ```

2. **Update the logo path** in `frontend/src/data/personalInfo.ts`:
   ```typescript
   logo: "/src/assets/your-logo-filename.png"
   ```

### Step 3: Test Your Logo

1. **Start the development server**:
   ```bash
   cd frontend
   npm run dev
   ```

2. **Check the logo appears** in:
   - **Navbar** (top left corner)
   - **Footer** (brand section)

### Logo Display Options

The logo component supports different configurations:

```typescript
// Logo only
<Logo size="md" />

// Logo with text
<Logo size="lg" showText={true} />

// Small logo
<Logo size="sm" />
```

### Current Implementation

✅ **Navbar**: Shows logo in top-left corner  
✅ **Footer**: Shows logo with text in brand section  
✅ **Fallback**: Shows your name if no logo is provided  
✅ **Responsive**: Logo scales properly on all devices  
✅ **Animations**: Hover effects and smooth transitions  

### Example Logo Paths

```typescript
// In personalInfo.ts
logo: "/src/assets/yash-logo.svg"     // SVG logo
logo: "/src/assets/yash-logo.png"     // PNG logo
logo: "/src/assets/yash-logo.jpg"     // JPG logo
logo: "/src/assets/yash-logo.webp"    // WebP logo
```

### Troubleshooting

**Logo not showing?**
1. Check the file path is correct
2. Ensure the file exists in `frontend/src/assets/`
3. Check browser console for errors
4. Try a different image format

**Logo too big/small?**
- Adjust the `size` prop: `"sm"`, `"md"`, `"lg"`
- Or modify the CSS classes in `Logo.tsx`

**Logo looks blurry?**
- Use SVG format for best quality
- Ensure your source image is high resolution
- Check if the image is being scaled up

### Advanced Customization

You can customize the logo component by editing `frontend/src/components/Logo.tsx`:

```typescript
// Add custom styling
className="custom-logo-class"

// Change hover effects
whileHover={{ scale: 1.1, rotate: 5 }}

// Add different sizes
size="xl" // Add this to the sizeClasses object
```

### Logo Best Practices

1. **Keep it simple** - Complex logos don't scale well
2. **Use vector formats** - SVG scales perfectly
3. **Test on different devices** - Mobile, tablet, desktop
4. **Consider dark/light themes** - Logo should work in both
5. **Optimize file size** - Faster loading times

Your logo will now appear consistently across your portfolio! 🎉 