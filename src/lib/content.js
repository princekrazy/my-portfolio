import aiChatbot from "../content/featured/ai-chatbot/meta.js";
import uberclone from "../content/featured/uber-clone/meta.js";
import uberbackend from "../content/featured/uber-backend/meta.js";
import weather from "../content/other/weather/meta.js";
import americabound from "../content/featured/america-bound/meta.js";
import shonafrontend from "../content/featured/shona-frontend/meta.js";
import shonabackend from "../content/featured/shona-backend/meta.js";
import bankapp from "../content/other/bankapp/meta.js";
import vaultapp from "../content/other/vaultapp/meta.js";
import emptyapp from "../content/other/empty-library/meta.js";
import emojiapp from "../content/other/emoji-sweeper/meta.js";
import pboard from "../content/other/princeboard/meta.js";
import pboardapp from "../content/other/princeboardmobile/meta.js";
import pastpaperapp from "../content/other/past-paper/meta.js";
import dinogame from "../content/featured/neuro-run/meta.js";
import eyescroll from "../content/featured/eyescroll/meta.js";
import focusscroll from "../content/other/focusscroll/meta.js";
import tvapp from "../content/other/tvmatchalert/meta.js";
import tvbackend from "../content/other/tvmatchalert-backend/meta.js";
import yoohoo from "../content/other/yoohoo/meta.js";
import fitdesk from "../content/other/fitdesk/meta.js";
const projects = {
  "ai-chatbot": aiChatbot,
  princeboard: pboard,
  focusscroll: focusscroll,
  "princeboard-mobile": pboardapp,
  fitdesk: fitdesk,
  weather: weather,
  "uber-clone-frontend": uberclone,
  "uber-clone-backend": uberbackend,
  americabound: americabound,
  "shona-ai-translator": shonafrontend,
  "shona-ai-translator-backend": shonabackend,
  "vault-app": vaultapp,
  "vault-manager-desktop": bankapp,
  "the-empty-library": emptyapp,
  "emoji-sweeper": emojiapp,
  "past-paper-helper": pastpaperapp,
  neurorun: dinogame,
  eyescroll: eyescroll,
  "tv-match-alert": tvapp,
  "tv-match-alert-backend": tvbackend,
  yoohoo: yoohoo,
};

export const featuredProjects = [
  yoohoo,
  eyescroll,
  tvapp,
  dinogame,
  americabound,
  uberclone,
  pboard,
  fitdesk,
];

export const otherProjects = [
  shonafrontend,
  focusscroll,
  uberbackend,
  tvbackend,
  shonabackend,
  pboardapp,
  bankapp,
  vaultapp,
  emptyapp,
  emojiapp,
  pastpaperapp,
];

export function getProjectById(id) {
  return projects[id];
}
