document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search');
  const videosContainer = document.getElementById('videos');

  let allVideos = [];

  // Charger les vidéos depuis videos.json
  fetch('videos.json')
    .then(response => response.json())
    .then(videos => {
      allVideos = videos;
      displayVideos(videos);
    })
    .catch(error => console.error('Erreur lors du chargement des vidéos:', error));

  // Fonction pour afficher les vidéos
  function displayVideos(videos) {
    videosContainer.innerHTML = '';
    videos.forEach(video => {
      const videoElement = document.createElement('div');
      videoElement.className = 'video';
      videoElement.innerHTML = `
        <img src="${video.thumbnail}" alt="${video.title}">
        <div>
          <h3><a href="https://www.youtube.com/watch?v=${video.videoId}" target="_blank">${video.title}</a></h3>
          <p>Publié le: ${new Date(video.publishedAt).toLocaleDateString('fr-FR')}</p>
        </div>
      `;
      videosContainer.appendChild(videoElement);
    });
  }

  // Filtrer les vidéos en fonction de la recherche
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const filteredVideos = allVideos.filter(video =>
      video.title.toLowerCase().includes(query)
    );
    displayVideos(filteredVideos);
  });
});
