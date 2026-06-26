export interface BibleCharacter {
  id: string;
  name: string;
  title: string;
  tagline: string;
  emoji: string;
  bgColor: string;         // e.g., 'from-amber-400 to-orange-500'
  bgLight: string;         // e.g., 'bg-amber-50'
  borderColors: string;    // e.g., 'border-amber-200'
  textColor: string;       // e.g., 'text-amber-700'
  glowColor: string;       // e.g., 'shadow-amber-200'
  cheerBubble: string[];   // Speech bubble options when spinning
  winBubble: string;       // Speech bubble when someone is selected
  specialEffect: 
    | 'sling' 
    | 'ark' 
    | 'sea' 
    | 'lion' 
    | 'whale' 
    | 'crown' 
    | 'coat' 
    | 'muscle' 
    | 'palm' 
    | 'harvest' 
    | 'heart' 
    | 'water' 
    | 'prayer' 
    | 'flower' 
    | 'tambourine' 
    | 'rope';
  gender: 'boy' | 'girl';
}

export const BIBLE_CHARACTERS: BibleCharacter[] = [
  // MALE HEROES (7)
  {
    id: 'david',
    name: '다윗',
    title: '용감한 양치기 소년',
    tagline: '돌멩이 하나와 믿음으로 골리앗을 이겼어요!',
    emoji: '👦',
    bgColor: 'from-amber-400 to-orange-500',
    bgLight: 'bg-amber-50',
    borderColors: 'border-amber-200 text-amber-800',
    textColor: 'text-amber-700',
    glowColor: 'shadow-amber-200',
    cheerBubble: [
      '하나님이 함께하시면 아무리 큰 거인도 무섭지 않아!',
      '내 물맷돌을 받아라! 슝~',
      '믿음으로 용기를 내서 도전해보자!'
    ],
    winBubble: '우와! 하나님이 선택하신 오늘의 주인공은 바로 너야! 멋진 발표 부탁해! ⭐️',
    specialEffect: 'sling',
    gender: 'boy'
  },
  {
    id: 'noah',
    name: '노아',
    title: '방주를 지은 믿음의 할아버지',
    tagline: '뚝딱뚝딱! 오랜 시간 방주를 지어 생명을 구했어요!',
    emoji: '👴',
    bgColor: 'from-emerald-400 to-teal-500',
    bgLight: 'bg-emerald-50',
    borderColors: 'border-emerald-200 text-emerald-800',
    textColor: 'text-emerald-700',
    glowColor: 'shadow-emerald-200',
    cheerBubble: [
      '비가 오기 전에 뚝딱뚝딱! 방주를 함께 지어볼까?',
      '비둘기가 평화의 올리브 잎을 물고 왔구나! 🕊️',
      '하나님의 약속인 아름다운 무지개를 바라봐!'
    ],
    winBubble: '방주에 탑승할 오늘의 주인공이 정해졌어! 약속을 지키는 멋진 발표를 기대할게! 🌈',
    specialEffect: 'ark',
    gender: 'boy'
  },
  {
    id: 'moses',
    name: '모세',
    title: '홍해를 가른 위대한 지도자',
    tagline: '지팡이를 들자 거대한 홍해 바다가 갈라졌어요!',
    emoji: '👨‍🦳',
    bgColor: 'from-blue-400 to-indigo-500',
    bgLight: 'bg-blue-50',
    borderColors: 'border-blue-200 text-blue-800',
    textColor: 'text-blue-700',
    glowColor: 'shadow-blue-200',
    cheerBubble: [
      '홍해야 갈라져라! 🌊 촤아악!',
      '지팡이를 든 내 손을 봐, 하나님이 길을 내어 주신단다!',
      '약속의 땅을 향해 한 걸음씩 씩씩하게 출발!'
    ],
    winBubble: '바다가 갈라지듯 당당하게 걸어 나와 발표할 오늘의 대장은 바로 너야! 🌊',
    specialEffect: 'sea',
    gender: 'boy'
  },
  {
    id: 'daniel',
    name: '다니엘',
    title: '사자굴 속 기도의 용사',
    tagline: '무서운 사자굴에서도 기도로 지켜주심을 받았어요!',
    emoji: '🧑',
    bgColor: 'from-yellow-400 to-amber-500',
    bgLight: 'bg-yellow-50',
    borderColors: 'border-yellow-200 text-yellow-800',
    textColor: 'text-yellow-700',
    glowColor: 'shadow-yellow-200',
    cheerBubble: [
      '어흥! 무서운 사자들도 내 기도 앞에서는 순한 양이 되지!',
      '하루에 세 번, 기도로 하트를 뿅뿅 채워볼까? ❤️',
      '믿음을 지키면 천사가 나를 꼭 감싸안아줘!'
    ],
    winBubble: '사자들도 반한 최고의 용기! 오늘의 발표자로 너를 임명한다! 축하해! 👏',
    specialEffect: 'lion',
    gender: 'boy'
  },
  {
    id: 'joseph',
    name: '요셉',
    title: '꿈쟁이 국무총리',
    tagline: '예쁜 무지개 옷을 입고 멋진 꿈을 꾸어 총리가 되었어요!',
    emoji: '🧥',
    bgColor: 'from-indigo-400 to-purple-500',
    bgLight: 'bg-indigo-50',
    borderColors: 'border-indigo-200 text-indigo-800',
    textColor: 'text-indigo-700',
    glowColor: 'shadow-indigo-200',
    cheerBubble: [
      '알록달록 나의 예쁜 채색옷을 구경해봐! 🌈',
      '어려운 일도 하나님이 알록달록 멋진 꿈으로 바꾸어 주실 거야!',
      '하늘의 해와 달과 열한 별이 반짝이는 꿈을 꾸었어요!'
    ],
    winBubble: '무지개처럼 찬란하고 재미있는 발표를 들려줄 최고의 주인공입니다! 🧥',
    specialEffect: 'coat',
    gender: 'boy'
  },
  {
    id: 'jonah',
    name: '요나',
    title: '물고기 배 속 모험가',
    tagline: '큰 물고기 배 속에서 뉘우치고 구원을 받았어요!',
    emoji: '🐳',
    bgColor: 'from-sky-400 to-cyan-500',
    bgLight: 'bg-sky-50',
    borderColors: 'border-sky-200 text-sky-800',
    textColor: 'text-sky-700',
    glowColor: 'shadow-sky-200',
    cheerBubble: [
      '물고기 배 속은 생각보다 넓고 신기해! 물방울 퐁퐁! 🫧',
      '하나님의 말씀을 잘 들으면 늘 안전한 길로 갈 수 있어요!',
      '고래야, 나를 저 육지에 퉤! 하고 안전하게 내보내주렴!'
    ],
    winBubble: '물고기 배 속을 뚫고 나올 만큼 신나고 씩씩한 목소리로 발표해볼까? 🐳',
    specialEffect: 'whale',
    gender: 'boy'
  },
  {
    id: 'samson',
    name: '삼손',
    title: '용감무쌍 천하장사',
    tagline: '무시무시한 힘으로 사람들을 힘껏 도왔어요!',
    emoji: '💪',
    bgColor: 'from-orange-400 to-red-500',
    bgLight: 'bg-orange-50',
    borderColors: 'border-orange-200 text-orange-800',
    textColor: 'text-orange-700',
    glowColor: 'shadow-orange-200',
    cheerBubble: [
      '으랏차차! 하나님이 주신 엄청난 힘이 솟아나요! 🏋️',
      '이 힘으로 세상의 아프고 약한 친구들을 도울 거야!',
      '어떤 무거운 고민도 기도로 번쩍 들 수 있단다!'
    ],
    winBubble: '삼손 장군처럼 기운차고 씩씩한 목소리로 신나게 말해볼까? 화이팅! 💥',
    specialEffect: 'muscle',
    gender: 'boy'
  },

  // FEMALE HEROES (9)
  {
    id: 'esther',
    name: '에스더',
    title: '나라를 구한 지혜로운 왕비',
    tagline: '죽으면 죽으리이다! 용기와 지혜로 사람들을 살렸어요!',
    emoji: '👸',
    bgColor: 'from-pink-400 to-rose-500',
    bgLight: 'bg-pink-50',
    borderColors: 'border-pink-200 text-pink-800',
    textColor: 'text-pink-700',
    glowColor: 'shadow-pink-200',
    cheerBubble: [
      '용기란 무서워도 해야 할 일을 당당히 해내는 거래!',
      '별처럼 빛나는 반짝반짝 믿음의 눈동자! ✨',
      '우리를 위해 다 같이 지혜를 모아볼까?'
    ],
    winBubble: '에스더 왕비처럼 눈부시게 빛나는 지혜를 보여줄 오늘의 발표자입니다! 👑',
    specialEffect: 'crown',
    gender: 'girl'
  },
  {
    id: 'deborah',
    name: '드보라',
    title: '용기백배 지혜로운 사사',
    tagline: '백성들을 공평하게 재판하고 나라를 당당히 구했어요!',
    emoji: '👩‍⚖️',
    bgColor: 'from-amber-300 to-yellow-500',
    bgLight: 'bg-amber-50/70',
    borderColors: 'border-amber-200 text-amber-800',
    textColor: 'text-amber-700',
    glowColor: 'shadow-amber-100',
    cheerBubble: [
      '대추야자나무 아래에서 지혜롭게 판결을 내려요! 🌴',
      '하나님의 용기가 우리 마음에 가득 흘러넘친단다!',
      '용감하게 힘을 모아 다 함께 승리하러 가볼까?'
    ],
    winBubble: '드보라 사사처럼 용기백배 당당하게 한 걸음 나와 발표해 볼까요? 화이팅! 💥',
    specialEffect: 'palm',
    gender: 'girl'
  },
  {
    id: 'ruth',
    name: '룻',
    title: '성실하고 착한 며느리',
    tagline: '정성껏 시어머니를 모시고 이삭을 주우며 성실하게 살았어요!',
    emoji: '👩‍🌾',
    bgColor: 'from-purple-400 to-violet-500',
    bgLight: 'bg-purple-50',
    borderColors: 'border-purple-200 text-purple-800',
    textColor: 'text-purple-700',
    glowColor: 'shadow-purple-200',
    cheerBubble: [
      '밭에서 알알이 소중한 이삭을 성실하게 주워요! 🌾',
      '언제 어디서든 서로를 돌보며 따뜻하게 지내요!',
      '착한 마음과 예쁜 정성이 모여 큰 기쁨이 된단다!'
    ],
    winBubble: '성실하고 따뜻한 마음이 가득 담긴 멋진 발표를 들려줄 오늘의 주인공입니다! 🌾',
    specialEffect: 'harvest',
    gender: 'girl'
  },
  {
    id: 'mary',
    name: '마리아',
    title: '예수님을 돌본 사랑의 마리아',
    tagline: '아름다운 믿음과 큰 사랑으로 아기 예수님을 길렀어요!',
    emoji: '👩‍🍼',
    bgColor: 'from-sky-300 to-blue-400',
    bgLight: 'bg-sky-50',
    borderColors: 'border-sky-200 text-sky-800',
    textColor: 'text-sky-700',
    glowColor: 'shadow-sky-100',
    cheerBubble: [
      '사랑을 담아 아기 예수님을 소중하게 보살펴요! ❤️',
      '하나님의 사랑이 언제나 우리를 꼭 안아주고 계신단다!',
      '우리 마음속에 반짝이는 천사의 예쁜 별빛을 담아봐요! ✨'
    ],
    winBubble: '사랑과 순종이 넘치는 고운 목소리로 기쁘게 발표해 볼 친구를 불러요! 👼',
    specialEffect: 'heart',
    gender: 'girl'
  },
  {
    id: 'rebecca',
    name: '리브가',
    title: '친절하고 상냥한 리브가',
    tagline: '낙타들에게 물을 가득 대접한 배려심 깊은 소녀예요!',
    emoji: '🍯',
    bgColor: 'from-teal-300 to-emerald-400',
    bgLight: 'bg-teal-50',
    borderColors: 'border-teal-200 text-teal-800',
    textColor: 'text-teal-700',
    glowColor: 'shadow-teal-100',
    cheerBubble: [
      '목마른 낙타 친구들아, 시원한 우물물을 가득 마시렴! 🐫',
      '지치고 땀 흘리는 다른 사람을 먼저 돕는 예쁜 마음!',
      '우물가의 친절은 언제나 큰 행복으로 돌아와요!'
    ],
    winBubble: '리브가처럼 사려 깊고 따스한 목소리로 모두의 귀를 시원하게 해 줄 친구입니다! 🍯',
    specialEffect: 'water',
    gender: 'girl'
  },
  {
    id: 'hanna',
    name: '한나',
    title: '기도로 약속을 이룬 한나',
    tagline: '마음을 쏟아 간절히 기도하고 선물을 받았어요!',
    emoji: '🙏',
    bgColor: 'from-rose-300 to-pink-400',
    bgLight: 'bg-rose-50',
    borderColors: 'border-rose-200 text-rose-800',
    textColor: 'text-rose-700',
    glowColor: 'shadow-rose-100',
    cheerBubble: [
      '두 손을 모아 간절하게 드리는 기도는 꼭 닿는단다! 🙏',
      '슬픔도 걱정도 가만히 털어놓으면 마음에 쏙 평안이 찾아와.',
      '소중한 기도의 아기 사무엘이 쌔근쌔근 잠들었어요.'
    ],
    winBubble: '정성 가득한 기도의 주인공처럼, 믿음의 발표를 들려줄 소중한 친구를 만나봐요! 🕊️',
    specialEffect: 'prayer',
    gender: 'girl'
  },
  {
    id: 'sarah',
    name: '사라',
    title: '웃음꽃 가득한 기쁨의 사라',
    tagline: '하나님의 축복으로 가장 밝고 즐거운 웃음꽃을 피웠어요!',
    emoji: '🌸',
    bgColor: 'from-amber-200 to-orange-400',
    bgLight: 'bg-amber-50/50',
    borderColors: 'border-amber-200 text-amber-800',
    textColor: 'text-amber-700',
    glowColor: 'shadow-amber-100',
    cheerBubble: [
      '하하호호! 하나님이 내게 커다란 웃음을 선물해주셨어! 😄',
      '기쁜 마음이 모이면 세상에서 가장 아름다운 축제가 되지!',
      '모두 함께 깔깔깔 신나게 웃으며 하루를 가득 채워볼까?'
    ],
    winBubble: '사라 할머니처럼 듣는 모든 사람에게 큰 웃음과 행복을 나눠줄 멋진 발표자입니다! 🌸',
    specialEffect: 'flower',
    gender: 'girl'
  },
  {
    id: 'miriam',
    name: '미리암',
    title: '소고를 든 찬양의 미리암',
    tagline: '춤추고 찬양하며 감사의 노래를 가득 울렸어요!',
    emoji: '🥁',
    bgColor: 'from-fuchsia-300 to-pink-500',
    bgLight: 'bg-fuchsia-50',
    borderColors: 'border-fuchsia-200 text-fuchsia-800',
    textColor: 'text-fuchsia-700',
    glowColor: 'shadow-fuchsia-100',
    cheerBubble: [
      '소고를 둥둥 치며 기쁨의 춤을 가볍게 추어라! 💃',
      '우리를 가로막던 파도도 춤과 노래 속에서 사르르 녹아내려요!',
      '신나는 멜로디에 맞춰 마음을 다해 하나님을 노래하자!'
    ],
    winBubble: '미리암의 신나는 악기 연주처럼 통통 튀고 리듬감 가득하게 발표할 주인공입니다! 🥁',
    specialEffect: 'tambourine',
    gender: 'girl'
  },
  {
    id: 'rahab',
    name: '라합',
    title: '붉은 줄 믿음의 라합',
    tagline: '창문에 붉은 리본을 매달아 가족들을 용감히 지켰어요!',
    emoji: '🎗️',
    bgColor: 'from-red-400 to-rose-600',
    bgLight: 'bg-red-50',
    borderColors: 'border-red-200 text-red-800',
    textColor: 'text-red-700',
    glowColor: 'shadow-red-200',
    cheerBubble: [
      '창문에 붉은 리본을 예쁘게 매어 펄럭이고 있어! 🎗️',
      '굳센 약속은 흔들리지 않는 튼튼한 동아줄과 같아!',
      '두려운 상황 속에서도 씩씩하게 믿음을 딱 지켜내는 거야!'
    ],
    winBubble: '붉은 줄처럼 강하고 용기 있게, 씩씩한 목소리로 발표해 줄 멋진 어린이입니다! 🎗️',
    specialEffect: 'rope',
    gender: 'girl'
  }
];
