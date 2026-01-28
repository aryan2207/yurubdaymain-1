# Happy Birthday, Sayuri 🤍

A deeply personal, emotional birthday website built with love.

## 📁 Project Structure

```
sayuri-birthday/
├── index.html          # Main HTML with love letter content
├── style.css           # Styling with soft pastels and animations
├── script.js           # Interactive features and animations
└── images/             # Your photos (14 images total)
```

## 🎨 Features

### Visual Design
- Soft pastel color palette (warm neutrals, dusty rose)
- Gentle fade-in animations
- Floating hearts animations
- Nostalgic photo collages with various layouts

### Interactive Elements
- Opening screen with "Start reading" button
- Memory reveal buttons (shows hidden content)
- Smooth scroll animations
- Hover effects on photos (subtle parallax)
- Floating hearts that appear as you scroll

### Photo Collage Layouts
1. **3-column grid** - Beginning section
2. **2-column masonry** - Growing together
3. **Scattered layout** - Memory section
4. **Overlap layout** - Promise section
5. **Single focus** - Safe place section
6. **Final grid** - Ending collage

## 🖼️ Current Photo Mapping

The website currently uses these 14 photos:

- `image.png` - Opening collage
- `image__1_.png` - Video call memory
- `image__2_.png` - School days
- `image__3_.png` - Classroom moment
- `image__4_.png` - Holding hands
- `image__5_.png` - Formal event
- `image__6_.png` - Formal event 2
- `image__7_.png` - School kiss moment
- `IMG-20251003-WA0021.jpg` - Mall mirror 1
- `IMG-20251003-WA0023.jpg` - Mall mirror 2
- `IMG-20251003-WA0026.jpg` - Mall mirror 3
- `IMG-20251003-WA0032.jpg` - Mall mirror 4
- `IMG20250131170453.jpg` - Outdoor photo
- `IMG20250131172720_01.jpg` - Event photo

## ✏️ How to Customize

### Changing Photos

1. **Replace images** in the `images/` folder with your own
2. **Update image paths** in `index.html`:

```html
<!-- Find lines like this -->
<div class="photo photo-1" style="background-image: url('images/YOUR_IMAGE.jpg')"></div>
```

3. Keep the same naming or update the path to match your new images

### Editing Love Letter Text

Open `index.html` and find sections marked with:
```html
<p class="letter-text">
    Your text here...
</p>
```

Edit the text to match your own story and feelings.

### Changing Colors

Open `style.css` and modify the color variables:

```css
/* Current color scheme */
Primary color: #d4a59a (dusty rose)
Secondary: #8b6f5c (warm brown)
Background: #fef9f3 (cream)
Text: #4a4a4a (charcoal)
```

Search for these hex codes and replace throughout the file.

### Adding More Photo Sections

1. Copy an existing section in `index.html`:

```html
<section class="letter-section fade-section">
    <div class="text-content">
        <p class="letter-text">Your new text...</p>
    </div>
    
    <div class="photo-collage collage-NEW">
        <div class="photo-grid">
            <div class="photo photo-NEW" style="background-image: url('images/NEW_IMAGE.jpg')"></div>
        </div>
    </div>
</section>
```

2. Give unique class names to avoid conflicts

## 🚀 How to Use

### Viewing Locally

1. Open `index.html` in any web browser
2. All files must be in the same directory structure

### Deploying Online

**Option 1: GitHub Pages (Free)**
1. Create a GitHub account
2. Create a new repository
3. Upload all files
4. Enable GitHub Pages in settings
5. Share the URL with Sayuri

**Option 2: Netlify (Free)**
1. Create a Netlify account
2. Drag and drop the entire folder
3. Get instant URL

**Option 3: Send as ZIP**
1. Zip the entire folder
2. Send to Sayuri
3. She can open `index.html` directly

## 📱 Mobile Responsive

The website automatically adapts to:
- Desktop computers
- Tablets
- Mobile phones

All layouts rearrange for optimal viewing on smaller screens.

## 🎭 Accessibility Features

- Keyboard navigation support
- Focus indicators for navigation
- Reduced motion support (respects user preferences)
- Semantic HTML structure
- Alt text ready (add to images if needed)

## 💡 Tips

1. **Test on mobile** - Open on your phone before sharing
2. **Check all photos load** - Verify image paths are correct
3. **Read through completely** - Make sure all text is personal and accurate
4. **Test interactions** - Click all buttons to ensure they work
5. **Share privately** - Consider password-protecting if hosting online

## 🔧 Troubleshooting

**Photos not showing?**
- Check that images are in the `images/` folder
- Verify file names match exactly (case-sensitive)
- Check file paths in HTML

**Animations not working?**
- Clear browser cache
- Try a different browser
- Check if JavaScript is enabled

**Layout looks broken on mobile?**
- Test in multiple browsers
- Check browser console for errors
- Verify CSS file is loading

## ❤️ Final Notes

This website is designed to feel personal, intimate, and real — like a letter written late at night. It's meant to capture the raw honesty of a relationship that's grown over years.

Every animation, every color choice, every word is meant to feel like home.

Happy Birthday, Sayuri. 🤍

---

**Made with love**  
January 2026
