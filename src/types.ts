export type ScreenId =
  | 'home'
  | 'holep'
  | 'calculs'
  | 'andrologie'
  | 'atlas'
  | 'tele-orientation'
  | 'honoraires'
  | 'brand';

export type Language = 'fr' | 'ar';

export interface BookingPrefill {
  motif?: string;
  note?: string;
  source?: string;
}

export const CLINIC_IMAGES = {
  logo: '/assets/aistudio/logo02_123b2828.png',
  holepSurgeonOR:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA2T2sC_MDAk-HUTx7lC2ApBDf-T8oxapICpli32JTrc8OG2TP7RfzjzZnzg53yoT2xFmcqRQjNKRI5qtye8N77AwhX5lrvF3lbwycdSjt6jZsXHeN84skfTjtuwcyYMPR9OgPxOHIkGIw6jPX6hLIzMTcCDhKCTDAssolhCC33IZkZdro796We8-iGkxj8Erp9lfe2fV10WfMpcuI8sbsEKskoViORArNtLJhqoTF7ybMXcI93SZG8iA',
  andrologieConsultation:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCqtWW8woLPUwFSfOt1rmxqCiJpKKu7aAhnhJ7SibDFD9dJtJq0CYuox-JEkdhfUcZAq9aCAftBaoRHVJAAhz-fm5xWghTP-JjvrwuwveTJrlRTk9G9g8obmS9QkizXzH6-_M8wBEQaTARm4e2wWJPOzD0XW4YWATZA-bgMbHq9hGFlo9KAAjTHUKrSqbT6u6QoKxTh5LXQJ4JgX9HUesipeyKlWOnIKgACElZwsd5dZb6pTWfugKL_Ig',
  teleOrientationDoctor:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCFPmkUdmkBTcML-I5mAzVfqOyPBMlvXejcGsIfw5nSuSxLlOLeOvsY3JY9yf06pnGoio_jh3-wjhq5duW0QpCr_b6zDQqNqmqBQ-KDjoCtHgTmdpmHP0rEjLQkwclRfunaD8VrzuDcv1N3stAz6wKxtyGOabcK5ujZCdvV-fYQ_096YoskuiGnl4tCAKoDfDy5eulrVVe1vinkhTVLpUnn80kaalwrKz8KFyM3tZBxL3BxVibCeGuHng',
  clinicFacade: '/src/assets/images/clinic_facade_official_1796147902055.jpg',
  brandOR:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCLIE18r3Tj7PGpzOV04mRQtjnlVUV6w0y8ubmO8ghsJdrxSjqJS6MtvBY_7HFWLBdq_I8eRGpppu9WN652V924RAgGULBRrFIODbnIPS5b1wLLwe8VXqm9MVf7wIqlCHSS-CBnUsFqUlbS0sgInc-9ctcl-DXi9BuUI5FZO5Rv74ZVxLKgUNhsf-BlL2nYnp5QW4o5i1DDD2CS4miOVqpBj5lX8pS4nLfBtH7q09GvKDt7VbFuufXyoQ',
  brandPortrait:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBB5dymXrMoy_qw-jgvpNgHSX9dzQsM15iKHDY5LiFYahdHlb_SyTkcWPf3ZcJeXa4kLdgXSGlMZxBj-7d8z113TGmazc6jcjMrX0WGAxdkALr1-lUZj3pmbqMOKlWxtWHB8UrNSMJuoVB7petnDensEGkkWVSLUH4U_L8z9XSUgmK0-HSvKdkDAirY-yliD1eCT3NdQAOsLb70ml3umapjQT55_U0lq6yHvO8yp8e9TrskqnBO-fZMvw',
  brandConsultation:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCA70ebK_ujeJUypmxfHnjF5u0sw81QahBGgDTzWpbH2_Ubu-TPMS3GOV4l-jDSvilUZuuHC3ykDxL1fYpY3ANMb4sgI0AePsSSPFRiaEYiJLhFnKjPC5-6d2qwZzfZ_-AWDr-GUMK985-8oLU_vXTc7419vlR7wcWMgdgs5pkSribvHgXMAI8RX81-VKKuVHTGzKrvRHM6FuzimsBlv8q-90ID4oUONgVCvsFh95loU8PSUM_dPyUXkA',
  clinicCard: '/assets/aistudio/f55be852-5188-4691-a0c6-f081ae9aa9a9_2975ee92.jpeg',
} as const;

export const CLINIC_INFO = {
  whatsappDigits: '212668186731',
  mobileDisplay: '+212 6 68 18 67 31',
  mobileLocal: '06 68 18 67 31',
  phoneFaxDisplay: '+212 5 37 36 55 87',
  phoneFaxLocal: '05 37 36 55 87',
  phoneFixe2Display: '+212 8 08 35 63 73',
  phoneFixe2Local: '08 08 35 63 73',
  addressFr: '380, Avenue Mohammed V, 1er Étage, Appt N° 6 (au-dessus de Michouat Hassan), Kénitra',
  addressShortFr: '380 Avenue Mohammed V, 1er Étage, Appt N° 6, Kénitra',
  addressAr: '380، شارع محمد الخامس، الطابق الأول، شقة رقم 6 (فوق مشواة حسان)، القنيطرة',
  hospitalFr: 'Ancien Chirurgien au CHU Hassan II de Fès',
  hospitalAr: 'جراح سابق بالمستشفى الجامعي الحسن الثاني بفاس',
  lat: 34.259,
  lng: -6.5866014,
  googleBusinessUrl:
    'https://www.google.com/maps/place/DR+JEDDIN+YOUNES+UROLOGUE/@34.2588148,-6.586491,3a,75y/data=!3m8!1e2!3m6!1sCIABIhAp_uD_ficbF2YwBFWj-qdH!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FANWiy9SGnovgEgjwwf0jjVnGHMwFplTTtmg2DIMMcgWuYzXcNyD8Zg2IFddhyBnrUG4Eb7PRVNPK12ykSGRezU9kkl27msCqf294dhFGsNvMPu-JzWTncUBSK7mmYK0Kco-N5-30c_1XeOqSxorL%3Dw203-h270-k-no!7i4284!8i5712!4m11!1m2!2m1!1sdr+younes+jeddin+google+business!3m7!1s0xda7593957475e2f:0x8b4d856d1b28b5f6!8m2!3d34.259!4d-6.5866014!10e5!15sCiBkciB5b3VuZXMgamVkZGluIGdvb2dsZSBidXNpbmVzcyIDiAEBkgEJdXJvbG9naXN04AEA!16s%2Fg%2F11h03ft03f?entry=ttu',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=34.259,-6.5866014',
} as const;

