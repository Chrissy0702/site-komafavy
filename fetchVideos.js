const { google } = require('googleapis');
const fs = require('fs');

// Remplacez par votre clé API YouTube ou utilisez la variable d'env
const API_KEY = process.env.YOUTUBE_API_KEY || 'YOUR_YOUTUBE_API_KEY_HERE';

const CHANNEL_HANDLE = '@komafavy';

async function getChannelId(handle) {
  const youtube = google.youtube({
    version: 'v3',
    auth: API_KEY,
  });

  const response = await youtube.search.list({
    part: 'snippet',
    q: handle,
    type: 'channel',
    maxResults: 1,
  });

  if (response.data.items.length > 0) {
    return response.data.items[0].id.channelId;
  } else {
    throw new Error('Chaîne non trouvée');
  }
}

async function getChannelVideos(channelId) {
  const youtube = google.youtube({
    version: 'v3',
    auth: API_KEY,
  });

  let videos = [];
  let nextPageToken = null;

  do {
    const response = await youtube.search.list({
      part: 'snippet',
      channelId: channelId,
      maxResults: 50,
      pageToken: nextPageToken,
      type: 'video',
    });

    console.log('Response items:', response.data.items.length);
    console.log('Next page token:', response.data.nextPageToken);

    for (const item of response.data.items) {
      videos.push({
        title: item.snippet.title,
        videoId: item.id.videoId,
        thumbnail: item.snippet.thumbnails.default.url,
        publishedAt: item.snippet.publishedAt,
      });
    }

    nextPageToken = response.data.nextPageToken;
  } while (nextPageToken);

  return videos;
}

async function main() {
  try {
    const channelId = await getChannelId(CHANNEL_HANDLE);
    console.log('ID de la chaîne:', channelId);
    const videos = await getChannelVideos(channelId);
    fs.writeFileSync('videos.json', JSON.stringify(videos, null, 2));
    console.log('Vidéos récupérées et sauvegardées dans videos.json');
  } catch (error) {
    console.error('Erreur:', error);
  }
}

main();
