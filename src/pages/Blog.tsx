import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { posts } from "@/data/blog";
import logoImg from "@/assets/logo.png";

const BlogIndex = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Blog | Trinidad Tarapoto Especialidades Médicas</title>
      <meta
        name="description"
        content="Tips de salud, prevención y novedades de Clínica Trinidad Tarapoto: 10 publicaciones de nuestros especialistas."
      />
      <link rel="canonical" href="https://trinidadtarapoto.lovable.app/blog" />
    </Helmet>

    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-lg border-b border-border">
      <div className="container flex items-center justify-between h-18 py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoImg} alt="Trinidad Tarapoto" className="h-12 w-12 object-contain" />
          <div className="leading-tight">
            <div className="font-bold text-foreground">Trinidad Tarapoto</div>
            <div className="text-xs text-muted-foreground">Especialidades Médicas</div>
          </div>
        </Link>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/"><ArrowLeft className="mr-2 h-4 w-4" /> Inicio</Link>
        </Button>
      </div>
    </header>

    <section className="py-12 lg:py-16 bg-gradient-soft">
      <div className="container max-w-4xl text-center">
        <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Blog</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Tips de salud y novedades</h1>
        <p className="text-muted-foreground text-lg">
          Artículos elaborados por nuestros especialistas para cuidar tu salud y la de tu familia.
        </p>
      </div>
    </section>

    <section className="py-16">
      <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="block">
              <Card className="group overflow-hidden rounded-3xl border-border hover:border-primary/30 hover:shadow-soft hover:-translate-y-1 transition-smooth h-full flex flex-col">
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                  <img src={p.img} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-background/90 backdrop-blur text-xs font-semibold text-primary">
                    {p.tag}
                  </span>
                  {p.real && (
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                      Trinidad
                    </span>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {p.date}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {p.read}</span>
                  </div>
                  <h2 className="font-bold text-lg leading-snug mb-2 group-hover:text-primary transition-smooth">{p.title}</h2>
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
  </div>
);

export default BlogIndex;
