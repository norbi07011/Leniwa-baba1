import { MenuCategory, Review } from './types';

export const RESTAURANT_PHONE = "+31644562722";
export const RESTAURANT_PHONE_INTL = "31644562722";
export const FACEBOOK_URL = "https://www.facebook.com/share/1LKKmRgLA1/";
export const GOOGLE_REVIEWS_URL = "https://share.google/xASWsAlylptATLTxL";

export const MENU_DATA: MenuCategory[] = [
  {
    category: 'category_soups',
    items: [
      { name: 'zurek_slaski', description: 'zurek_slaski_desc', imageId: 1 },
      { name: 'rosol_kury', description: 'rosol_kury_desc', imageId: 2 },
      { name: 'rosol_kaczki', description: 'rosol_kaczki_desc', imageId: 3 },
      { name: 'domowa_ogorkowa', description: 'domowa_ogorkowa_desc', imageId: 4 },
      { name: 'barszcz_czerwony', description: 'barszcz_czerwony_desc', imageId: 5 },
      { name: 'barszcz_czerwony_krokiet', description: 'barszcz_czerwony_krokiet_desc', imageId: 6 },
      { name: 'barszcz_czerwony_slaski', description: 'barszcz_czerwony_slaski_desc', imageId: 7 },
      { name: 'kapusnica_slaska', description: 'kapusnica_slaska_desc', imageId: 8 },
      { name: 'stroganow', description: 'stroganow_desc', imageId: 9 },
    ],
  },
  {
    category: 'category_main_courses',
    items: [
      { name: 'schabowy', description: 'schabowy_desc', imageId: 10 },
      { name: 'piers_kurczaka_schabowy', description: 'piers_kurczaka_schabowy_desc', imageId: 11 },
      { name: 'placek_wegiersku', description: 'placek_wegiersku_desc', imageId: 12 },
      { name: 'rolada_slaska', description: 'rolada_slaska_desc', imageId: 13 },
      { name: 'karminadel', description: 'karminadel_desc', imageId: 14 },
      { name: 'bryzol', description: 'bryzol_desc', imageId: 15 },
      { name: 'rumsztuk', description: 'rumsztuk_desc', imageId: 16 },
      { name: 'golabki', description: 'golabki_desc', imageId: 17 },
      { name: 'bigos', description: 'bigos_desc', imageId: 18 },
      { name: 'kopytka', description: 'kopytka_desc', imageId: 19 },
      { name: 'golonko_piwie', description: 'golonko_piwie_desc', imageId: 20 },
      { name: 'kotlet_szwajcarski', description: 'kotlet_szwajcarski_desc', imageId: 21 },
      { name: 'karkowka_sosie', description: 'karkowka_sosie_desc', imageId: 22 },
      { name: 'watrobka_cebulka', description: 'watrobka_cebulka_desc', imageId: 23 },
    ],
  },
  {
    category: 'category_dumplings',
    items: [
      { name: 'pierogi_ruskie', description: 'pierogi_ruskie_desc', imageId: 24 },
      { name: 'pierogi_miesem', description: 'pierogi_miesem_desc', imageId: 25 },
      { name: 'pierogi_kapusta_grzybami', description: 'pierogi_kapusta_grzybami_desc', imageId: 26 },
      { name: 'pierogi_bryndza_szpinakiem', description: 'pierogi_bryndza_szpinakiem_desc', imageId: 27 },
    ],
  },
  {
    category: 'category_desserts',
    items: [
      { name: 'szarlotka', description: 'szarlotka_desc', imageId: 28 }, 
      { name: 'sernik', description: 'sernik_desc', imageId: 29 }, 
      { name: 'paczki', description: 'paczki_desc', imageId: 30 }
    ],
  },
  {
    category: 'category_drinks',
    items: [
      { name: 'herbata_cytryna', description: 'herbata_cytryna_desc', imageId: 31 },
      { name: 'kawa', description: 'kawa_desc', imageId: 32 },
      { name: 'kompot_domowy', description: 'kompot_domowy_desc', imageId: 33 },
      { name: 'woda_mineralna', description: 'woda_mineralna_desc', imageId: 34 },
      { name: 'piwo_lane', description: 'piwo_lane_desc', imageId: 35 },
    ],
  },
];


export const MOCK_REVIEWS: Review[] = [
    {
        author: "Jan Kowalski",
        text: "Niesamowite jedzenie, jak u mamy! Żurek i pierogi to mistrzostwo świata. Na pewno wrócę!",
        rating: 5,
    },
    {
        author: "Anna Schmidt",
        text: "Sehr gemütliche Atmosphäre und authentisches polnisches Essen. Der Service war ausgezeichnet. Empfehlenswert!",
        rating: 5,
    },
    {
        author: "John Smith",
        text: "A true taste of Poland in the heart of the Netherlands. The 'schabowy' was huge and delicious. Great value for money.",
        rating: 4,
    },
    {
        author: "Zuzana Nováková",
        text: "Skvelá reštaurácia! Cítila som sa ako doma. Obsluha bola veľmi milá a jedlo fantastické. Odporúčam každému.",
        rating: 5,
    },
    {
        author: "Fatima Yılmaz",
        text: "Harika bir deneyimdi. Polonya yemeklerini ilk defa denedim ve bayıldım. Mekan çok şık ve temizdi.",
        rating: 4,
    },
];

export interface Employee {
  name: string;
  roleKey: string;
  bioKey: string;
  imageId: number;
}

export const EMPLOYEES: Employee[] = [
  { name: "Anna Kowalska", roleKey: 'role_chef', bioKey: 'bio_chef_anna', imageId: 101 },
  { name: "Piotr Zieliński", roleKey: 'role_manager', bioKey: 'bio_manager_piotr', imageId: 102 },
  { name: "Katarzyna Nowak", roleKey: 'role_waitress', bioKey: 'bio_waitress_katarzyna', imageId: 103 },
  { name: "Tomasz Wójcik", roleKey: 'role_bartender', bioKey: 'bio_bartender_tomasz', imageId: 104 },
];
