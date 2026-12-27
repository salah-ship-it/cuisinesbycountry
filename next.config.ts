import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Blog posts are read from data/blog on the live site too (see src/lib/blog.ts).
  outputFileTracingIncludes: { "/**": ["./data/blog/**/*"] },
  async redirects() {
    // Recipes replaced with halal versions under a new address (Dec 2026).
    return [
      { source: "/cuisine/chinese/chinese-drinks/baijiu", destination: "/cuisine/chinese/chinese-drinks/suanmeitang", permanent: true },
      { source: "/cuisine/chinese/chinese-drinks/shaoxing-wine", destination: "/cuisine/chinese/chinese-drinks/winter-melon-tea", permanent: true },
      { source: "/cuisine/chinese/chinese-main-dishes/hong-shao-rou", destination: "/cuisine/chinese/chinese-main-dishes/hong-shao-niu-rou", permanent: true },
      { source: "/cuisine/chinese/chinese-main-dishes/sweet-sour-pork", destination: "/cuisine/chinese/chinese-main-dishes/sweet-sour-chicken", permanent: true },
      { source: "/cuisine/chinese/chinese-soups-stews/lotus-root-pork-soup", destination: "/cuisine/chinese/chinese-soups-stews/lotus-root-beef-soup", permanent: true },
      { source: "/cuisine/french/french-drinks/bordeaux-rouge", destination: "/cuisine/french/french-drinks/citron-presse", permanent: true },
      { source: "/cuisine/french/french-drinks/champagne", destination: "/cuisine/french/french-drinks/sirop-grenadine", permanent: true },
      { source: "/cuisine/french/french-drinks/cidre-breton", destination: "/cuisine/french/french-drinks/jus-de-pomme-petillant", permanent: true },
      { source: "/cuisine/french/french-drinks/grand-marnier", destination: "/cuisine/french/french-drinks/orange-pressee", permanent: true },
      { source: "/cuisine/french/french-drinks/kir-royale", destination: "/cuisine/french/french-drinks/citronnade", permanent: true },
      { source: "/cuisine/french/french-drinks/pastis", destination: "/cuisine/french/french-drinks/infusion-verveine", permanent: true },
      { source: "/cuisine/french/french-street-food/jambon-beurre", destination: "/cuisine/french/french-street-food/baguette-poulet-beurre", permanent: true },
      { source: "/cuisine/italian/italian-breakfast/toast-al-prosciutto", destination: "/cuisine/italian/italian-breakfast/toast-bresaola", permanent: true },
      { source: "/cuisine/italian/italian-drinks/aperol-spritz", destination: "/cuisine/italian/italian-drinks/spremuta-arancia", permanent: true },
      { source: "/cuisine/italian/italian-drinks/bellini", destination: "/cuisine/italian/italian-drinks/te-freddo-pesca", permanent: true },
      { source: "/cuisine/italian/italian-drinks/grappa", destination: "/cuisine/italian/italian-drinks/cioccolata-calda", permanent: true },
      { source: "/cuisine/italian/italian-drinks/limoncello", destination: "/cuisine/italian/italian-drinks/granita-limone", permanent: true },
      { source: "/cuisine/italian/italian-drinks/negroni", destination: "/cuisine/italian/italian-drinks/caffe-orzo", permanent: true },
      { source: "/cuisine/italian/italian-drinks/prosecco", destination: "/cuisine/italian/italian-drinks/spremuta-melograno", permanent: true },
      { source: "/cuisine/italian/italian-street-food/porchetta-sandwich", destination: "/cuisine/italian/italian-street-food/panino-arrosto-manzo", permanent: true },
      { source: "/cuisine/japanese/japanese-drinks/sake", destination: "/cuisine/japanese/japanese-drinks/yuzu-cha", permanent: true },
      { source: "/cuisine/japanese/japanese-drinks/umeshu", destination: "/cuisine/japanese/japanese-drinks/ume-juice", permanent: true },
      { source: "/cuisine/japanese/japanese-main-dishes/tonkatsu", destination: "/cuisine/japanese/japanese-main-dishes/chicken-katsu", permanent: true },
      { source: "/cuisine/japanese/japanese-soups-stews/tonjiru", destination: "/cuisine/japanese/japanese-soups-stews/torijiru", permanent: true },
      { source: "/cuisine/japanese/japanese-soups-stews/tonkotsu-ramen", destination: "/cuisine/japanese/japanese-soups-stews/tori-paitan-ramen", permanent: true },
      { source: "/cuisine/mexican/mexican-drinks/margarita", destination: "/cuisine/mexican/mexican-drinks/agua-de-limon-chia", permanent: true },
      { source: "/cuisine/mexican/mexican-drinks/mezcal", destination: "/cuisine/mexican/mexican-drinks/agua-de-pepino", permanent: true },
      { source: "/cuisine/mexican/mexican-drinks/michelada", destination: "/cuisine/mexican/mexican-drinks/agua-de-sandia", permanent: true },
      { source: "/cuisine/mexican/mexican-drinks/tepache", destination: "/cuisine/mexican/mexican-drinks/agua-de-pina", permanent: true },
      { source: "/cuisine/mexican/mexican-drinks/tequila-sunrise", destination: "/cuisine/mexican/mexican-drinks/cafe-de-olla", permanent: true },
      { source: "/cuisine/mexican/mexican-main-dishes/carnitas", destination: "/cuisine/mexican/mexican-main-dishes/barbacoa-de-borrego", permanent: true },
      { source: "/cuisine/mexican/mexican-main-dishes/cochinita-pibil", destination: "/cuisine/mexican/mexican-main-dishes/pollo-pibil", permanent: true },
      { source: "/cuisine/thai/thai-drinks/mekhong-whisky", destination: "/cuisine/thai/thai-drinks/nam-matoom", permanent: true },
      { source: "/cuisine/thai/thai-drinks/singha-beer", destination: "/cuisine/thai/thai-drinks/nam-krachiap", permanent: true },
      { source: "/cuisine/thai/thai-street-food/grilled-pork-skewers", destination: "/cuisine/thai/thai-street-food/gai-ping", permanent: true },
      { source: "/cuisine/thai/thai-street-food/isaan-sausage", destination: "/cuisine/thai/thai-street-food/neua-yang", permanent: true },
      { source: "/cuisine/turkish/turkish-drinks/boza", destination: "/cuisine/turkish/turkish-drinks/ihlamur", permanent: true },
      { source: "/cuisine/turkish/turkish-drinks/raki", destination: "/cuisine/turkish/turkish-drinks/kusburnu-cayi", permanent: true },
    ];
  },
};

export default nextConfig;
