import { Heart, Award, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="font-chewy mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            About SugarRush Sweets
          </h2>

          <p className="text-lg mb-8 text-foreground/80">
            Founded by sweet lovers for sweet lovers, SugarRush Sweets has been
            bringing joy to candy enthusiasts since 2020. We believe that life is
            sweeter with a little indulgence!
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-card p-6 rounded-xl border-2 border-border shadow-lg"
            >
              <Heart className="w-12 h-12 text-pink-500 mx-auto mb-4" />
              <h3 className="mb-3">Made with Love</h3>
              <p className="text-muted-foreground">
                Every product is carefully selected and crafted with passion and
                attention to detail.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-card p-6 rounded-xl border-2 border-border shadow-lg"
            >
              <Award className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <h3 className="mb-3">Premium Quality</h3>
              <p className="text-muted-foreground">
                We source only the finest ingredients from trusted suppliers around
                the world.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-card p-6 rounded-xl border-2 border-border shadow-lg"
            >
              <Sparkles className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="mb-3">Magic in Every Bite</h3>
              <p className="text-muted-foreground">
                Our mission is to create memorable moments and bring smiles to faces
                of all ages.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
