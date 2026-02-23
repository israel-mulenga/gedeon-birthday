<script lang="ts">
  import confetti from "canvas-confetti";

  // Syntaxe Svelte 5 pour les props
  let { onUnlock } = $props<{ onUnlock: () => void }>();

  function handleAction() {
    console.log("✅ BOUTON CLIQUÉ !");
    
    // 1. On lance les confettis immédiatement
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ffd700', '#ffffff']
    });

    // 2. On déclenche la fonction passée par le parent (App.svelte)
    if (onUnlock) {
      onUnlock();
    } else {
      console.error("La fonction onUnlock n'est pas définie !");
    }
  }
</script>

<section class="relative flex min-h-screen items-center justify-center px-6 overflow-hidden">
  <div class="absolute inset-0 -z-10 bg-gradient-to-br from-orange-50 via-white to-sky-100"></div>
  <div class="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-200/40 blur-[90px]"></div>

  <div class="mx-auto max-w-lg text-center">
    <p class="text-xs uppercase tracking-[0.5em] text-gray-500">Cadeau en attente</p>
    <h1 class="mt-5 font-display text-4xl font-bold text-gray-900 sm:text-5xl">
      Prêt à faire la fête ?
    </h1>
    <p class="mt-4 text-base text-gray-600">
      Clique pour lancer la musique, les confettis, et ouvrir l'album photo.
    </p>

    <button
      onclick={handleAction}
      class="mt-8 inline-flex items-center gap-3 rounded-full bg-red-600 px-10 py-5 text-lg font-bold text-white z-50 relative cursor-pointer border-4 border-yellow-400 shadow-xl hover:scale-105 transition-transform active:scale-95"
    >
      <span class="text-2xl">🎁</span> DEBALLER LE CADEAU
    </button>
    
    <p class="mt-6 text-xs text-gray-400 animate-bounce">👆 Clique ici pour commencer</p>
  </div>
</section>