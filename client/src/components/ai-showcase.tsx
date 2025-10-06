import watercolorImg from "@assets/generated_images/AI_QR_watercolor_style_229f2c26.png";
import geometricImg from "@assets/generated_images/AI_QR_geometric_minimal_40314776.png";
import cyberpunkImg from "@assets/generated_images/AI_QR_cyberpunk_neon_a24c6d0f.png";

export function AIShowcase() {
  const styles = [
    {
      name: "Watercolor",
      image: watercolorImg,
      description: "Artistic brush strokes"
    },
    {
      name: "Geometric",
      image: geometricImg,
      description: "Modern minimalist"
    },
    {
      name: "Cyberpunk",
      image: cyberpunkImg,
      description: "Neon futuristic"
    }
  ];

  return (
    <section className="py-16 px-4 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">AI Art Styles</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from multiple AI-generated art styles or create your own with custom prompts
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {styles.map((style, index) => (
            <div 
              key={index} 
              className="group cursor-pointer"
              onClick={() => console.log(`${style.name} style selected`)}
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 hover-elevate transition-all">
                <img
                  src={style.image}
                  alt={style.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold mb-1">{style.name}</h3>
              <p className="text-sm text-muted-foreground">{style.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
