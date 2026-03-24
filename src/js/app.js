import { byId } from "./utils.js";
import { demoData } from "./data.js";
import { createRouter } from "./router.js";
import { getState, setState, subscribe } from "./state.js";

function bootstrap() {
  const app = byId("app");
  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar" id="sidebar"></aside>
      <main class="main">
        <header class="topbar" id="topbar"></header>
        <section class="view-root" id="view-root"></section>
      </main>
    </div>
  `;

  createRouter({
    getState,
    setState,
    subscribe,
    data: demoData,
    nodes: {
      sidebar: byId("sidebar"),
      topbar: byId("topbar"),
      viewRoot: byId("view-root")
    }
  });
}

bootstrap();
