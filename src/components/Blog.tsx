import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { posts } from "@/data/blog";

const Blog = () => {
  const featured = posts.slice(0, 3);
  return (
    <section id="blog" className="py-20 lg:py-24 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div className="max-w-xl">
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
              Tips de salud
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Últimas publicaciones</h2>
            <p className="text-muted-foreground">
              Consejos prácticos de nuestros especialistas y novedades de la clínica.
            </p>
          </div>
          <Button asChild variant="outline" className="rounded-full border-primary/30 hover:bg-secondary self-start md:self-auto">
            <Link to="/blog">
              Ver todos los artículos <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((p) => (
            <Link
              key={p.slug}
              to={`/blog/${p.slug}`}
              className="block"
            >
              <Card className="group overflow-hidden rounded-3xl border-border hover:border-primary/30 hover:shadow-soft hover:-translate-y-1 transition-smooth cursor-pointer flex flex-col h-full">
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-background/90 backdrop-blur text-xs font-semibold text-primary">
                    {p.tag}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {p.date}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {p.read}</span>
                  </div>
                  <h3 className="font-bold text-lg leading-snug mb-2 group-hover:text-primary transition-smooth">
                    {p.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">{p.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Leer más <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
