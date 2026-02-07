"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { motion } from "framer-motion"
import { Clock, Mail, MapPin, Phone } from "lucide-react"

export function ContactSection() {
    return (
        <section id="contact" className="py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                                Get Your Free Quote Today
                            </h2>
                            <p className="mt-4 text-lg text-muted-foreground">
                                Ready to start your project? Contact Melbourne's trusted timber truss experts for a personalized consultation.
                            </p>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                            <Card className="border-none shadow-md bg-secondary/20">
                                <CardContent className="p-6 flex flex-col items-start gap-4">
                                    <div className="rounded-full bg-cta-orange/10 p-3">
                                        <Phone className="h-6 w-6 text-cta-orange" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-foreground">Call Us</div>
                                        <a href="tel:0393096889" className="text-xl font-bold text-cta-orange hover:underline">
                                            (03) 9309 6889
                                        </a>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-none shadow-md bg-secondary/20">
                                <CardContent className="p-6 flex flex-col items-start gap-4">
                                    <div className="rounded-full bg-cta-orange/10 p-3">
                                        <Mail className="h-6 w-6 text-cta-orange" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-foreground">Email Us</div>
                                        <a href="mailto:info@thetrusspeople.com.au" className="text-base text-cta-orange hover:underline">
                                            info@thetrusspeople.com.au
                                        </a>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="space-y-6 text-muted-foreground">
                            <div className="flex gap-4">
                                <MapPin className="h-6 w-6 text-cta-orange shrink-0" />
                                <div>
                                    <h3 className="font-semibold text-foreground">Service Area</h3>
                                    <p>Melbourne Metropolitan and surrounding areas.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Clock className="h-6 w-6 text-cta-orange shrink-0" />
                                <div>
                                    <h3 className="font-semibold text-foreground">Business Hours</h3>
                                    <p>Mon-Fri: 7:00 AM - 5:00 PM</p>
                                    <p>Saturday: 8:00 AM - 2:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Card className="border-t-4 border-t-cta-orange shadow-xl">
                            <CardHeader>
                                <CardTitle>Request a Quote</CardTitle>
                                <CardDescription>
                                    We typically respond within 24 hours.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form className="space-y-6">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="first-name">First Name</Label>
                                            <Input id="first-name" placeholder="John" required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="last-name">Last Name</Label>
                                            <Input id="last-name" placeholder="Doe" required />
                                        </div>
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Email</Label>
                                            <Input id="email" type="email" placeholder="john@example.com" required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="phone">Phone</Label>
                                            <Input id="phone" type="tel" placeholder="(03) 1234 5678" required />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="project-type">Project Type</Label>
                                        <Input id="project-type" placeholder="e.g. Roof Trusses, Wall Frames" />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="message">Project Details</Label>
                                        <Textarea
                                            id="message"
                                            placeholder="Please describe your project..."
                                            className="min-h-[120px]"
                                        />
                                    </div>

                                    <Button type="submit" className="w-full bg-cta-orange hover:bg-orange-hover text-lg h-12">
                                        Send Quote Request
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
