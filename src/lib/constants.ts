export interface Specimen {
  id: string;
  name: string;
  image: string;
  soldOut: boolean;
  color: string;
  material: string;
  details: string[];
}

export const SPECIMENS: Specimen[] = [
  {
    id: '01',
    name: 'VULCANIZED TECHNICAL SHELL',
    image: '/images/portrait/Model_walking_toward_202604080632.jpeg',
    soldOut: false,
    color: 'BLACK',
    material: '3L GORE-TEX® PRO',
    details: [
      '[01] Triple-layered reinforced membrane.',
      '[02] Anatomical skeletal reinforcement.',
      '[03] Integrated interface conduits.'
    ]
  },
  {
    id: '02',
    name: 'KINETIC DRAPE COAT',
    image: '/images/portrait/Model_walking_toward_202604080632_2.jpeg',
    soldOut: false,
    color: 'ASPHALT',
    material: 'VULCANIZED WOOL',
    details: [
      '[01] Articulated limb geometry.',
      '[02] High-density thermal insulation.',
      '[03] Magnetic closure system.'
    ]
  },
  {
    id: '03',
    name: 'MONOLITHIC CARGO SYSTEM',
    image: '/images/portrait/Model_walking_toward_202604080632_3.jpeg',
    soldOut: true,
    color: 'BONE WHITE',
    material: 'RECYCLED POLYMER',
    details: [
      '[01] Modular storage architecture.',
      '[02] Hydro-repellent surface finish.',
      '[03] Reinforced stress points.'
    ]
  },
  {
    id: '04',
    name: 'ASYMMETRIC GRID VEST',
    image: '/images/portrait/Model_walking_toward_202604080632_4.jpeg',
    soldOut: false,
    color: 'VOID BLACK',
    material: 'TECHNICAL MESH',
    details: [
      '[01] Laser-cut ventilation grid.',
      '[02] Quick-release hardware.',
      '[03] Internal battery harness.'
    ]
  },
  {
    id: '05',
    name: 'ATMOSPHERIC PROTECTION PARKA',
    image: '/images/portrait/Model_walking_toward_202604080632_5.jpeg',
    soldOut: false,
    color: 'GREY',
    material: 'DYNEEMA® SHELL',
    details: [
      '[01] High-tensile impact resistance.',
      '[02] Storm-proof collar structure.',
      '[03] Adaptive fit system.'
    ]
  },
  {
    id: '06',
    name: 'SKELETAL REINFORCED TROUSER',
    image: '/images/portrait/Model_walking_toward_202604080632_6.jpeg',
    soldOut: false,
    color: 'BLACK',
    material: 'NYLON STRETCH',
    details: [
      '[01] Articulated knee joints.',
      '[02] Expansion bellows pockets.',
      '[03] Taped seam construction.'
    ]
  },
  {
    id: '07',
    name: 'LINEAR COMPRESSION MID-LAYER',
    image: '/images/portrait/Model_walking_toward_202604080632_7.jpeg',
    soldOut: false,
    color: 'BONE',
    material: 'MERINO TECH',
    details: [
      '[01] Seamless moisture management.',
      '[02] Zonal heat regulation.',
      '[03] Frictionless base interface.'
    ]
  },
  {
    id: '08',
    name: 'CARBON MASS ACCESSORY',
    image: '/images/portrait/Model_walking_toward_202604080632_8.jpeg',
    soldOut: false,
    color: 'MATTE BLACK',
    material: 'CARBON FIBER',
    details: [
      '[01] Ultra-light structural core.',
      '[02] Modular attachment rail.',
      '[03] Encrypted archival storage.'
    ]
  },
  {
    id: '09',
    name: 'NEO-CLERGY SILHOUETTE',
    image: '/images/portrait/Model_walking_toward_202604080632_9.jpeg',
    soldOut: true,
    color: 'OBSIDIAN',
    material: 'SILK BLEND',
    details: [
      '[01] Architectural floor-length form.',
      '[02] Deep shadow pocket system.',
      '[03] Minimalist ritual fastener.'
    ]
  },
  {
    id: '10',
    name: 'HYBRID LOGIC SHELL',
    image: '/images/portrait/Model_walking_toward_202604080632_10.jpeg',
    soldOut: false,
    color: 'STEEL',
    material: 'CERAMIC COATED',
    details: [
      '[01] Abrasion-resistant external grid.',
      '[02] Removable hood architecture.',
      '[03] Dual-entry utility vents.'
    ]
  }
];
