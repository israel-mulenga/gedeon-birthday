<script lang="ts">
  import { fade } from 'svelte/transition';
  
  type Photo = {
    src: string;
    caption: string;
    tag: string;
    passion: string;
    color: string;
  };

  // Toutes les photos du diaporama avec leurs métadonnées
  const allPhotos: Photo[] = [
    // PES
    { src: "/images/IMG-20230920-WA0039.jpg", caption: "Capitaine du terrain", tag: "Match", passion: "PES", color: "bg-lime-500" },
    { src: "/images/IMG-20240229-WA0009.jpg", caption: "Esprit d'équipe", tag: "Équipe", passion: "PES", color: "bg-lime-500" },
    { src: "/images/IMG_20240229_184933_067.jpg", caption: "Toujours en forme", tag: "Training", passion: "PES", color: "bg-lime-500" },
    
    // Cuisine
    { src: "/images/IMG_20240229_184945_281.jpg", caption: "Chef en action", tag: "Recette", passion: "Cuisine", color: "bg-pink-500" },
    { src: "/images/IMG_20240229_185032_246.jpg", caption: "Le bon goût", tag: "Gourmand", passion: "Cuisine", color: "bg-pink-500" },
    { src: "/images/IMG_20240229_185058_831.jpg", caption: "Moment partagé", tag: "Famille", passion: "Cuisine", color: "bg-pink-500" },
    
    // Agriculture
    { src: "/images/IMG_20240229_185119_229.jpg", caption: "Énergie fertile", tag: "Terre", passion: "Agriculture", color: "bg-blue-500" },
    { src: "/images/IMG-20250706-WA0012.jpg", caption: "Fier du travail", tag: "Champ", passion: "Agriculture", color: "bg-blue-500" },
    { src: "/images/IMG-20250706-WA0013.jpg", caption: "Toujours en mouvement", tag: "Saison", passion: "Agriculture", color: "bg-blue-500" },
    
    // Mangas
    { src: "/images/IMG-20250706-WA0014.jpg", caption: "Mode shonen", tag: "Aventure", passion: "Mangas", color: "bg-orange-500" },
    { src: "/images/IMG-20250706-WA0015.jpg", caption: "Puissance tranquille", tag: "Style", passion: "Mangas", color: "bg-orange-500" }
  ];

  let currentIndex = $state(0);
  let isPlaying = $state(true);
  let intervalId: number | undefined;

  // Navigation
  const next = () => {
    currentIndex = (currentIndex + 1) % allPhotos.length;
  };

  const prev = () => {
    currentIndex = (currentIndex - 1 + allPhotos.length) % allPhotos.length;
  };

  const goTo = (index: number) => {
    currentIndex = index;
  };

  const togglePlay = () => {
    isPlaying = !isPlaying;
  };

  // Auto-play avec $effect
  $effect(() => {
    if (isPlaying) {
      intervalId = window.setInterval(() => {
        next();
      }, 4500); // Change toutes les 4.5 secondes
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  });

  // Current photo
  let currentPhoto = $derived(allPhotos[currentIndex]);
</script>

<!-- Slideshow Container -->
<section class="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
  
  <!-- Background Image avec effet Ken Burns -->
  {#key currentIndex}
    <div 
      class="absolute inset-0 transition-all duration-1000 animate-ken-burns"
      transition:fade={{ duration: 800 }}
    >
      <img 
        src={currentPhoto.src} 
        alt={currentPhoto.caption}
        class="w-full h-full object-cover opacity-30 blur-sm"
      />
    </div>
  {/key}

  <!-- Image principale avec effet Ken Burns -->
  <div class="relative z-10 flex items-center justify-center min-h-screen px-4 py-8">
    <div class="max-w-6xl w-full">
      {#key currentIndex}
        <div 
          class="relative overflow-hidden rounded-3xl shadow-2xl animate-ken-burns"
          transition:fade={{ duration: 800 }}
        >
          <img 
            src={currentPhoto.src} 
            alt={currentPhoto.caption}
            class="w-full h-[70vh] object-contain bg-black/50"
          />
          
          <!-- Overlay avec info -->
          <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-8">
            <div class="flex items-end justify-between gap-4 flex-wrap">
              <div class="flex-1">
                <span class={`inline-block px-4 py-1.5 rounded-full text-xs font-bold text-white ${currentPhoto.color} mb-3`}>
                  {currentPhoto.passion} • {currentPhoto.tag}
                </span>
                <h3 class="text-3xl md:text-4xl font-display font-bold text-white">
                  {currentPhoto.caption}
                </h3>
              </div>
              
              <!-- Compteur -->
              <div class="text-white/70 text-sm font-semibold">
                {currentIndex + 1} / {allPhotos.length}
              </div>
            </div>
          </div>
        </div>
      {/key}
    </div>
  </div>

  <!-- Contrôles de navigation -->
  <div class="absolute top-1/2 left-0 right-0 -translate-y-1/2 z-20 flex justify-between px-4 md:px-8 pointer-events-none">
    <!-- Flèche gauche -->
    <button
      onclick={prev}
      class="pointer-events-auto w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 transition-all duration-300 flex items-center justify-center text-white hover:scale-110 active:scale-95"
      aria-label="Photo précédente"
    >
      <svg class="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    <!-- Flèche droite -->
    <button
      onclick={next}
      class="pointer-events-auto w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 transition-all duration-300 flex items-center justify-center text-white hover:scale-110 active:scale-95"
      aria-label="Photo suivante"
    >
      <svg class="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
      </svg>
    </button>
  </div>

  <!-- Bouton Play/Pause -->
  <button
    onclick={togglePlay}
    class="absolute top-8 right-8 z-20 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 transition-all duration-300 flex items-center justify-center text-white"
    aria-label={isPlaying ? "Pause" : "Play"}
  >
    {#if isPlaying}
      <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
      </svg>
    {:else}
      <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M8 5v14l11-7z" />
      </svg>
    {/if}
  </button>

  <!-- Indicateurs (points) -->
  <div class="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-2 px-4">
    {#each allPhotos as _, index}
      <button
        onclick={() => goTo(index)}
        class={`h-2 rounded-full transition-all duration-300 ${
          index === currentIndex 
            ? 'w-8 bg-white' 
            : 'w-2 bg-white/40 hover:bg-white/60'
        }`}
        aria-label={`Aller à la photo ${index + 1}`}
      ></button>
    {/each}
  </div>
</section>

<style>
  @keyframes ken-burns {
    0% {
      transform: scale(1);
    }
    100% {
      transform: scale(1.1);
    }
  }

  .animate-ken-burns {
    animation: ken-burns 4.5s ease-out forwards;
  }
</style>
