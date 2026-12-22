const grindSizes = [
  { name: 'Extra Fine', size: 2, use: 'Turkish' },
  { name: 'Fine', size: 4, use: 'Espresso' },
  { name: 'Medium-Fine', size: 6, use: 'AeroPress' },
  { name: 'Medium', size: 8, use: 'Drip' },
  { name: 'Medium-Coarse', size: 10, use: 'Pour-over' },
  { name: 'Coarse', size: 16, use: 'French Press' },
  { name: 'Extra Coarse', size: 20, use: 'Cold Brew' },
];

export function GrindSizeVisual() {
  return (
    <section className="grinds">
      <h2>Grind Size Comparison</h2>
      <p>Illustrated textures and starting methods. Each grinder has its own scale.</p>
      {grindSizes.map((g) => (
        <div key={g.name}>
          <svg aria-hidden="true" viewBox="0 0 100 46">
            {Array.from({ length: Math.floor(210 / g.size) }, (_, i) => (
              <ellipse
                key={i}
                cx={8 + ((i * 37) % 84)}
                cy={8 + ((i * 23) % 30)}
                rx={g.size * 0.38}
                ry={g.size * 0.29}
                fill={i % 2 ? '#af6b39' : '#784026'}
              />
            ))}
          </svg>
          <strong>{g.name}</strong>
          <span>{g.use}</span>
        </div>
      ))}
    </section>
  );
}
