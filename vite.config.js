import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

const root = fileURLToPath(new URL(".", import.meta.url));

function redirectRootToLogin() {
  const redirect = (request, response, next) => {
    if (request.url?.split("?")[0] !== "/") {
      next();
      return;
    }

    response.statusCode = 302;
    response.setHeader("Location", "/login.html");
    response.end();
  };

  return {
    name: "redirect-root-to-login",
    configureServer(server) {
      server.middlewares.use(redirect);
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirect);
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [
    redirectRootToLogin(),
    tailwindcss(),
    vue({ features: { optionsAPI: false } }),
  ],
  build: {
    rollupOptions: {
      input: {
        root: resolve(root, "index.html"),
        login: resolve(root, "login.html"),
        adminLogin: resolve(root, "admin-login.html"),
        adminHome: resolve(root, "admin-home.html"),
        app: resolve(root, "app.html"),
        signup: resolve(root, "signup.html"),
        signupSuccess: resolve(root, "signup-success.html"),
        recovery: resolve(root, "recovery.html"),
        recoverySent: resolve(root, "recovery-sent.html"),
      },
    },
  },
});
