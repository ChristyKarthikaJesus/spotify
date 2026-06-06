const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static frontend files from 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Serve audio/video files from 'Songs' directory with built-in range-requests support
app.use('/media', express.static(path.join(__dirname, 'Songs')));

// Endpoint to dynamically scan and list all songs in the 'Songs' folder
app.get('/api/songs', (req, res) => {
  const songsDir = path.join(__dirname, 'Songs');
  
  fs.readdir(songsDir, (err, files) => {
    if (err) {
      console.error('Error reading Songs directory:', err);
      return res.status(500).json({ error: 'Unable to scan songs directory' });
    }

    // Filter to media files
    const mediaExtensions = ['.mp4', '.mp3', '.m4a', '.webm', '.ogg', '.wav'];
    const songs = files
      .filter(file => mediaExtensions.includes(path.extname(file).toLowerCase()))
      .map((file, index) => {
        // Strip extension for the display title
        const title = path.basename(file, path.extname(file));
        return {
          id: index + 1,
          title: title,
          fileName: file,
          url: `/media/${encodeURIComponent(file)}`,
          type: path.extname(file).toLowerCase() === '.mp4' ? 'video' : 'audio'
        };
      });

    res.json(songs);
  });
});

app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`  Symphony Server running at http://localhost:${PORT}`);
  console.log(`  Press Ctrl+C to stop the server`);
  console.log(`==================================================`);
});
