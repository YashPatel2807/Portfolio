# Assets Folder

This folder contains static assets like logos, images, and other media files.

## Adding Your Logo

1. **Place your logo file** in this folder (e.g., `logo.png`, `logo.svg`, `logo.jpg`)
2. **Update the path** in `frontend/src/data/personalInfo.ts`:
   ```typescript
   logo: "/src/assets/your-logo-filename.png";
   ```

## Adding Your Avatar

1. **Place your avatar image** in this folder (e.g., `avatar.jpg`, `avatar.png`, `profile.jpg`)
2. **Update the avatar path** in `frontend/src/data/personalInfo.ts`:
   ```typescript
   avatar: "/src/assets/your-avatar-filename.jpg";
   ```

## Supported Formats

- **PNG** - Best for logos with transparency
- **SVG** - Scalable vector graphics (recommended for logos)
- **JPG/JPEG** - For photos and complex images
- **WebP** - Modern format with good compression

## Image Guidelines

### Logo

- **Size**: Recommended 200x200px or larger for high quality
- **Format**: SVG is preferred for logos as it scales perfectly
- **Background**: PNG with transparency works best
- **File size**: Keep under 100KB for fast loading

### Avatar

- **Size**: Recommended 400x400px or larger for high quality
- **Format**: JPG/PNG works best for photos
- **Aspect ratio**: Square (1:1) recommended
- **File size**: Keep under 200KB for fast loading
- **Quality**: High resolution for crisp display

## Example Usage

```typescript
// In personalInfo.ts
logo: "/src/assets/yash-logo.svg"; // SVG logo
avatar: "/src/assets/yash-avatar.jpg"; // JPG avatar
```

## Current Setup

The assets will automatically appear in:

- **Logo**: Navbar (top left) and Footer (brand section)
- **Avatar**: Hero section (main profile picture)

## File Structure Example

```
frontend/src/assets/
├── yash-logo.svg
├── yash-avatar.jpg
├── logo.png
├── avatar.png
└── README.md
```
