"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { ChevronUp, Columns3, Rows2 } from "lucide-react"
import Image from "next/image"

const services = [
    {
        title: "Timber Roof Trusses",
        description: "Engineered for strength and precision with custom designs for every project specification.",
        icon: ChevronUp,
        image: "/images/service-roof-trusses.jpg",
        features: ["Custom Engineering", "Premium Materials", "Fast Delivery"],
    },
    {
        title: "Wall Frames",
        description: "Custom-designed wall frame solutions built to your exact requirements and specifications.",
        icon: Columns3,
        image: "/images/service-wall-frames.jpg",
        features: ["Precision Cut", "Quality Timber", "Expert Assembly"],
    },
    {
        title: "Floor Joists & I-Joists",
        description: "Superior load-bearing capacity with engineered solutions for residential and commercial projects.",
        icon: Rows2,
        image: "/images/service-floor-joists.jpg",
        features: ["High Strength", "Engineered Design", "Reliable Performance"],
    },
]

export function ServicesSection() {
    return (
        <section id="services" className="py-24 bg-secondary/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl"
                    >
                        Our Timber Solutions
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto"
                    >
                        Precision-engineered timber solutions delivered with unmatched quality and reliability across Melbourne.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="overflow-hidden border-none shadow-lg transition-all hover:-translate-y-2 hover:shadow-xl h-full flex flex-col">
                                <div className="relative h-64 w-full overflow-hidden group">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 rounded-full bg-cta-orange p-3 text-white shadow-md">
                                        <service.icon className="h-6 w-6" />
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-xl md:text-2xl">{service.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="flex-1 flex flex-col">
                                    <CardDescription className="text-base mb-6 flex-1">
                                        {service.description}
                                    </CardDescription>
                                    <ul className="space-y-2">
                                        {service.features.map((feature) => (
                                            <li key={feature} className="flex items-center text-sm font-medium text-foreground/80">
                                                <span className="mr-2 h-2 w-2 rounded-full bg-cta-orange" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
