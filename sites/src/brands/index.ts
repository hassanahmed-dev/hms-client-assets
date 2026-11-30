import { vox } from "./vox";
import { barasti } from "./barasti";
import { miami } from "./miami";
import { marina } from "./marina";
import { ember } from "./ember";
import { delights } from "./delights";
import { lafuma } from "./lafuma";
import { amour } from "./amour";
import { cafe1947 } from "./cafe1947";
import { sugarfix } from "./sugarfix";
import { glitch } from "./glitch";
import { steamy } from "./steamy";
import { lalounge } from "./lalounge";
import { dejavu } from "./dejavu";
import { chailounge } from "./chailounge";
import { cupshup } from "./cupshup";
import { roofyard } from "./roofyard";
import { hawaii } from "./hawaii";
import { terrace } from "./terrace";
import { mamu } from "./mamu";
import { mykarachi } from "./mykarachi";
import { majestic } from "./majestic";
import { kebabmore } from "./kebabmore";
import { mamachai } from "./mamachai";
import { raya } from "./raya";
import { central } from "./central";
import { bhaijaan } from "./bhaijaan";
import { dawatinn } from "./dawatinn";
import { bhaiya } from "./bhaiya";
import { hotpot } from "./hotpot";
import { karamkhan } from "./karamkhan";
import { coconutgrove } from "./coconutgrove";
import { pompei } from "./pompei";
import { testkitchen } from "./testkitchen";
import { loco } from "./loco";
import { thestory } from "./thestory";
import { rosati } from "./rosati";
import { chaupal } from "./chaupal";
import { prime109 } from "./prime109";
import { saltage } from "./saltage";
import { chopprime } from "./chopprime";
import { baanthai } from "./baanthai";
import { cryingtiger } from "./cryingtiger";
import { duaclifton } from "./duaclifton";
import { enigma } from "./enigma";
import { maison } from "./maison";
import { coterotie } from "./coterotie";
import { yazu } from "./yazu";
import { nori } from "./nori";
import { noto } from "./noto";
import { satori } from "./satori";
import { danoi } from "./danoi";
import { casavilla } from "./casavilla";
import { charcoalgrill } from "./charcoalgrill";
import { marigold } from "./marigold";
import { olivetree } from "./olivetree";
import { banchan } from "./banchan";
import type { Brand } from "./types";

export const brands = { vox, barasti, miami, marina, ember, delights, lafuma, amour, cafe1947, sugarfix, glitch, steamy, lalounge, dejavu, chailounge, cupshup, roofyard, hawaii, terrace, mamu, mykarachi, majestic, kebabmore, mamachai, raya, central, bhaijaan, dawatinn, bhaiya, hotpot, karamkhan, coconutgrove, pompei, testkitchen, loco, thestory, rosati, chaupal, prime109, saltage, chopprime, baanthai, cryingtiger, duaclifton, enigma, maison, coterotie, yazu, nori, noto, satori, danoi, casavilla, charcoalgrill, marigold, olivetree, banchan };

/** Pick the brand from the host name (hms-demo-barasti..., barasti.com, ...) or ?brand= in dev. */
export function brandFromHost(host: string | null | undefined): Brand {
  const h = (host || "").toLowerCase();
  if (h.includes("barasti")) return barasti;
  if (h.includes("miami")) return miami;
  if (h.includes("vox")) return vox;
  if (h.includes("marina")) return marina;
  if (h.includes("ember")) return ember;
  if (h.includes("delights")) return delights;
  if (h.includes("lafuma")) return lafuma;
  if (h.includes("amour")) return amour;
  if (h.includes("cafe1947")) return cafe1947;
  if (h.includes("sugarfix")) return sugarfix;
  if (h.includes("glitch")) return glitch;
  if (h.includes("steamy")) return steamy;
  if (h.includes("lalounge")) return lalounge;
  if (h.includes("dejavu")) return dejavu;
  if (h.includes("chailounge")) return chailounge;
  if (h.includes("cupshup")) return cupshup;
  if (h.includes("roofyard")) return roofyard;
  if (h.includes("hawaii")) return hawaii;
  if (h.includes("terrace")) return terrace;
  if (h.includes("mamu")) return mamu;
  if (h.includes("mykarachi")) return mykarachi;
  if (h.includes("majestic")) return majestic;
  if (h.includes("kebabmore")) return kebabmore;
  if (h.includes("mamachai")) return mamachai;
  if (h.includes("raya")) return raya;
  if (h.includes("central")) return central;
  if (h.includes("bhaijaan")) return bhaijaan;
  if (h.includes("dawatinn")) return dawatinn;
  if (h.includes("bhaiya")) return bhaiya;
  if (h.includes("hotpot")) return hotpot;
  if (h.includes("karamkhan")) return karamkhan;
  if (h.includes("coconutgrove")) return coconutgrove;
  if (h.includes("pompei")) return pompei;
  if (h.includes("testkitchen")) return testkitchen;
  if (h.includes("loco")) return loco;
  if (h.includes("thestory")) return thestory;
  if (h.includes("rosati")) return rosati;
  if (h.includes("chaupal")) return chaupal;
  if (h.includes("prime109")) return prime109;
  if (h.includes("saltage")) return saltage;
  if (h.includes("chopprime")) return chopprime;
  if (h.includes("baanthai")) return baanthai;
  if (h.includes("cryingtiger")) return cryingtiger;
  if (h.includes("duaclifton")) return duaclifton;
  if (h.includes("enigma")) return enigma;
  if (h.includes("maison")) return maison;
  if (h.includes("coterotie")) return coterotie;
  if (h.includes("yazu")) return yazu;
  if (h.includes("nori")) return nori;
  if (h.includes("noto")) return noto;
  if (h.includes("satori")) return satori;
  if (h.includes("danoi")) return danoi;
  if (h.includes("casavilla")) return casavilla;
  if (h.includes("charcoalgrill")) return charcoalgrill;
  if (h.includes("marigold")) return marigold;
  if (h.includes("olivetree")) return olivetree;
  if (h.includes("banchan")) return banchan;
  const env = process.env.NEXT_PUBLIC_BRAND as keyof typeof brands | undefined;
  return (env && brands[env]) || vox;
}

/**
 * The brand this deployment serves, fixed at build time. Each Vercel project builds its own copy,
 * so the page can be pre-rendered once and served from the CDN instead of rendered per request.
 */
export function buildBrand(): Brand {
  const env = process.env.NEXT_PUBLIC_BRAND as keyof typeof brands | undefined;
  if (env && brands[env]) return brands[env];
  return brandFromHost(process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || process.env.VERCEL_GIT_REPO_SLUG);
}

/** Price label. 0 means the cafe has not published a price: shown as "Ask price", never invented. */
export const rs = (n: number) => (n > 0 ? "Rs. " + Math.round(n).toLocaleString("en-US") : "Ask price");
export type { Brand };
