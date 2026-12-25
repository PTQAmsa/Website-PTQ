import type { Ekskul, FotoGaleri } from '@/lib/cms/tipe';

/** Isi bawaan galeri & ekskul. Setelah admin menyimpan lewat CMS, isi CMS yang dipakai. */

const FILE_GALERI = [
  'galeri-1.jpg', 'galeri-2.jpg', 'galeri-3.jpg', 'galeri-4.jpg', 'galeri-5.jpg',
  'galeri-6.jpg', 'galeri-7.jpg', 'galeri-8.jpg', 'galeri-9.JPG', 'galeri-10.jpg',
  'galeri-11.jpg', 'galeri-12.jpg', 'galeri-13.jpg', 'galeri-14.jpg', 'galeri-15.jpeg',
  'galeri-16.jpeg', 'galeri-17.png', 'galeri-18.JPG', 'galeri-19.jpeg', 'galeri-20.jpg',
];

export const GALERI_BAWAAN: FotoGaleri[] = FILE_GALERI.map((file, i) => ({
  id: `galeri-${i + 1}`,
  foto: `/galeri/${file}`,
  keterangan: '',
}));

function ekskul(id: string, nama: string, foto1: string, foto2: string): Ekskul {
  return { id, nama, foto1: `/ekskul/${foto1}`, foto2: `/ekskul/${foto2}` };
}

export const EKSKUL_BAWAAN: Ekskul[] = [
  ekskul('pramuka', 'Pramuka', 'Pramuka/pramuka-1.jpg', 'Pramuka/pramuka-2.JPG'),
  ekskul('muhadharah', 'Muhadharah (Pidato 3 Bahasa)', 'Muhadharah/muhadharah-1.jpg', 'Muhadharah/muhadharah-2.jpg'),
  ekskul('futsal', 'Futsal', 'Futsal/futsal-1.jpeg', 'Futsal/futsal-2.jpeg'),
  ekskul('basket', 'Basket', 'Basket/Basket-1.jpg', 'Basket/Basket-2.jpg'),
  ekskul('panahan', 'Panahan', 'Panahan/panahan-1.jpg', 'Panahan/Panahan-2.jpg'),
  ekskul('hadrah', 'Hadrah', 'Hadrah/hadrah-1.png', 'Hadrah/hadrah-2.jpg'),
  ekskul('bela-diri', 'Bela Diri', 'Bela Diri/beladiri-1.jpg', 'Bela Diri/beladiri-2.png'),
  ekskul('study-club', 'Study Club', 'Study Club/studyclub-1.jpg', 'Study Club/studyclub-2.jpg'),
  ekskul('badminton', 'Badminton', 'Badminton/badminton-1.jpg', 'Badminton/badminton-2.jpeg'),
  ekskul('gym', 'Gym', 'Gym/gym-1.jpg', 'Gym/gym-2.jpg'),
];
