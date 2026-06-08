<script lang="ts">
  import { browser } from "$app/env";

  if (browser) {
    // Unexpected top-level browser global variable "window". eslint(svelte/no-top-level-browser-globals)
    console.log(window);
  }
</script>

<section>test</section>
