export interface ShapeStat {
  label: string;
  value: string;
}

export interface MathShape {
  id: string;
  name: string;
  type: '2D' | '3D';
  stats: ShapeStat[];
  properties: string[];
  formulas: string;
  description: string;
}

export const SHAPES_DATA: MathShape[] = [
  // ==================== 15 2D SHAPES ====================
  {
    id: 'circle',
    name: 'Circle',
    type: '2D',
    stats: [
      { label: 'Sides', value: '0 (Curved)' },
      { label: 'Edges', value: '1 Curved' },
      { label: 'Vertices', value: '0' },
    ],
    properties: [
      'Center se boundary ke har point ki doori (radius) barabar hoti hai.',
      'Diameter = 2 × Radius hota hai.',
      'Total angle around center = 360° hota hai.',
    ],
    formulas: 'Area = πr²  |  Circumference = 2πr',
    description:
      'Circle ek gol 2D shape hai jisme koi corners (vertices) nahi hote. Iski boundary center se har taraf barabar door hoti hai.',
  },
  {
    id: 'square',
    name: 'Square',
    type: '2D',
    stats: [
      { label: 'Sides', value: '4 Equal' },
      { label: 'Edges', value: '4' },
      { label: 'Vertices', value: '4' },
    ],
    properties: [
      'Sabhi 4 sides ki length bilkul barabar hoti hai.',
      'Sabhi 4 interior angles 90° ke hote hain.',
      'Dono diagonals barabar hote hain aur 90° par bisect karte hain.',
    ],
    formulas: 'Area = side²  |  Perimeter = 4 × side',
    description:
      'Square ek regular 2D quadrilateral hai jiski chaaron sides equal aur chaaron angles 90 degree ke hote hain.',
  },
  {
    id: 'rectangle',
    name: 'Rectangle',
    type: '2D',
    stats: [
      { label: 'Sides', value: '4' },
      { label: 'Edges', value: '4' },
      { label: 'Vertices', value: '4' },
    ],
    properties: [
      'Opposite sides barabar aur parallel hoti hain.',
      'Chaaron angles 90° (right angles) hote hain.',
      'Dono diagonals length mein equal hote hain.',
    ],
    formulas: 'Area = l × b  |  Perimeter = 2(l + b)',
    description:
      'Rectangle ek 2D shape hai jisme aamne-saamne ki sides equal hoti hain aur har corner 90° ka hota hai.',
  },
  {
    id: 'triangle',
    name: 'Triangle',
    type: '2D',
    stats: [
      { label: 'Sides', value: '3' },
      { label: 'Edges', value: '3' },
      { label: 'Vertices', value: '3' },
    ],
    properties: [
      'Teenon interior angles ka sum hamesha 180° hota hai.',
      'Kisi bhi 2 sides ka sum teesri side se bada hota hai.',
      'Types: Equilateral, Isosceles, Scalene, Right-angled.',
    ],
    formulas: 'Area = ½ × base × height  |  Perimeter = a + b + c',
    description:
      'Triangle 3 straight sides aur 3 corners se bana sabse basic polygon hai.',
  },
  {
    id: 'oval',
    name: 'Oval',
    type: '2D',
    stats: [
      { label: 'Sides', value: '0 (Curved)' },
      { label: 'Edges', value: '1 Curved' },
      { label: 'Vertices', value: '0' },
    ],
    properties: [
      'Ise ellipse bhi kaha jaata hai — yeh kheenche hue circle jaisa hota hai.',
      'Isme ek major axis (lamba) aur ek minor axis (chhota) hota hai.',
      'Iska shape andaakar (egg-like) smooth curve hota hai.',
    ],
    formulas: 'Area = π × a × b  (a = semi-major, b = semi-minor)',
    description:
      'Oval ek smooth gol lekin thoda lamba 2D shape hai jisme koi sharp corners nahi hote.',
  },
  {
    id: 'pentagon',
    name: 'Pentagon',
    type: '2D',
    stats: [
      { label: 'Sides', value: '5' },
      { label: 'Edges', value: '5' },
      { label: 'Vertices', value: '5' },
    ],
    properties: [
      'Iske 5 sides aur 5 vertices hote hain.',
      'Sabhi interior angles ka sum 540° hota hai.',
      'Regular pentagon ka har angle 108° hota hai.',
    ],
    formulas: 'Perimeter = 5 × side  |  Sum of angles = 540°',
    description:
      'Pentagon ek 5-sided 2D polygon hai. "Penta" ka matlab hi 5 hota hai.',
  },
  {
    id: 'hexagon',
    name: 'Hexagon',
    type: '2D',
    stats: [
      { label: 'Sides', value: '6' },
      { label: 'Edges', value: '6' },
      { label: 'Vertices', value: '6' },
    ],
    properties: [
      'Iske 6 sides aur 6 corners hote hain.',
      'Regular hexagon ka har interior angle 120° hota hai.',
      'Honeybee ke chhatte (honeycomb) mein hexagon shape hota hai.',
    ],
    formulas: 'Area = (3√3 / 2) × a²  |  Perimeter = 6a',
    description:
      'Hexagon ek 6-sided 2D polygon hai. Nature mein honeycomb isi shape ka hota hai.',
  },
  {
    id: 'heptagon',
    name: 'Heptagon',
    type: '2D',
    stats: [
      { label: 'Sides', value: '7' },
      { label: 'Edges', value: '7' },
      { label: 'Vertices', value: '7' },
    ],
    properties: [
      'Heptagon mein 7 straight sides aur 7 vertices hote hain.',
      'Interior angles ka total sum 900° hota hai.',
      'Regular heptagon ka har angle lagbhag 128.57° hota hai.',
    ],
    formulas: 'Perimeter = 7 × side  |  Sum of angles = 900°',
    description:
      'Heptagon ek 7-sided 2D shape hai jisme 7 corners aur 14 diagonals hote hain.',
  },
  {
    id: 'octagon',
    name: 'Octagon',
    type: '2D',
    stats: [
      { label: 'Sides', value: '8' },
      { label: 'Edges', value: '8' },
      { label: 'Vertices', value: '8' },
    ],
    properties: [
      'Iske 8 sides aur 8 vertices hote hain.',
      'Interior angles ka sum 1080° (har angle 135° regular mein) hota hai.',
      'Road par STOP traffic sign octagon shape ka hota hai.',
    ],
    formulas: 'Area = 2(1 + √2)a²  |  Perimeter = 8a',
    description:
      'Octagon 8 sides wala 2D polygon hai, jaise STOP road sign.',
  },
  {
    id: 'rhombus',
    name: 'Rhombus',
    type: '2D',
    stats: [
      { label: 'Sides', value: '4 Equal' },
      { label: 'Edges', value: '4' },
      { label: 'Vertices', value: '4' },
    ],
    properties: [
      'Chaaron sides barabar hoti hain aur opposite sides parallel hoti hain.',
      'Opposite angles barabar hote hain.',
      'Diagonals ek doosre ko 90° par bisect karte hain.',
    ],
    formulas: 'Area = ½ × d₁ × d₂  |  Perimeter = 4a',
    description:
      'Rhombus ek tilted square jaisa 2D shape hai jiski chaaron sides equal hoti hain.',
  },
  {
    id: 'parallelogram',
    name: 'Parallelogram',
    type: '2D',
    stats: [
      { label: 'Sides', value: '4' },
      { label: 'Edges', value: '4' },
      { label: 'Vertices', value: '4' },
    ],
    properties: [
      'Opposite sides equal aur ek doosre ke parallel hoti hain.',
      'Opposite angles barabar hote hain.',
      'Diagonals ek doosre ko bisect karte hain.',
    ],
    formulas: 'Area = base × height  |  Perimeter = 2(a + b)',
    description:
      'Parallelogram ek 4-sided 2D shape hai jisme opposite sides parallel aur equal hoti hain.',
  },
  {
    id: 'trapezium',
    name: 'Trapezium',
    type: '2D',
    stats: [
      { label: 'Sides', value: '4' },
      { label: 'Edges', value: '4' },
      { label: 'Vertices', value: '4' },
    ],
    properties: [
      'Isme kam se kam ek pair opposite sides parallel hoti hain.',
      'Parallel sides ko bases aur baaki 2 sides ko legs kehte hain.',
      'Chaaron interior angles ka sum 360° hota hai.',
    ],
    formulas: 'Area = ½ × (a + b) × height',
    description:
      'Trapezium ek 4-sided shape hai jisme opposite sides ka sirf ek joda parallel hota hai.',
  },
  {
    id: 'kite',
    name: 'Kite',
    type: '2D',
    stats: [
      { label: 'Sides', value: '4' },
      { label: 'Edges', value: '4' },
      { label: 'Vertices', value: '4' },
    ],
    properties: [
      'Adjacent sides ke 2 pairs length mein equal hote hain.',
      'Dono diagonals ek doosre ko 90° par kaat-te hain.',
      'Ek pair opposite angles equal hote hain.',
    ],
    formulas: 'Area = ½ × d₁ × d₂  |  Perimeter = 2(a + b)',
    description:
      'Kite patang ke aakar ka 2D quadrilateral hai jisme paas wali do-do sides barabar hoti hain.',
  },
  {
    id: 'star',
    name: 'Star',
    type: '2D',
    stats: [
      { label: 'Sides', value: '10' },
      { label: 'Edges', value: '10' },
      { label: 'Vertices', value: '10' },
    ],
    properties: [
      'Standard 5-pointed star mein 5 outer tips aur 5 inner corners hote hain.',
      'Total 10 straight edges aur 10 vertices hote hain.',
      'Har tip ka angle regular 5-point star mein 36° hota hai.',
    ],
    formulas: '5 outer tips + 5 inner vertices = 10 total vertices',
    description:
      'Star ek symmetrical 2D polygon hai jiske 5 chamakdar konon (tips) aur 10 sides hote hain.',
  },
  {
    id: 'diamond',
    name: 'Diamond',
    type: '2D',
    stats: [
      { label: 'Sides', value: '4 Equal' },
      { label: 'Edges', value: '4' },
      { label: 'Vertices', value: '4' },
    ],
    properties: [
      'Geometric roop se yeh ek khada (45° rotated) rhombus hota hai.',
      'Iske 4 equal sides aur 4 vertices hote hain.',
      'Vertical aur horizontal dono lines of symmetry hoti hain.',
    ],
    formulas: 'Area = ½ × d₁ × d₂  |  Perimeter = 4a',
    description:
      'Diamond ek 4-sided symmetrical 2D shape hai jo playing cards aur gems mein dikhta hai.',
  },

  // ==================== 11 3D SHAPES ====================
  {
    id: 'cube',
    name: 'Cube',
    type: '3D',
    stats: [
      { label: 'Faces', value: '6 Square' },
      { label: 'Edges', value: '12' },
      { label: 'Vertices', value: '8' },
    ],
    properties: [
      '6 square faces hote hain jo sabhi size mein barabar hote hain.',
      '12 equal edges aur 8 sharp corners (vertices) hote hain.',
      'Har corner par 3 faces 90° angle par milte hain (jaise Rubik’s cube ya dice).',
    ],
    formulas: 'Volume = a³  |  TSA = 6a²  |  LSA = 4a²',
    description: 'Cube ek 3D shape hai jiske sabhi faces square hote hain.',
  },
  {
    id: 'cuboid',
    name: 'Cuboid',
    type: '3D',
    stats: [
      { label: 'Faces', value: '6 Rect.' },
      { label: 'Edges', value: '12' },
      { label: 'Vertices', value: '8' },
    ],
    properties: [
      'Iske 6 rectangular faces hote hain (opposite faces identical).',
      'Isme length (l), breadth (b) aur height (h) alag ho sakti hain.',
      'Examples: Matchbox, book, brick.',
    ],
    formulas: 'Volume = l × b × h  |  TSA = 2(lb + bh + hl)',
    description:
      'Cuboid ek box jaisa 3D shape hai jiske sabhi 6 faces rectangles hote hain.',
  },
  {
    id: 'sphere',
    name: 'Sphere',
    type: '3D',
    stats: [
      { label: 'Faces', value: '1 Curved' },
      { label: 'Edges', value: '0' },
      { label: 'Vertices', value: '0' },
    ],
    properties: [
      'Iska koi flat face, edge ya corner (vertex) nahi hota.',
      'Center se surface ka har point barabar doori (radius) par hota hai.',
      'Examples: Football, globe, marble.',
    ],
    formulas: 'Volume = (4/3)πr³  |  Surface Area = 4πr²',
    description:
      'Sphere ek poori tarah gol 3D ball jaisa shape hai jisme koi corners nahi hote.',
  },
  {
    id: 'cylinder',
    name: 'Cylinder',
    type: '3D',
    stats: [
      { label: 'Faces', value: '3' },
      { label: 'Edges', value: '2 Curved' },
      { label: 'Vertices', value: '0' },
    ],
    properties: [
      'Isme 2 flat circular bases (top aur bottom) aur 1 curved surface hota hai.',
      '2 circular edges hote hain lekin koi sharp vertex nahi hota.',
      'Examples: Cold drink can, pipe, battery cell.',
    ],
    formulas: 'Volume = πr²h  |  CSA = 2πrh  |  TSA = 2πr(r + h)',
    description:
      'Cylinder ek pipe jaisa 3D shape hai jiske upar aur neeche 2 gol circular faces hote hain.',
  },
  {
    id: 'cone',
    name: 'Cone',
    type: '3D',
    stats: [
      { label: 'Faces', value: '2' },
      { label: 'Edges', value: '1 Curved' },
      { label: 'Vertices', value: '1 Apex' },
    ],
    properties: [
      'Neeche 1 flat circular base aur upar 1 pointed vertex (apex) hota hai.',
      'Slant height l = √(r² + h²) hoti hai.',
      'Examples: Ice-cream cone, birthday cap.',
    ],
    formulas: 'Volume = (1/3)πr²h  |  TSA = πr(r + l)',
    description:
      'Cone ka base gol circle hota hai aur upar se yeh ek nok (apex) par milta hai, jaise ice-cream cone.',
  },
  {
    id: 'square-pyramid',
    name: 'Square Pyramid',
    type: '3D',
    stats: [
      { label: 'Faces', value: '5' },
      { label: 'Edges', value: '8' },
      { label: 'Vertices', value: '5' },
    ],
    properties: [
      'Neeche 1 square base aur chaaron taraf 4 triangular faces hote hain.',
      'Total 5 faces, 8 edges aur 5 vertices hote hain.',
      'Egypt ke famous pyramids isi shape ke hain.',
    ],
    formulas: 'Volume = (1/3) × base² × height',
    description:
      'Square Pyramid ka neeche wala base square hota hai aur upar 4 triangles ek point par milte hain.',
  },
  {
    id: 'triangular-pyramid',
    name: 'Triangular Pyramid',
    type: '3D',
    stats: [
      { label: 'Faces', value: '4 Tri.' },
      { label: 'Edges', value: '6' },
      { label: 'Vertices', value: '4' },
    ],
    properties: [
      'Ise Tetrahedron bhi kehte hain.',
      'Iske sabhi 4 faces triangles hote hain.',
      'Isme 6 straight edges aur 4 vertices hote hain.',
    ],
    formulas: 'Volume = (1/3) × Base Area × height',
    description:
      'Triangular Pyramid (Tetrahedron) ke chaaron faces triangular hote hain.',
  },
  {
    id: 'triangular-prism',
    name: 'Triangular Prism',
    type: '3D',
    stats: [
      { label: 'Faces', value: '5' },
      { label: 'Edges', value: '9' },
      { label: 'Vertices', value: '6' },
    ],
    properties: [
      'Isme 2 identical triangular ends aur 3 rectangular side faces hote hain.',
      'Total 5 faces, 9 edges aur 6 vertices hote hain.',
      'Examples: Glass prism, tent, Toblerone box.',
    ],
    formulas: 'Volume = (½ × b × h) × length',
    description:
      'Triangular Prism ke aage aur peeche 2 triangles aur beech mein 3 rectangular faces hote hain.',
  },
  {
    id: 'hexagonal-prism',
    name: 'Hexagonal Prism',
    type: '3D',
    stats: [
      { label: 'Faces', value: '8' },
      { label: 'Edges', value: '18' },
      { label: 'Vertices', value: '12' },
    ],
    properties: [
      'Top aur bottom mein 2 hexagonal faces hote hain.',
      'Side mein 6 rectangular faces hote hain (total 8 faces).',
      'Example: Unsharpened hexagonal pencil.',
    ],
    formulas: 'Volume = Base Area (Hexagon) × height',
    description:
      'Hexagonal Prism mein 2 hexagons aur 6 rectangles milkar ek 8-face 3D shape banate hain.',
  },
  {
    id: 'hemisphere',
    name: 'Hemisphere',
    type: '3D',
    stats: [
      { label: 'Faces', value: '2' },
      { label: 'Edges', value: '1 Curved' },
      { label: 'Vertices', value: '0' },
    ],
    properties: [
      'Sphere ko bilkul beech se aadha kaatne par Hemisphere banta hai.',
      'Isme 1 flat circular face aur 1 curved bowl jaisa surface hota hai.',
      'Example: Bowl (katori), half coconut.',
    ],
    formulas: 'Volume = (2/3)πr³  |  CSA = 2πr²  |  TSA = 3πr²',
    description:
      'Hemisphere poore sphere ka aadha hissa hota hai — katori (bowl) ke shape jaisa.',
  },
  {
    id: 'torus',
    name: 'Torus',
    type: '3D',
    stats: [
      { label: 'Faces', value: '1 Curved' },
      { label: 'Edges', value: '0' },
      { label: 'Vertices', value: '0' },
    ],
    properties: [
      'Yeh ek donut ya tyre ke aakar ka 3D ring shape hai.',
      'Isme beech mein ek chhed (hole) aur 1 continuous curved surface hota hai.',
      'Major radius R (center to tube center) aur minor radius r (tube radius) hoti hai.',
    ],
    formulas: 'Volume = 2π²Rr²  |  Surface Area = 4π²Rr',
    description:
      'Torus ek donut ya cycle tube jaisa gol ring 3D shape hai jisme koi edges ya corners nahi hote.',
  },
];
