/** Kinnita sisu enne avaldamist. Null tähendab teadlikult lisamata pärisandmeid. */
export const brand = { name: 'eliné', descriptor: 'BEAUTY · HAIR · AESTHETICS', fullName: 'eliné Beauty · Hair · Aesthetics' };
/** Owner-confirmed legal and contact details; reuse for future policy pages. */
export const business = {
  brandName: 'ELINÉ',
  legalName: 'Tatari 25 ilusalong OÜ',
  phone: '+372 5323 7173',
  phoneHref: 'tel:+37253237173',
  email: 'info@elinebeauty.ee',
  bank: 'LHV Pank',
  iban: 'EE637700771013598236',
};
export const site: {
  bookingUrl: string | null; address: string | null; phone: string | null;
  email: string | null; mapsEmbedUrl: string | null;
} = { bookingUrl: 'https://taim.li/s/eline-beauty', address: 'Tatari 25, Tallinn', phone: business.phone, email: business.email, mapsEmbedUrl: 'https://www.google.com/maps?q=Tatari+25,+Tallinn&output=embed' };

export const services = [
  { id: 'juuksed', number: '01', title: 'Juuksuriteenused', description: 'Uus värv, värske lõikus või lihtsalt hetk, et tunda end iseendana.', image: '/images/pesukoht.webp', alt: 'Kõrvuti asetsevad heledad juuksepesutoolid', items: ['Lõikus ja viimistlus', 'Juuste värvimine', 'Juuksehooldus'] },
  { id: 'nagu', number: '02', title: 'Näohooldused', description: 'Õrn tähelepanu sinu nahale. Tasakaal, värskus ja loomulik sära.', image: '/images/hoolduslaud.webp', alt: 'Hoolduslaud reguleeritava lambi all', items: ['Näohooldus', 'Niisutav hooldus', 'Naha konsultatsioon'] },
  { id: 'esteetika', number: '03', title: 'Esteetiline meditsiin', description: 'Teadlikud valikud algavad individuaalsest konsultatsioonist.', image: '/images/hooldustool.webp', alt: 'Hall hooldustool ja valge töölaud', items: ['Esmane konsultatsioon', 'Individuaalne hooldusplaan'] },
  { id: 'ilu', number: '04', title: 'Iluhooldused', description: 'Väikesed detailid, mis annavad päevale erilise enesetunde.', image: '/images/manikuur.webp', alt: 'Maniküürilaud klaasseina ääres', items: ['Kulmude ja ripsmete hooldus', 'Kätehooldus', 'Jalahooldus'] },
];

export const specialists = [
  { name: 'Erle Edur', role: 'Esteetilise meditsiini õde · Juuksur · Iluteenindaja', text: 'Erle ühendab oma töös esteetilise meditsiini õe, juuksuri ja iluteenindaja rollid. Teenuste täpsem info ja broneerimisvõimalus lisanduvad peagi.', image: '/images/erle-edur-portrait-hq.jpg', alt: 'Erle Edur — esteetilise meditsiini õde, juuksur ja iluteenindaja', category: 'esteetika', linkLabel: 'Tutvu teenustega' },
  { name: 'Cristina Land', role: 'Juuksur', text: 'Tutvu meie juuksuri Cristina Landiga. Teenuste täpsem info ja võimalus tema juurde aega broneerida lisanduvad peagi.', image: '/images/cristina-land.jpg', alt: 'Juuksur Cristina Land', category: 'juuksed', linkLabel: 'Tutvu juuksuriteenustega' },
];

export const gallery = [
  { src: '/images/juuksurisaal.webp', alt: 'Valgustatud kaarpeeglid ja konjakitooni juuksuritoolid', label: 'Meie juuksurisaal' },
  { src: '/images/lilled.webp', alt: 'Valged lilled peegli ees juuksuritoolide kõrval', label: 'Lilled peegli ees' },
  { src: '/images/hooldustuba.webp', alt: 'Pehme kattega hoolduslaud ja kaarjas valgusti', label: 'Hooldusruum' },
  { src: '/images/manikuur.webp', alt: 'Maniküürilaud klaasseina ääres', label: 'Maniküüriala' },
  { src: '/images/tooteriiul.webp', alt: 'Juuksehooldustooted valgustatud riiulil', label: 'Riiulitäis hoolitsust' },
  { src: '/images/sissepaas.webp', alt: 'eliné salongi klaasfassaad ja sissepääs Tatari tänavalt', label: 'Leia meid Tatari tänavalt' },
];
