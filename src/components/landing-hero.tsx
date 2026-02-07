"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Award, Clock, Users } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"

export function LandingHero() {
    const scrollToContact = () => {
        const contactSection = document.getElementById("contact")
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: "smooth" })
        }
    }

    return (
        <section className="relative h-[100dvh] min-h-[600px] w-full overflow-hidden">
            {/* Background Image with modern gradient overlay */}
            <div className="absolute inset-0 z-0 select-none">
                <Image
                    src="/images/hero-image.png"
                    alt="Heavy timber truss construction"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-[center_30%]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
            </div>

            <div className="relative z-10 flex h-full flex-col justify-center px-4 sm:px-6 lg:px-8">
                <div className="container mx-auto max-w-7xl">
                    <div className="max-w-4xl space-y-6 md:space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                                Precision-Engineered{" "}
                                <span className="text-cta-orange">Timber Trusses</span>
                                <br />
                                for Melbourne Builders
                            </h1>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="max-w-2xl text-lg text-gray-200 sm:text-xl md:text-2xl"
                        >
                            30+ Years of Excellence • Custom Solutions • On-Time Delivery
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                            className="flex flex-col gap-4 sm:flex-row"
                        >
                            <Button
                                size="lg"
                                className="bg-cta-orange text-white hover:bg-orange-hover h-14 px-8 text-lg font-semibold transition-all hover:scale-105"
                                onClick={scrollToContact}
                            >
                                Get Free Quote
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                className="h-14 border-white/20 bg-white/10 px-8 text-lg font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white"
                            >
                                View Our Work
                            </Button>
                        </motion.div>

                        {/* Trust Badges */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.8 }}
                            className="mt-8 flex flex-wrap gap-6 border-t border-white/10 pt-8 text-white/90 sm:gap-12"
                        >
                            <div className="flex items-center gap-3">
                                <Award className="h-6 w-6 text-cta-orange" />
                                <div>
                                    <div className="text-2xl font-bold">30+</div>
                                    <div className="text-xs text-white/70">Years Experience</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Clock className="h-6 w-6 text-cta-orange" />
                                <div>
                                    <div className="text-2xl font-bold">98%</div>
                                    <div className="text-xs text-white/70">On-Time Delivery</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Users className="h-6 w-6 text-cta-orange" />
                                <div>
                                    <div className="text-2xl font-bold">500+</div>
                                    <div className="text-xs text-white/70">Projects Completed</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
