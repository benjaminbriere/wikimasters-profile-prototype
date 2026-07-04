export const images = {
  rose: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Blackpink_Ros%C3%A9_Rimowa_2.jpg/330px-Blackpink_Ros%C3%A9_Rimowa_2.jpg',
  jennie: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Jennie_2026_GDA_1.jpg/330px-Jennie_2026_GDA_1.jpg',
  jisoo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Signature_of_Jisoo.svg/330px-Signature_of_Jisoo.svg.png',
  lisa: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Lisa_at_BVLGARI%27s_Polychroma_Collection_fashion_show%2C_19_May_2025_03.png/330px-Lisa_at_BVLGARI%27s_Polychroma_Collection_fashion_show%2C_19_May_2025_03.png',
  blackpink: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/20240809_Blackpink_Pink_Carpet_09.png/1280px-20240809_Blackpink_Pink_Carpet_09.png',
  itzy: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/251110_ITZY.png/330px-251110_ITZY.png',
  hearts: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Hearts2Hearts_250515.jpg/330px-Hearts2Hearts_250515.jpg',
  dreamcatcher: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/190426_%EB%93%9C%EB%A6%BC%EC%BA%90%EC%B3%90_%EC%86%A1%EB%8F%84_%EB%B6%88%EA%BD%83%EC%B6%95%EC%A0%9C.jpg/330px-190426_%EB%93%9C%EB%A6%BC%EC%BA%90%EC%B3%90_%EC%86%A1%EB%8F%84_%EB%B6%88%EA%BD%83%EC%B6%95%EC%A0%9C.jpg',
  ive: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/2023_MMA_IVE.jpg/330px-2023_MMA_IVE.jpg',
  wonyoung: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/2023_MMA_IVE_Wonyoung_1.jpg/330px-2023_MMA_IVE_Wonyoung_1.jpg',
}

export const cards = [
  { id: 1, name: 'Rosé (chanteuse)', desc: 'chanteuse, parolière et danseuse coréo-néo-zélandaise', rarity: 'UR', attack: '8 485', shield: '6 132', image: images.rose },
  { id: 2, name: 'Kim Jennie', desc: 'rappeuse sud-coréenne', rarity: 'UR', attack: '8 385', shield: '4 352', image: images.jennie },
  { id: 3, name: 'Kim Ji-soo', desc: 'chanteuse et actrice sud-coréenne', rarity: 'UR', attack: '8 455', shield: '4 352', image: images.jisoo },
  { id: 4, name: 'Lisa (rappeuse)', desc: 'rappeuse, chanteuse et danseuse thaïlandaise', rarity: 'UR', attack: '8 872', shield: '8 352', image: images.lisa },
]

export const groups = [
  { id: 'blackpink', title: 'Blackpink 💜💗', cards: [images.blackpink, images.rose, images.jennie, images.lisa] },
  { id: 'groups', title: 'Groupes', cards: [images.itzy, images.hearts, images.dreamcatcher, images.ive] },
]

export const bannerOptions = [
  { id: 'blackpink', label: 'Blackpink', image: images.blackpink },
  { id: 'rose', label: 'Rosé', image: images.rose },
  { id: 'ive', label: 'IVE', image: images.ive },
  { id: 'wonyoung', label: 'Jang Won-young', image: images.wonyoung },
]

export const themes = [
  { id: 'mint', color: '#35dfa5' },
  { id: 'pink', color: '#ee6f9d' },
  { id: 'violet', color: '#ad78ed' },
  { id: 'blue', color: '#79a8ed' },
  { id: 'gold', color: '#f4ba58' },
]

export const navItems = ['Paquets', 'Collection', 'Échanges', 'Marché', 'Profil', 'Toutes les cartes', 'Guilde', 'Amis', 'Messages', 'Bataille', 'Succès', 'Concours', 'Classement', 'Paramètres']
