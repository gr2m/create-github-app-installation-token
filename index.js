import { App } from "octokit";

const app = new App({
  appId: process.env.GITHUB_APP_ID,
  privateKey: process.env.GITHUB_APP_PRIVATE_KEY,
});

const { data: installation } = await app.octokit.request(
  "GET /users/{username}/installation",
  {
    username: process.env.GITHUB_ORG_LOGIN,
  },
);

const { token } = await app.octokit.auth({
  type: "installation",
  installationId: installation.id,
});

console.log(
  `Installation Accesses token for ${process.env.GITHUB_ORG_LOGIN}: ${token}`,
);
