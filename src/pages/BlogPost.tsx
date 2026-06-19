import { Helmet } from "react-helmet-async";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { posts } from "@/data/blog";
import logoImg from "@/assets/logo.png";

const BlogPost = () => {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <Navigate to="/blog" replace />;

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{post.title} | Blog Trinidad Tarapoto</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={`https://trinidadtarapoto.lovable.app/blog/${post.slug}`} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={post.img} />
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
            <Link to="/blog"><ArrowLeft className="mr-2 h-4 w-4" /> Volver al blog</Link>
          </Button>
        </div>
      </header>

      <article className="py-12 lg:py-16">
        <div className="container max-w-3xl">
          <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">{post.tag}</div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
            <span className="inline-flex items-center gap-1"><Calendar className="h-4 w-4" /> {post.date}</span>
            <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" /> {post.read} de lectura</span>
          </div>
          <div className="rounded-3xl overflow-hidden mb-10 aspect-[16/9] bg-secondary">
            <img src={post.img} alt={post.title} className="w-full h-full object-cover" />
          </div>
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-muted-foreground mb-6">{post.excerpt}</p>
            {post.content.map((para, i) => (
              <p key={i} className="text-foreground/90 leading-relaxed mb-5">{para}</p>
            ))}
          </div>
        </div>
      </article>

      <section className="py-16 bg-gradient-soft border-t border-border">
        <div className="container">
          <h2 className="text-2xl font-bold mb-8">Sigue leyendo</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}`} className="group block rounded-2xl overflow-hidden border border-border bg-card hover:shadow-soft transition-smooth">
                <div className="aspect-[16/10] overflow-hidden bg-secondary">
                  <img src={p.img} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="text-xs font-semibold text-primary mb-2">{p.tag}</div>
                  <h3 className="font-bold leading-snug group-hover:text-primary transition-smooth">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
