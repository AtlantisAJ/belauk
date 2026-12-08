export type LotCategory =
  | "legkovye"
  | "avarijnye"
  | "gruzovye"
  | "spec"
  | "oborudovanie";

export type LotStatus = "live" | "ending" | "scheduled" | "sold";

export type LotSpec = {
  year: number;
  make: string;
  model: string;
  vin?: string;
  fuel: string;
  mileage: number;
  engineCc?: number;
  transmission: string;
  drive: string;
  color?: string;
};

export type Bid = {
  id: string;
  amount: number;
  bidder: string;
  at: string;
};

export type Lot = {
  id: string;
  slug: string;
  title: string;
  lotNumber: number;
  category: LotCategory;
  location: string;
  status: LotStatus;
  currentBid: number;
  bidStep: number;
  bidsCount: number;
  startsAt: string;
  endsAt: string;
  images: string[];
  specs: LotSpec;
  options: string[];
  description: string[];
  sellerNote?: string;
  damaged?: boolean;
  featured?: boolean;
  bids: Bid[];
};

export const categories: { id: LotCategory | "all"; label: string }[] = [
  { id: "all", label: "Все лоты" },
  { id: "legkovye", label: "Легковые" },
  { id: "avarijnye", label: "Аварийные" },
  { id: "gruzovye", label: "Грузовые" },
  { id: "spec", label: "Спецтехника" },
  { id: "oborudovanie", label: "Оборудование" },
];

export const categoryLabels: Record<LotCategory, string> = {
  legkovye: "Легковые автомобили",
  avarijnye: "Аварийные автомобили",
  gruzovye: "Грузовые автомобили",
  spec: "Строительная / спецтехника",
  oborudovanie: "Оборудование",
};

/** Fixed demo clock (Minsk) so Cache Components can prerender. */
const DEMO_NOW = Date.parse("2026-12-08T12:00:00+03:00");

function atHours(hours: number): string {
  return new Date(DEMO_NOW + hours * 3_600_000).toISOString();
}

export const lots: Lot[] = [

  {
    id: "1",
    slug: "1994-mashina-vakuumnaya-scania-p113-hl",
    title: "1994 Машина вакуумная SCANIA P113 HL",
    lotNumber: 196180,
    category: "spec",
    location: "Минский район",
    status: "live",
    currentBid: 40001,
    bidStep: 200,
    bidsCount: 16,
    startsAt: atHours(-48),
    endsAt: atHours(20),
    featured: true,
    images: [
      "https://belauction.by/wp-content/uploads/2026/11/20261125_152621.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/20261125_152624.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/20261125_152627.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/20261125_152644.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/20261125_152655.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/20261125_152704.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/20261125_152710.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/20261125_152719.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/20261125_152730.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/20261125_152735.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/20261125_152737.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/20261125_152741.jpg",
    ],
    specs: {
      year: 1994,
      make: "SCANIA",
      model: "P113 HL",
      vin: "YS2PH************",
      fuel: "Дизель",
      mileage: 399928,
      engineCc: 11020,
      transmission: "Механика",
      drive: "Задний",
    },
    options: [
    ],
    description: [
      "Лот с площадки БелАукцион: 1994 Машина вакуумная SCANIA P113 HL. Осмотр на площадке.",
    ],
    bids: [
      {
        id: "b1",
        amount: 40001,
        bidder: "Участник ••11",
        at: atHours(-2),
      },
      {
        id: "b2",
        amount: 39401,
        bidder: "Участник ••21",
        at: atHours(-7),
      },
    ],
  },
  {
    id: "2",
    slug: "2024-baic-u5-plus-27",
    title: "2024 BAIC U5 Plus",
    lotNumber: 19625,
    category: "legkovye",
    location: "Минск",
    status: "live",
    currentBid: 10000,
    bidStep: 100,
    bidsCount: 4,
    startsAt: atHours(-48),
    endsAt: atHours(30),
    featured: true,
    images: [
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_114633366.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_114639423.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_114649676.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_114658324.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_114713533.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_114727707.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_114735191.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_114746391.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_114757439.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_114808331.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_114812418.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_114816981.jpg",
    ],
    specs: {
      year: 2024,
      make: "BAIC",
      model: "U5 Plus",
      vin: "XWDCL************",
      fuel: "Бензин",
      mileage: 94569,
      engineCc: 1499,
      transmission: "Механика",
      drive: "Передний",
    },
    options: [
    ],
    description: [
      "Лот с площадки БелАукцион: 2024 BAIC U5 Plus. Осмотр на площадке.",
    ],
    bids: [
      {
        id: "b1",
        amount: 10000,
        bidder: "Участник ••12",
        at: atHours(-2),
      },
      {
        id: "b2",
        amount: 9700,
        bidder: "Участник ••22",
        at: atHours(-7),
      },
    ],
  },
  {
    id: "3",
    slug: "2019-mercedes-benz-e200d-3",
    title: "2019 Mercedes-Benz E200d",
    lotNumber: 19598,
    category: "legkovye",
    location: "Минск",
    status: "live",
    currentBid: 38101,
    bidStep: 200,
    bidsCount: 15,
    startsAt: atHours(-48),
    endsAt: atHours(38),
    featured: true,
    images: [
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261113_131713986.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261113_131720636.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261113_131732096.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261113_131747231.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261113_131803834.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261113_131818049.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261113_131825990.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261113_131838060.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261113_131900220.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261113_131915638.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261113_131919870.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261113_131928870.jpg",
    ],
    specs: {
      year: 2019,
      make: "Mercedes-Benz",
      model: "E 200 d",
      vin: "WDD21************",
      fuel: "Дизель",
      mileage: 498051,
      engineCc: 1597,
      transmission: "Автомат",
      drive: "Задний",
    },
    options: [
    ],
    description: [
      "Лот с площадки БелАукцион: 2019 Mercedes-Benz E200d. Осмотр на площадке.",
    ],
    bids: [
      {
        id: "b1",
        amount: 38101,
        bidder: "Участник ••13",
        at: atHours(-2),
      },
      {
        id: "b2",
        amount: 37501,
        bidder: "Участник ••23",
        at: atHours(-7),
      },
    ],
  },
  {
    id: "4",
    slug: "2025-geely-coolray",
    title: "2025 Geely Coolray",
    lotNumber: 19618,
    category: "avarijnye",
    location: "Минск",
    status: "live",
    currentBid: 7701,
    bidStep: 100,
    bidsCount: 3,
    startsAt: atHours(-48),
    endsAt: atHours(50),
    featured: true,
    damaged: true,
    images: [
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261125_113835898.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261125_113842797.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261125_113852165.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261125_113907304.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261125_114100884.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261125_114152042.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261125_114158830.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261125_114208724.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261125_114216461.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261125_114224053.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261125_114242941.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261125_114247047.jpg",
    ],
    specs: {
      year: 2025,
      make: "Geely",
      model: "Coolray",
      vin: "Y4K86************",
      fuel: "Бензин",
      mileage: 31414,
      engineCc: 1477,
      transmission: "Роботизированная механика",
      drive: "Передний",
    },
    options: [
    ],
    description: [
      "Лот с площадки БелАукцион: 2025 Geely Coolray. Осмотр на площадке.",
    ],
    bids: [
      {
        id: "b1",
        amount: 7701,
        bidder: "Участник ••14",
        at: atHours(-2),
      },
    ],
  },
  {
    id: "5",
    slug: "2023-geely-emgrand-gaz-benzin-20",
    title: "2023 Geely Emgrand (газ/бензин)",
    lotNumber: 19617,
    category: "legkovye",
    location: "Минск",
    status: "live",
    currentBid: 10000,
    bidStep: 100,
    bidsCount: 4,
    startsAt: atHours(-48),
    endsAt: atHours(70),
    featured: true,
    images: [
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_110823636.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_110829833.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_110844199.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_110933941.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_110933942.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_110948428.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_110956593.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_111007072.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_111018707.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_111046777.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_111051693.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_111057715.jpg",
    ],
    specs: {
      year: 2023,
      make: "Geely",
      model: "Emgrand",
      vin: "Y4K88************",
      fuel: "Бензин-газ",
      mileage: 386592,
      engineCc: 1499,
      transmission: "Механика",
      drive: "Передний",
    },
    options: [
    ],
    description: [
      "Лот с площадки БелАукцион: 2023 Geely Emgrand (газ/бензин). Осмотр на площадке.",
    ],
    bids: [
      {
        id: "b1",
        amount: 10000,
        bidder: "Участник ••15",
        at: atHours(-2),
      },
      {
        id: "b2",
        amount: 9700,
        bidder: "Участник ••25",
        at: atHours(-7),
      },
    ],
  },
  {
    id: "6",
    slug: "2021-porsche-taycan-2",
    title: "2021 Porsche Taycan",
    lotNumber: 19590,
    category: "avarijnye",
    location: "Минск",
    status: "ending",
    currentBid: 80000,
    bidStep: 500,
    bidsCount: 28,
    startsAt: atHours(-48),
    endsAt: atHours(12),
    featured: true,
    damaged: true,
    images: [
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261105_141235816.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261105_141241123.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261105_141248706.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261105_141255565.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261105_141312413.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261105_141354505.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261105_141354506.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261105_141405761.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261105_141405762.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261105_141430964.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261105_141434746.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261105_141444344.jpg",
    ],
    specs: {
      year: 2021,
      make: "Porsche",
      model: "Taycan",
      vin: "WP0AA************",
      fuel: "Электро",
      mileage: 43328,
      transmission: "Автомат",
      drive: "Задний",
    },
    options: [
    ],
    description: [
      "Лот с площадки БелАукцион: 2021 Porsche Taycan. Осмотр на площадке.",
    ],
    bids: [
      {
        id: "b1",
        amount: 80000,
        bidder: "Участник ••16",
        at: atHours(-2),
      },
      {
        id: "b2",
        amount: 78500,
        bidder: "Участник ••26",
        at: atHours(-7),
      },
    ],
  },
  {
    id: "7",
    slug: "2015-vysokochastotnyj-pogruzhnoj-glubinnyj-vibrator-iren-38-5m-fue-1-042-200w-10",
    title: "2015 Высокочастотный погружной глубинный вибратор Iren 38 5m, Fue 1,042,200W",
    lotNumber: 198029,
    category: "oborudovanie",
    location: "Минск",
    status: "live",
    currentBid: 730,
    bidStep: 50,
    bidsCount: 0,
    startsAt: atHours(-48),
    endsAt: atHours(90),
    images: [
      "https://belauction.by/wp-content/uploads/2026/04/izobrazhenie_viber_2026-04-24_13-17-11-097.jpg",
      "https://belauction.by/wp-content/uploads/2026/04/izobrazhenie_viber_2026-04-24_13-17-11-255.jpg",
      "https://belauction.by/wp-content/uploads/2026/04/izobrazhenie_viber_2026-04-24_13-17-11-616.jpg",
      "https://belauction.by/wp-content/uploads/2026/04/izobrazhenie_viber_2026-04-24_13-17-12-042.jpg",
      "https://belauction.by/wp-content/uploads/2026/04/izobrazhenie_viber_2026-04-24_13-17-12-138.jpg",
      "https://belauction.by/wp-content/uploads/2026/04/izobrazhenie_viber_2026-04-24_13-17-12-225.jpg",
      "https://belauction.by/wp-content/uploads/2025/02/utilsb.jpg",
      "https://belauction.by/wp-content/uploads/2024/04/eu-limit.jpg",
      "https://belauction.by/wp-content/uploads/2024/04/moto-auction.jpg",
      "https://belauction.by/wp-content/uploads/2024/04/8373.jpg",
    ],
    specs: {
      year: 2015,
      make: "Высокочастотный",
      model: "погружной глубинный вибратор Iren 38 5m, Fue 1,042,200W",
      fuel: "—",
      mileage: 0,
      transmission: "—",
      drive: "—",
    },
    options: [
    ],
    description: [
      "Лот с площадки БелАукцион: 2015 Высокочастотный погружной глубинный вибратор Iren 38 5m, Fue 1,042,200W. Осмотр на площадке.",
    ],
    bids: [
    ],
  },
  {
    id: "8",
    slug: "2025-geely-okavango-flagship",
    title: "2025 Geely Okavango Flagship",
    lotNumber: 19623,
    category: "avarijnye",
    location: "Минск",
    status: "live",
    currentBid: 1501,
    bidStep: 50,
    bidsCount: 0,
    startsAt: atHours(-48),
    endsAt: atHours(100),
    damaged: true,
    images: [
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261203_071249156.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261203_071255076.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261203_071305073.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261203_071319765.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261203_071344456.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261203_071359245.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261203_071407629.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261203_071417008.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261203_071438232.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261203_071457171.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261203_071520261.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261203_071526971.jpg",
    ],
    specs: {
      year: 2025,
      make: "Geely",
      model: "Okavango",
      vin: "Y4K99************",
      fuel: "Бензин",
      mileage: 29111,
      engineCc: 2000,
      transmission: "Роботизированная механика",
      drive: "Передний",
    },
    options: [
    ],
    description: [
      "Лот с площадки БелАукцион: 2025 Geely Okavango Flagship. Осмотр на площадке.",
    ],
    bids: [
    ],
  },
  {
    id: "9",
    slug: "2025-mazda-ez-6-pure-electric-600-zhizun",
    title: "2025 Mazda EZ-6 Pure Electric 600 Zhizun",
    lotNumber: 19622,
    category: "avarijnye",
    location: "Минск",
    status: "live",
    currentBid: 22101,
    bidStep: 100,
    bidsCount: 8,
    startsAt: atHours(-48),
    endsAt: atHours(45),
    damaged: true,
    images: [
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_134751537.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_134805978.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_134820147.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_134834653.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_134940576.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_134957018.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_135016042.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_135030571.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_135051996.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_135057903.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_135102188.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_135108079.jpg",
    ],
    specs: {
      year: 2025,
      make: "Mazda",
      model: "EZ-6",
      vin: "LVRHD************",
      fuel: "Электро",
      mileage: 30354,
      transmission: "—",
      drive: "Задний",
    },
    options: [
    ],
    description: [
      "Лот с площадки БелАукцион: 2025 Mazda EZ-6 Pure Electric 600 Zhizun. Осмотр на площадке.",
    ],
    bids: [
      {
        id: "b1",
        amount: 22101,
        bidder: "Участник ••19",
        at: atHours(-2),
      },
      {
        id: "b2",
        amount: 21801,
        bidder: "Участник ••29",
        at: atHours(-7),
      },
    ],
  },
  {
    id: "10",
    slug: "2024-byd-e2-6",
    title: "2024 BYD E2",
    lotNumber: 19626,
    category: "legkovye",
    location: "Минск",
    status: "live",
    currentBid: 13001,
    bidStep: 100,
    bidsCount: 5,
    startsAt: atHours(-48),
    endsAt: atHours(55),
    images: [
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_121731423.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_121737007.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_121754347.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_121804705.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_121817349.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_121858468.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_121910364.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_121919958.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_121919959.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_121928299.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_121936220.jpg",
      "https://belauction.by/wp-content/uploads/2026/12/PXL_20261204_121943733.jpg",
    ],
    specs: {
      year: 2024,
      make: "BYD",
      model: "E2",
      vin: "LC0CE************",
      fuel: "Электро",
      mileage: 90420,
      transmission: "—",
      drive: "Передний",
    },
    options: [
    ],
    description: [
      "Лот с площадки БелАукцион: 2024 BYD E2. Осмотр на площадке.",
    ],
    bids: [
      {
        id: "b1",
        amount: 13001,
        bidder: "Участник ••20",
        at: atHours(-2),
      },
      {
        id: "b2",
        amount: 12701,
        bidder: "Участник ••30",
        at: atHours(-7),
      },
    ],
  },
  {
    id: "11",
    slug: "2020-lada-largus-cross",
    title: "2020 Lada Largus Cross",
    lotNumber: 19620,
    category: "avarijnye",
    location: "Минск",
    status: "live",
    currentBid: 1151,
    bidStep: 50,
    bidsCount: 0,
    startsAt: atHours(-48),
    endsAt: atHours(80),
    damaged: true,
    images: [
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_090704971.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_090711133.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_090723644.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_090732559.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_090756074.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_090806839.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_090812826.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_090820787.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_090828763.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_090847781.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_090852721.jpg",
      "https://belauction.by/wp-content/uploads/2026/11/PXL_20261126_090857668.jpg",
    ],
    specs: {
      year: 2020,
      make: "Lada",
      model: "Largus Cross",
      vin: "XTARS************",
      fuel: "Бензин",
      mileage: 142944,
      engineCc: 1596,
      transmission: "Механика",
      drive: "Передний",
    },
    options: [
    ],
    description: [
      "Лот с площадки БелАукцион: 2020 Lada Largus Cross. Осмотр на площадке.",
    ],
    bids: [
    ],
  },
  {
    id: "12",
    slug: "2020-renault-master-6",
    title: "2020 Renault Master",
    lotNumber: 19555,
    category: "legkovye",
    location: "Минск",
    status: "live",
    currentBid: 36000,
    bidStep: 200,
    bidsCount: 14,
    startsAt: atHours(-48),
    endsAt: atHours(28),
    images: [
      "https://belauction.by/wp-content/uploads/2026/09/PXL_20260923_130645010.jpg",
      "https://belauction.by/wp-content/uploads/2026/09/PXL_20260923_130659373.jpg",
      "https://belauction.by/wp-content/uploads/2026/09/PXL_20260923_131218445.jpg",
      "https://belauction.by/wp-content/uploads/2026/09/PXL_20260923_131225504.jpg",
      "https://belauction.by/wp-content/uploads/2026/09/PXL_20260923_131238541.jpg",
      "https://belauction.by/wp-content/uploads/2026/09/PXL_20260923_131301249.jpg",
      "https://belauction.by/wp-content/uploads/2026/09/PXL_20260923_131311407.jpg",
      "https://belauction.by/wp-content/uploads/2026/09/PXL_20260923_131326580.jpg",
      "https://belauction.by/wp-content/uploads/2026/09/PXL_20260923_131338423.jpg",
      "https://belauction.by/wp-content/uploads/2026/09/PXL_20260923_131355372.jpg",
      "https://belauction.by/wp-content/uploads/2026/09/PXL_20260923_131405020.jpg",
      "https://belauction.by/wp-content/uploads/2026/09/PXL_20260923_131407876.jpg",
    ],
    specs: {
      year: 2020,
      make: "Renault",
      model: "Master",
      vin: "VF1MA************",
      fuel: "Дизель",
      mileage: 775714,
      engineCc: 2299,
      transmission: "Механика",
      drive: "Передний",
    },
    options: [
    ],
    description: [
      "Лот с площадки БелАукцион: 2020 Renault Master. Осмотр на площадке.",
    ],
    bids: [
      {
        id: "b1",
        amount: 36000,
        bidder: "Участник ••22",
        at: atHours(-2),
      },
      {
        id: "b2",
        amount: 35400,
        bidder: "Участник ••32",
        at: atHours(-7),
      },
    ],
  },
];

export function getLotBySlug(slug: string): Lot | undefined {
  return lots.find((lot) => lot.slug === slug);
}

export function getFeaturedLots(): Lot[] {
  return lots.filter((lot) => lot.featured);
}

export function getRelatedLots(lot: Lot, limit = 3): Lot[] {
  return lots
    .filter((item) => item.id !== lot.id && item.category === lot.category)
    .slice(0, limit);
}

export function filterLots(params: {
  q?: string;
  category?: string;
  location?: string;
  damaged?: string;
  sort?: string;
}): Lot[] {
  const q = params.q?.trim().toLowerCase() ?? "";
  let result = lots.filter((lot) => {
    if (params.category && params.category !== "all" && lot.category !== params.category) {
      return false;
    }
    if (params.location && lot.location !== params.location) return false;
    if (params.damaged === "1" && !lot.damaged) return false;
    if (params.damaged === "0" && lot.damaged) return false;
    if (!q) return true;
    const haystack = [
      lot.title,
      lot.specs.make,
      lot.specs.model,
      lot.location,
      String(lot.lotNumber),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  switch (params.sort) {
    case "price-asc":
      result = [...result].sort((a, b) => a.currentBid - b.currentBid);
      break;
    case "price-desc":
      result = [...result].sort((a, b) => b.currentBid - a.currentBid);
      break;
    case "ending":
      result = [...result].sort((a, b) => Date.parse(a.endsAt) - Date.parse(b.endsAt));
      break;
    default:
      result = [...result].sort(
        (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
      );
  }

  return result;
}

export function getLocations(): string[] {
  return [...new Set(lots.map((lot) => lot.location))];
}

/** Client-only helper. Prefer `lot.status` in Server Components. */
export function getLotStatus(lot: Lot, nowMs: number): LotStatus {
  const starts = Date.parse(lot.startsAt);
  const ends = Date.parse(lot.endsAt);
  if (nowMs < starts) return "scheduled";
  if (nowMs > ends) return "sold";
  if (ends - nowMs < 6 * 60 * 60 * 1000) return "ending";
  return "live";
}

