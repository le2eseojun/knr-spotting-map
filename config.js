/* =====================================================================
 *  KNR Spotting Map — API & Supabase 설정 파일 (여기 3줄만 수정하세요!)
 *  ※ 절대 Supabase secret/service_role 키를 넣지 마세요. Publishable 키만 사용!
 * ===================================================================== */
window.KNR_CONFIG = {
  // 1. 브이월드(V-World) 오픈API 인증키 (미입력 시 OSM 기본지도로 자동 실행)
  vworldKey: "54D5634-DEDF-4FE5-8CB6-8349938B2124",

  // 2. Supabase 새 프로젝트 URL (Project Settings -> Data API -> Project URL)
  supabaseUrl: "https://ryhzrsvvngxqdpoqvmsw.supabase.co",

  // 3. Supabase Publishable Key (Project Settings -> API Keys -> Publishable key)
  supabaseKey: "sb_publishable_CncpCf_JMixze3yO9VZohA_SKWWy_mu",

  // 4. 사진 저장용 Storage 버킷 이름 (SQL에서 생성한 이름과 동일)
  supabaseBucket: "knr-photos",

  // 5. 제작자 정보
  creator: {
    name: "이서준 (Lee Seojun)",
    handle: "@le2eseojun",
    email: "seojunlee@chungbuk.ac.kr",
    github: "https://github.com/le2eseojun/knr-spotting-map",
    version: "v1.0.0 (MapLibre GL JS · Gyeongbu & Honam)"
  }
};
