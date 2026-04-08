'use client';

/**
 * /typeset: Thin fonts, widest tracking.
 * /arrange: Tight gaps, clean columns.
 */
const PILLARS = [
  { id: '01', brand: 'ALEXANDER MCQUEEN', focus: 'STRUCTURAL TAILORING' },
  { id: '02', brand: 'ACRONYM', focus: 'KINETIC ARCHITECTURE' },
  { id: '03', brand: 'IRIS VAN HERPEN', focus: 'ORGANIC FLUIDITY' },
  { id: '04', brand: 'MAISON MARGIELA', focus: 'DECONSTRUCTION' },
  { id: '05', brand: 'RICK OWENS', focus: 'BRUTALIST FORM' },
  { id: '06', brand: 'PETER DO', focus: 'MATERIAL PRECISION' },
  { id: '07', brand: 'ARC\'TERYX VEILANCE', focus: 'TECHNICAL SHELL' },
  { id: '08', brand: 'YOHJI YAMAMOTO', focus: 'ASYMMETRIC DRAPE' },
  { id: '09', brand: 'RAF SIMONS', focus: 'YOUTH SUBCULTURE' },
  { id: '10', brand: 'ISSEY MIYAKE', focus: 'PLEATED GEOMETRY' },
  { id: '11', brand: 'BALENCIAGA', focus: 'VOLUME MANIPULATION' },
  { id: '12', brand: 'COMME DES GARÇONS', focus: 'RADICAL ANTI-FASHION' },
  { id: '13', brand: 'STONE ISLAND', focus: 'TEXTILE INNOVATION' },
  { id: '14', brand: 'HELMUT LANG', focus: 'MINIMALIST UTILITY' },
  { id: '15', brand: 'ANN DEMEULEMEESTER', focus: 'POETIC DRAPERY' },
  { id: '16', brand: 'PRADA', focus: 'INDUSTRIAL LUXURY' },
  { id: '17', brand: 'JUNYA WATANABE', focus: 'HYBRID CONSTRUCTION' },
  { id: '18', brand: 'CRAIG GREEN', focus: 'UNIFORM ABSTRACTION' },
  { id: '19', brand: 'UNDERCOVER', focus: 'SURREALIST NARRATIVE' },
  { id: '20', brand: 'BORIS BIDJAN SABERI', focus: 'ANATOMICAL TAILORING' },
  { id: '21', brand: 'A-COLD-WALL*', focus: 'CLASS BRUTALISM' },
  { id: '22', brand: 'ALYX', focus: 'HARDWARE PRECISION' },
  { id: '23', brand: '1017 ALYX 9SM', focus: 'TACTICAL ELEGANCE' },
  { id: '24', brand: 'KASSL EDITIONS', focus: 'UTILITARIAN SHELL' },
  { id: '25', brand: 'BOTTEGA VENETA', focus: 'MATERIAL MASS' },
  { id: '26', brand: 'THE ROW', focus: 'SILENT LUXURY' },
  { id: '27', brand: 'LOEWE', focus: 'ORGANIC CRAFT' },
  { id: '28', brand: 'JW ANDERSON', focus: 'FORM DISRUPTION' },
  { id: '29', brand: 'MARINE SERRE', focus: 'FUTURE HYBRID' },
  { id: '30', brand: 'DRIES VAN NOTEN', focus: 'COLOR TEXTURE' },
];

export const DNAPillarsIndex = () => {
  return (
    <section className="w-full px-6 md:px-12 py-48 border-t border-border mt-48">
      <div className="max-w-[1800px] mx-auto">
        <header className="mb-24 space-y-4">
          <div className="text-[10px] text-text-muted tracking-[0.4em] uppercase">Registry_Index</div>
          <h2 className="text-3xl font-light tracking-[0.2em] uppercase text-bone">DNA_Pillars</h2>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-32 gap-y-16">
          {PILLARS.map((pillar) => (
            <div key={pillar.id} className="flex gap-8 items-start group">
              <span className="font-mono text-[9px] text-text-muted mt-1 opacity-40">{pillar.id}</span>
              <div className="space-y-2">
                <h3 className="text-[12px] text-bone tracking-[0.2em] uppercase font-light">{pillar.brand}</h3>
                <p className="text-[9px] text-text-muted tracking-widest uppercase leading-tight opacity-60 group-hover:opacity-100 silk-transition">
                  {pillar.focus}
                </p>
              </div>
            </div>
          ))}
        </div>

        <footer className="mt-32 pt-16 border-t border-border/20">
          <p className="text-[9px] text-text-muted/30 uppercase tracking-[0.4em] max-w-sm leading-relaxed">
            Proprietary archival system. Foundational design DNA synthesized into DEVETƎSION specimens. Access restricted.
          </p>
        </footer>
      </div>
    </section>
  );
};
