<script lang="ts">
  import Gatekeeper from "./lib/Gatekeeper.svelte";
  import Gallery from "./lib/Gallery.svelte";

  let unlocked = $state(false);
  let audioEl = $state<HTMLAudioElement | null>(null);
  let audioPlaying = $state(false);
  let audioError = $state<string | null>(null);

  const handleUnlock = () => {
    console.log("🎵 Tentative de lecture audio...");
    unlocked = true;
    
    if (audioEl) {
      console.log("Audio element trouvé:", audioEl);
      console.log("Audio src:", audioEl.src);
      console.log("Audio readyState:", audioEl.readyState);
      
      // Forcer le chargement si nécessaire
      if (audioEl.readyState < 2) {
        console.log("Audio pas prêt, chargement...");
        audioEl.load();
      }
      
      // Essayer de jouer
      audioEl.play()
        .then(() => {
          console.log("✅ Audio joue!");
          audioPlaying = true;
          audioError = null;
        })
        .catch((error) => {
          console.error("❌ Erreur lors de la lecture audio:", error);
          audioError = error.message;
          
          // Tenter de réessayer après un court délai
          setTimeout(() => {
            console.log("🔄 Nouvelle tentative...");
            audioEl?.play()
              .then(() => {
                console.log("✅ Audio joue (2e tentative)!");
                audioPlaying = true;
                audioError = null;
              })
              .catch((err) => {
                console.error("❌ 2e tentative échouée:", err);
              });
          }, 500);
        });
    } else {
      console.error("❌ Audio element non trouvé!");
    }
  };
</script>

<main class="min-h-screen">
  <audio
    bind:this={audioEl}
    src="/audio/One_Piece_OST_Overtaken(128k).mp3"
    loop
    preload="auto"
  ></audio>

  {#if !unlocked}
    <Gatekeeper onUnlock={handleUnlock} />
  {:else}
    <!-- Indicateur audio en haut à gauche -->
    <div class="fixed top-8 left-8 z-50">
      <button
        onclick={() => {
          if (audioEl) {
            if (audioPlaying) {
              audioEl.pause();
              audioPlaying = false;
            } else {
              audioEl.play()
                .then(() => {
                  audioPlaying = true;
                  audioError = null;
                })
                .catch((err) => {
                  audioError = err.message;
                });
            }
          }
        }}
        class="flex items-center gap-3 px-5 py-3 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 transition-all duration-300 text-white shadow-lg"
      >
        <span class="text-2xl">
          {#if audioPlaying}
            🔊
          {:else}
            🔇
          {/if}
        </span>
        <span class="text-sm font-semibold">
          {#if audioPlaying}
            Musique ON
          {:else if audioError}
            Erreur: Cliquez pour réessayer
          {:else}
            Cliquez pour jouer
          {/if}
        </span>
      </button>
    </div>

    <Gallery />

    <footer class="relative z-10 px-6 pb-16 pt-10 sm:px-10 bg-gradient-to-b from-transparent to-gray-900">
      <div class="mx-auto max-w-4xl">
        <!-- Message principal d'anniversaire -->
        <div class="rounded-3xl border border-white/20 bg-gradient-to-br from-orange-500/20 via-pink-500/20 to-purple-500/20 backdrop-blur-xl p-10 text-center shadow-2xl">
          <div class="mb-6">
            <span class="text-6xl">🎂</span>
          </div>
          
          <h2 class="font-display text-3xl md:text-4xl font-bold text-white mb-6">
            Joyeux Anniversaire Gedeon !
          </h2>
          
          <div class="space-y-4 text-white/90 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            <p>
              Frère, aujourd'hui on célèbre bien plus qu'une année de plus — on célèbre <strong>qui tu es</strong>.
            </p>
            
            <p>
              Sur le terrain de <span class="text-lime-300 font-semibold">PES</span>, derrière les fourneaux en <span class="text-pink-300 font-semibold">cuisine</span>, 
              au cœur de tes champs en <span class="text-blue-300 font-semibold">agriculture</span>, ou plongé dans l'univers des <span class="text-orange-300 font-semibold">mangas</span> — 
              tu donnes toujours le meilleur de toi-même.
            </p>
            
            <p>
              Tu es une source d'<strong>énergie</strong>, de <strong>talent</strong> et de <strong>joie</strong> pour ceux qui t'entourent. 
              Que cette nouvelle année soit remplie de <strong>victoires épiques</strong>, de <strong>moments savoureux</strong>, 
              de <strong>récoltes généreuses</strong> et d'<strong>aventures extraordinaires</strong>.
            </p>
            
            <p class="text-xl font-semibold text-white mt-6">
              Continue de briller, champion ! 🌟⚽🍳🌾📖
            </p>
          </div>
          
          <div class="mt-8 flex justify-center gap-3 flex-wrap">
            <span class="px-4 py-2 rounded-full bg-lime-500/30 text-lime-100 text-sm font-bold">PES Legend</span>
            <span class="px-4 py-2 rounded-full bg-pink-500/30 text-pink-100 text-sm font-bold">Chef Master</span>
            <span class="px-4 py-2 rounded-full bg-blue-500/30 text-blue-100 text-sm font-bold">Farmer Pro</span>
            <span class="px-4 py-2 rounded-full bg-orange-500/30 text-orange-100 text-sm font-bold">Manga Hero</span>
          </div>
        </div>

        <!-- Sous-message personnel -->
        <div class="mt-6 text-center">
          <p class="text-white/60 text-sm">
            Avec tout notre amour et notre fierté 💙
          </p>
        </div>
      </div>
    </footer>
  {/if}
</main>
