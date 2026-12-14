/** Real dog-walking photos, free to use under the Unsplash License. Credited wherever they appear. */
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80`;

export const photos = {
  hero: { src: u("1704770064081-07d189b95b10"), alt: "A man walking a black dog on a lead", by: "Paul Esch-Laurent" },
  leash: { src: u("1698522279590-06b2d5a0ac98"), alt: "Close-up of a hand holding a dog's lead on a walk", by: "Megan Dujardin" },
  beach: { src: u("1737648405171-27e6c3499c52"), alt: "A corgi on a lead walking along a beach", by: "Amanda Yum" },
  park: { src: u("1714586904898-54ed1bdf4c17"), alt: "A couple walking a golden retriever", by: "Edgar Pimenta" },
};
