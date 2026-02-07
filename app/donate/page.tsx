import Link from "next/link";
import { ArrowLeft, Check, Building2, Mail } from "lucide-react";
import { Navigation } from "@/components/ngo/navigation";
import { Footer } from "@/components/ngo/footer";

export default function DonatePage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-primary/5 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-secondary/40 blur-3xl animate-drift" />
        <div className="absolute bottom-20 left-20 w-48 h-48 rounded-full bg-accent/30 blur-3xl animate-breathe" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex items-center justify-between mb-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary font-medium transition-colors duration-300 group"
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
              <span className="text-sm tracking-wide uppercase">Home</span>
            </Link>
            <span
              className="text-xs md:text-sm tracking-[0.3em] uppercase text-primary font-medium"
              style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
            >
              Give Today
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] text-foreground mb-6">
            Every child deserves{" "}
            <span className="text-primary italic font-medium">a chance</span>
          </h1>

          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
            style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
          >
            Your generosity gives children the tools to learn, girls the dignity they
            deserve, and communities the hope to thrive.
          </p>
        </div>
      </section>

      {/* Donation Content */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Left - Why Give */}
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-6">
                Why your gift matters
              </h2>

              <div
                className="space-y-6 text-muted-foreground leading-relaxed"
                style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
              >
                <p className="text-lg">
                  Imagine a child who wants to learn but has no books, no supplies,
                  no support. Imagine a girl who stays home because she lacks the
                  basic products she needs.
                </p>
                <p className="text-lg">
                  Your gift changes that story. It gives a child the tools to learn,
                  a girl the dignity she deserves, and a community the hope to thrive.
                </p>
              </div>

              {/* Trust indicators */}
              <div className="mt-10 pt-8 border-t border-border/50">
                <h3
                  className="text-xs tracking-[0.2em] uppercase text-primary font-medium mb-6"
                  style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                >
                  Our Promise
                </h3>
                <div className="space-y-4">
                  {["Transparent Reporting", "Local Partnerships", "94% to Programs", "Regular Impact Updates"].map(
                    (item) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3.5 h-3.5 text-primary" />
                        </div>
                        <span
                          className="text-muted-foreground"
                          style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                        >
                          {item}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Right - Payment Details */}
            <div className="space-y-6 sticky top-28">
              {/* Wise Bank Transfer */}
              <div className="bg-card rounded-3xl p-8 md:p-10 shadow-2xl shadow-primary/5 border border-border/50">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-foreground">
                      Wise Bank Transfer
                    </h3>
                    <p
                      className="text-xs text-muted-foreground"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      UK Account
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/50">
                    <div>
                      <p
                        className="text-xs text-muted-foreground mb-1"
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      >
                        Account Name
                      </p>
                      <p
                        className="text-foreground font-medium"
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      >
                        Onalethata Kekabile
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/50">
                    <div>
                      <p
                        className="text-xs text-muted-foreground mb-1"
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      >
                        Account Number
                      </p>
                      <p
                        className="text-foreground font-medium font-mono tracking-wider"
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      >
                        75768686
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/50">
                    <div>
                      <p
                        className="text-xs text-muted-foreground mb-1"
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      >
                        Sort Code
                      </p>
                      <p
                        className="text-foreground font-medium font-mono tracking-wider"
                        style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                      >
                        23-14-70
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* PayPal */}
              <div className="bg-card rounded-3xl p-8 md:p-10 shadow-2xl shadow-primary/5 border border-border/50">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-foreground">
                      PayPal
                    </h3>
                    <p
                      className="text-xs text-muted-foreground"
                      style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                    >
                      Send directly via PayPal
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-secondary/50">
                  <p
                    className="text-xs text-muted-foreground mb-1"
                    style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                  >
                    PayPal Email
                  </p>
                  <p
                    className="text-foreground font-medium"
                    style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                  >
                    onakekabile@yahoo.co.uk
                  </p>
                </div>
              </div>

              {/* Note */}
              <div className="text-center px-4">
                <p
                  className="text-sm text-muted-foreground leading-relaxed"
                  style={{ fontFamily: "var(--font-sans-alt), sans-serif" }}
                >
                  Every gift, no matter the size, goes directly towards supporting
                  families and communities in need.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
