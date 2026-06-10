// app/src/constants/carData.ts

export interface CarInfo {
  id: string;
  name: string;
  type: string;
  capacity: number; // 탑승 인원
  price: string;
  fuel: string;
  tag: string;
  imageUrl: string;
}

export const ALL_CAR_LIST: CarInfo[] = [
  // 👥 [2인승 라인업 - 5대]
  {
    id: "C2-1",
    name: "캐스퍼 밴",
    type: "경형 SUV",
    capacity: 2,
    price: "주중 35,000원~",
    fuel: "가솔린",
    tag: "솔로 캠핑·가성비",
    imageUrl:
      "data:image/jpeg;base64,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",
  },
  {
    id: "C2-2",
    name: "레이 2인승 밴",
    type: "경형 박스카",
    capacity: 2,
    price: "주중 38,000원~",
    fuel: "가솔린",
    tag: "홍대 소형 화물·트럭 대체",
    imageUrl:
      "https://m.carbay.co.kr/web/product/big/202304/ee5e6d5c72c548ef6757151dcc873b7f.png",
  },
  {
    id: "C2-3",
    name: "미니쿠퍼 로드스터",
    type: "스포츠 오픈카",
    capacity: 2,
    price: "주중 120,000원~",
    fuel: "가솔린 Premium",
    tag: "오픈에어링 드라이브",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2XRiIqlt84i0D3MVMpjABngRZuLKQoz_yFQ&s",
  },
  {
    id: "C2-4",
    name: "BMW Z4",
    type: "스포츠카",
    capacity: 2,
    price: "주중 180,000원~",
    fuel: "가솔린 Premium",
    tag: "럭셔리 데이트 핫카",
    imageUrl:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "C2-5",
    name: "포르쉐 718 박스터",
    type: "하이엔드 스파이더",
    capacity: 2,
    price: "주중 290,000원~",
    fuel: "가솔린 Premium",
    tag: "특별한 날 주인공 버프",
    imageUrl:
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=400&q=80",
  },

  // 👥 [4인승 라인업 - 5대]
  {
    id: "C4-1",
    name: "모닝 어반",
    type: "경형 세단",
    capacity: 4,
    price: "주중 39,000원~",
    fuel: "가솔린",
    tag: "골목길 주차 마스터",
    imageUrl:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "C4-2",
    name: "레이 EV",
    type: "경형 전기차",
    capacity: 4,
    price: "주중 45,000원~",
    fuel: "전기",
    tag: "정숙한 도심 주행",
    imageUrl:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "C4-3",
    name: "미니쿠퍼 3도어",
    type: "소형 해치백",
    capacity: 4,
    price: "주중 75,000원~",
    fuel: "가솔린",
    tag: "고카트 감성 주행",
    imageUrl:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "C4-4",
    name: "머스탱 컨버터블",
    type: "머슬 스포츠카",
    capacity: 4,
    price: "주중 160,000원~",
    fuel: "가솔린",
    tag: "해안도로 낭만 오픈카",
    imageUrl:
      "https://images.unsplash.com/photo-1619330291151-513641b46c6c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "C4-5",
    name: "포르쉐 타이칸",
    type: "고성능 전기 세단",
    capacity: 4,
    price: "주중 350,000원~",
    fuel: "전기",
    tag: "압도적인 가속 퍼포먼스",
    imageUrl:
      "https://images.unsplash.com/photo-1611245789467-b50a247ec682?auto=format&fit=crop&w=400&q=80",
  },

  // 👥 [5인승 라인업 - 5대]
  {
    id: "C5-1",
    name: "아반떼 CN7",
    type: "준중형 세단",
    capacity: 5,
    price: "주중 48,000원~",
    fuel: "가솔린",
    tag: "언제나 올라운더 베스트",
    imageUrl:
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "C5-2",
    name: "투싼 하이브리드",
    type: "준중형 SUV",
    capacity: 5,
    price: "주중 65,000원~",
    fuel: "하이브리드",
    tag: "연비 좋고 패밀리 차박",
    imageUrl:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "C5-3",
    name: "더 뉴 그랜저",
    type: "대형 프리미엄 세단",
    capacity: 5,
    price: "주중 98,000원~",
    fuel: "가솔린",
    tag: "중요한 비즈니스 의전",
    imageUrl:
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf0a3?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "C5-4",
    name: "쏘렌토 MQ4",
    type: "중형 패밀리 SUV",
    capacity: 5,
    price: "주중 88,000원~",
    fuel: "디젤",
    tag: "예시 이미지 속 정갈함 그대로",
    imageUrl:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "C5-5",
    name: "제네시스 G80",
    type: "럭셔리 정통 세단",
    capacity: 5,
    price: "주중 140,000원~",
    fuel: "가솔린",
    tag: "최고급 세단의 품격과 정숙",
    imageUrl:
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=400&q=80",
  },

  // 👥 [8인승 이상 대형 패밀리 라인업 - 5대]
  {
    id: "C8-1",
    name: "카니발 리무진",
    type: "대형 RV",
    capacity: 8,
    price: "주중 110,000원~",
    fuel: "가솔린",
    tag: "가족 여행 대장 차량",
    imageUrl:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "C8-2",
    name: "스타리아 투어러",
    type: "대형 MPV",
    capacity: 9,
    price: "주중 115,000원~",
    fuel: "디젤",
    tag: "압도적인 개방감과 다인승",
    imageUrl:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "C8-3",
    name: "팰리세이드 8인승",
    type: "플래그십 SUV",
    capacity: 8,
    price: "주중 130,000원~",
    fuel: "가솔린",
    tag: "3열까지 넉넉한 대형 공간",
    imageUrl:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "C8-4",
    name: "캐딜락 에스컬레이드",
    type: "초대형 프리미엄 SUV",
    capacity: 8,
    price: "주중 320,000원~",
    fuel: "가솔린",
    tag: "도로 위 압도적인 스케일",
    imageUrl:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "C8-5",
    name: "쏠라티 미니버스",
    type: "대형 버스 밴",
    capacity: 15,
    price: "주중 220,000원~",
    fuel: "디젤",
    tag: "동아리 워크숍·단체 이동 최고",
    imageUrl:
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=400&q=80",
  },
];
